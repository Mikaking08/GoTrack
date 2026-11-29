package app.gotrack.android;

import android.appwidget.AppWidgetManager;
import android.content.Context;
import android.content.Intent;
import android.text.format.DateUtils;
import android.view.View;
import android.widget.RemoteViews;
import android.widget.RemoteViewsService;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

/** Liefert die Zeilen der Widget-Liste. */
public class GoTrackWidgetService extends RemoteViewsService {
  @Override
  public RemoteViewsFactory onGetViewFactory(Intent intent) {
    int id = intent.getIntExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, AppWidgetManager.INVALID_APPWIDGET_ID);
    return new Factory(getApplicationContext(), id);
  }

  private static final class Factory implements RemoteViewsFactory {
    private final Context context;
    private final int widgetId;
    private List<GoTrackWidgetData.Item> items = new ArrayList<>();

    Factory(Context context, int widgetId) {
      this.context = context;
      this.widgetId = widgetId;
    }

    @Override
    public void onCreate() {}

    @Override
    public void onDataSetChanged() {
      try {
        items = GoTrackWidgetData.loadSelected(context, widgetId);
      } catch (Exception e) {
        items = new ArrayList<>();
      }
    }

    @Override
    public void onDestroy() {
      items.clear();
    }

    @Override
    public int getCount() {
      return items.size();
    }

    @Override
    public RemoteViews getViewAt(int position) {
      RemoteViews rv = new RemoteViews(context.getPackageName(), R.layout.gt_widget_item);
      if (position < 0 || position >= items.size()) return rv;
      GoTrackWidgetData.Item it = items.get(position);
      String title = (it.icon != null && !it.icon.isEmpty() ? it.icon + " " : "") + it.title;
      rv.setTextViewText(R.id.gt_item_title, title);
      rv.setProgressBar(R.id.gt_item_bar, 100, it.percent, false);

      StringBuilder sub = new StringBuilder();
      if (it.total > 0) sub.append(it.done).append("/").append(it.total);
      else sub.append(it.percent).append(" %");
      if (it.percent == 100) sub.append(" ✓");
      if (it.timed) {
        long now = System.currentTimeMillis();
        CharSequence rel = DateUtils.getRelativeTimeSpanString(it.timerAt, now, DateUtils.MINUTE_IN_MILLIS, DateUtils.FORMAT_ABBREV_RELATIVE);
        CharSequence abs = android.text.format.DateFormat.getMediumDateFormat(context).format(new Date(it.timerAt)) + " "
            + android.text.format.DateFormat.getTimeFormat(context).format(new Date(it.timerAt));
        sub.append("  ·  ⏱ ").append(rel).append(" (").append(abs).append(")");
      }
      rv.setTextViewText(R.id.gt_item_sub, sub.toString());
      rv.setTextColor(R.id.gt_item_sub, it.overdue ? 0xFFE5484D : context.getResources().getColor(R.color.gt_muted, null));
      rv.setViewVisibility(R.id.gt_item_bar, View.VISIBLE);
      rv.setOnClickFillInIntent(R.id.gt_item_root, new Intent());
      return rv;
    }

    @Override
    public RemoteViews getLoadingView() {
      return null;
    }

    @Override
    public int getViewTypeCount() {
      return 1;
    }

    @Override
    public long getItemId(int position) {
      return position;
    }

    @Override
    public boolean hasStableIds() {
      return false;
    }
  }
}
