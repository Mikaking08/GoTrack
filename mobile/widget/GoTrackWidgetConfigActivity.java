package app.gotrack.android;

import android.app.Activity;
import android.appwidget.AppWidgetManager;
import android.content.Intent;
import android.os.Bundle;
import android.util.TypedValue;
import android.view.View;
import android.view.ViewGroup;
import android.widget.ArrayAdapter;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ListView;
import android.widget.TextView;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

/** Auswahl der Ziele fuer ein Widget (beim Hinzufuegen und beim spaeteren Neu-Konfigurieren). */
public class GoTrackWidgetConfigActivity extends Activity {
  private int widgetId = AppWidgetManager.INVALID_APPWIDGET_ID;
  private List<GoTrackWidgetData.Item> items;

  private int dp(int v) {
    return Math.round(TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v, getResources().getDisplayMetrics()));
  }

  @Override
  protected void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);
    setResult(RESULT_CANCELED);
    Intent intent = getIntent();
    if (intent != null && intent.getExtras() != null) {
      widgetId = intent.getExtras().getInt(AppWidgetManager.EXTRA_APPWIDGET_ID, AppWidgetManager.INVALID_APPWIDGET_ID);
    }
    if (widgetId == AppWidgetManager.INVALID_APPWIDGET_ID) {
      finish();
      return;
    }

    items = GoTrackWidgetData.loadAll(this);
    List<String> labels = new java.util.ArrayList<>();
    for (GoTrackWidgetData.Item it : items) {
      String icon = it.icon != null && !it.icon.isEmpty() ? it.icon + " " : "";
      labels.add((it.timed ? "⏱ " : "") + icon + it.title + "  ·  " + it.category);
    }

    LinearLayout root = new LinearLayout(this);
    root.setOrientation(LinearLayout.VERTICAL);
    root.setPadding(dp(16), dp(16), dp(16), dp(12));
    root.setFitsSystemWindows(true);

    TextView title = new TextView(this);
    title.setText(getString(R.string.gt_widget_choose));
    title.setTextSize(TypedValue.COMPLEX_UNIT_SP, 20);
    title.setPadding(0, 0, 0, dp(8));
    root.addView(title, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));

    final ListView list = new ListView(this);
    list.setChoiceMode(ListView.CHOICE_MODE_MULTIPLE);
    list.setAdapter(new ArrayAdapter<String>(this, android.R.layout.simple_list_item_multiple_choice, labels));
    root.addView(list, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));

    if (items.isEmpty()) {
      TextView empty = new TextView(this);
      empty.setText(getString(R.string.gt_widget_empty));
      empty.setPadding(0, dp(8), 0, dp(8));
      root.addView(empty, 1, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
    }

    // Vorauswahl: bisherige Auswahl, sonst alle Ziele mit Zeit
    boolean configured = GoTrackWidgetData.isConfigured(this, widgetId);
    Set<String> existing = GoTrackWidgetData.selectedIds(this, widgetId);
    for (int i = 0; i < items.size(); i++) {
      GoTrackWidgetData.Item it = items.get(i);
      list.setItemChecked(i, configured ? existing.contains(it.id) : it.timed && it.percent < 100);
    }

    Button ok = new Button(this);
    ok.setText(getString(R.string.gt_widget_ok));
    ok.setOnClickListener(new View.OnClickListener() {
      @Override
      public void onClick(View v) {
        Set<String> ids = new HashSet<>();
        for (int i = 0; i < items.size(); i++) if (list.isItemChecked(i)) ids.add(items.get(i).id);
        GoTrackWidgetData.saveSelection(GoTrackWidgetConfigActivity.this, widgetId, ids);
        GoTrackWidgetProvider.update(GoTrackWidgetConfigActivity.this, AppWidgetManager.getInstance(GoTrackWidgetConfigActivity.this), widgetId);
        Intent result = new Intent();
        result.putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, widgetId);
        setResult(RESULT_OK, result);
        finish();
      }
    });
    root.addView(ok, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
    setContentView(root);
  }
}
