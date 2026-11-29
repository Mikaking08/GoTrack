package app.gotrack.android;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.widget.RemoteViews;

/** Das GoTrack-Widget: zeigt frei waehlbare Ziele (z. B. alle mit Zeit). Groesse frei einstellbar. */
public class GoTrackWidgetProvider extends AppWidgetProvider {

  @Override
  public void onUpdate(Context context, AppWidgetManager manager, int[] widgetIds) {
    for (int id : widgetIds) update(context, manager, id);
  }

  @Override
  public void onDeleted(Context context, int[] widgetIds) {
    for (int id : widgetIds) GoTrackWidgetData.deleteSelection(context, id);
  }

  static void update(Context context, AppWidgetManager manager, int widgetId) {
    RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.gt_widget);

    Intent service = new Intent(context, GoTrackWidgetService.class);
    service.putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, widgetId);
    service.setData(Uri.parse(service.toUri(Intent.URI_INTENT_SCHEME)));
    views.setRemoteAdapter(R.id.gt_list, service);
    views.setEmptyView(R.id.gt_list, R.id.gt_empty);

    Intent launch = context.getPackageManager().getLaunchIntentForPackage(context.getPackageName());
    if (launch != null) {
      PendingIntent open = PendingIntent.getActivity(context, 0, launch, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
      views.setPendingIntentTemplate(R.id.gt_list, open);
      views.setOnClickPendingIntent(R.id.gt_header, open);
      views.setOnClickPendingIntent(R.id.gt_empty, open);
    }
    manager.updateAppWidget(widgetId, views);
    manager.notifyAppWidgetViewDataChanged(widgetId, R.id.gt_list);
  }

  /** Nach jedem Speichern in der App aufrufen: Widgets lesen die Daten neu. */
  static void refreshAll(Context context) {
    try {
      AppWidgetManager manager = AppWidgetManager.getInstance(context);
      int[] ids = manager.getAppWidgetIds(new ComponentName(context, GoTrackWidgetProvider.class));
      if (ids != null && ids.length > 0) manager.notifyAppWidgetViewDataChanged(ids, R.id.gt_list);
    } catch (Exception ignored) {
      // Widgets sind nur eine Zugabe
    }
  }
}
