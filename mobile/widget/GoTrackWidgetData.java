package app.gotrack.android;

import android.content.Context;
import android.content.SharedPreferences;
import java.io.File;
import java.io.FileInputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import org.json.JSONArray;
import org.json.JSONObject;

/** Liest die Ziele aus der Datendatei der App (nur lesen) und merkt sich pro Widget die ausgewaehlten Ziele. */
final class GoTrackWidgetData {
  private static final String PREFS = "gotrack_widgets";

  static final class Item {
    String id;
    String title;
    String icon;
    String category;
    int total; // Zahl der Schritte (0 = Ziel ohne Schritte)
    int done;
    int percent;
    boolean timed;
    boolean reset; // Timer setzt zurueck
    boolean overdue; // Termin ohne Zuruecksetzen verstrichen, Ziel nicht erreicht
    long timerAt; // naechster Zeitpunkt (ms), nur wenn timed
  }

  private GoTrackWidgetData() {}

  private static String readFile(File file) {
    try (FileInputStream in = new FileInputStream(file)) {
      java.io.ByteArrayOutputStream buffer = new java.io.ByteArrayOutputStream();
      byte[] buf = new byte[8192];
      int n;
      while ((n = in.read(buf)) > 0) buffer.write(buf, 0, n);
      return new String(buffer.toByteArray(), StandardCharsets.UTF_8);
    } catch (Exception e) {
      return null;
    }
  }

  private static JSONObject readJson(File file) {
    String text = file.exists() ? readFile(file) : null;
    if (text == null) return null;
    try {
      return new JSONObject(text);
    } catch (Exception e) {
      return null;
    }
  }

  private static long parseIso(String iso) {
    if (iso == null) return Long.MIN_VALUE;
    try {
      // "2026-11-28T08:00:00.000Z" (UTC)
      java.text.SimpleDateFormat f = new java.text.SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss", java.util.Locale.US);
      f.setTimeZone(java.util.TimeZone.getTimeZone("UTC"));
      return f.parse(iso.substring(0, 19)).getTime();
    } catch (Exception e) {
      return Long.MIN_VALUE;
    }
  }

  /** Gleiche Regel wie nextOccurrence() in renderer/logic.js. */
  private static long nextOccurrence(long at, String repeat, int every) {
    Calendar c = Calendar.getInstance();
    c.setTimeInMillis(at);
    int day = c.get(Calendar.DAY_OF_MONTH);
    if ("daily".equals(repeat)) c.add(Calendar.DAY_OF_MONTH, 1);
    else if ("weekly".equals(repeat)) c.add(Calendar.DAY_OF_MONTH, 7);
    else if ("custom".equals(repeat)) c.add(Calendar.DAY_OF_MONTH, Math.max(1, every));
    else if ("monthly".equals(repeat)) {
      c.set(Calendar.DAY_OF_MONTH, 1);
      c.add(Calendar.MONTH, 1);
      c.set(Calendar.DAY_OF_MONTH, Math.min(day, c.getActualMaximum(Calendar.DAY_OF_MONTH)));
    } else return Long.MIN_VALUE;
    return c.getTimeInMillis();
  }

  /** Alle Ziele (ohne Auswahl). Die Anzeige beruecksichtigt faellige Zuruecksetzungen, auch wenn die App noch nicht lief. */
  static List<Item> loadAll(Context ctx) {
    File file = new File(ctx.getFilesDir(), "gotrack-data.json");
    JSONObject root = readJson(file);
    if (root == null) root = readJson(new File(file.getPath() + ".bak"));
    List<Item> out = new ArrayList<>();
    if (root == null) return out;
    long now = System.currentTimeMillis();
    JSONArray cats = root.optJSONArray("categories");
    if (cats == null) return out;
    for (int i = 0; i < cats.length(); i++) {
      JSONObject cat = cats.optJSONObject(i);
      if (cat == null) continue;
      JSONArray goals = cat.optJSONArray("goals");
      if (goals == null) continue;
      for (int j = 0; j < goals.length(); j++) {
        JSONObject g = goals.optJSONObject(j);
        if (g == null) continue;
        Item it = new Item();
        it.id = g.optString("id", "");
        it.title = g.optString("title", "");
        it.icon = cat.optString("icon", "");
        it.category = cat.optString("name", "");
        JSONArray steps = g.optJSONArray("steps");
        it.total = steps == null ? 0 : steps.length();
        int done = 0;
        for (int k = 0; k < it.total; k++) {
          JSONObject s = steps.optJSONObject(k);
          if (s != null && s.optBoolean("done", false)) done++;
        }
        boolean goalDone = g.optBoolean("done", false);
        JSONObject timer = g.optJSONObject("timer");
        if (timer != null) {
          long at = parseIso(timer.optString("at", null));
          if (at != Long.MIN_VALUE) {
            it.timed = true;
            it.reset = timer.optBoolean("reset", false);
            String repeat = timer.optString("repeat", "none");
            int every = timer.optInt("every", 7);
            if (it.reset && at <= now) {
              // faellig: in der App wuerde jetzt zurueckgesetzt
              done = 0;
              goalDone = false;
              int guard = 0;
              while (at <= now && guard++ < 5000) {
                long next = nextOccurrence(at, repeat, every);
                if (next == Long.MIN_VALUE) break;
                at = next;
              }
              if (at <= now) it.timed = false; // einmaliger Reset: kein weiterer Termin
            }
            it.timerAt = at;
          }
        }
        it.done = done;
        if (it.total == 0) it.percent = goalDone ? 100 : 0;
        else if (done >= it.total) it.percent = 100;
        else it.percent = Math.min(99, Math.round(100f * done / it.total));
        if (it.timed && !it.reset && it.timerAt <= now && it.percent < 100) it.overdue = true;
        out.add(it);
      }
    }
    return out;
  }

  private static SharedPreferences prefs(Context ctx) {
    return ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
  }

  static boolean isConfigured(Context ctx, int widgetId) {
    return prefs(ctx).contains("ids_" + widgetId);
  }

  static Set<String> selectedIds(Context ctx, int widgetId) {
    Set<String> s = prefs(ctx).getStringSet("ids_" + widgetId, null);
    return s == null ? new HashSet<String>() : new HashSet<String>(s);
  }

  static void saveSelection(Context ctx, int widgetId, Set<String> ids) {
    prefs(ctx).edit().putStringSet("ids_" + widgetId, new HashSet<String>(ids)).apply();
  }

  static void deleteSelection(Context ctx, int widgetId) {
    prefs(ctx).edit().remove("ids_" + widgetId).apply();
  }

  /** Ausgewaehlte Ziele; Ziele mit Zeit zuerst (nach Termin), danach die uebrigen in App-Reihenfolge. */
  static List<Item> loadSelected(Context ctx, int widgetId) {
    Set<String> ids = selectedIds(ctx, widgetId);
    List<Item> picked = new ArrayList<>();
    for (Item it : loadAll(ctx)) if (ids.contains(it.id)) picked.add(it);
    Collections.sort(picked, new Comparator<Item>() {
      @Override
      public int compare(Item a, Item b) {
        if (a.timed != b.timed) return a.timed ? -1 : 1;
        if (a.timed) return Long.compare(a.timerAt, b.timerAt);
        return 0; // stabile Sortierung: App-Reihenfolge bleibt
      }
    });
    return picked;
  }
}
