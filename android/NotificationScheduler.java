package com.muslim.app;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.util.Log;

import java.util.Calendar;

/**
 * Schedules daily notifications via AlarmManager.
 *
 * Uses setExactAndAllowWhileIdle() on API 23+ for reliable delivery on
 * Samsung/doze devices. This is battery-efficient: the device is woken ONLY
 * at the scheduled time, not continuously.
 *
 * Note: setExactAndAllowWhileIdle is a one-shot alarm. NotificationReceiver
 * re-schedules it for the next day when it fires.
 */
public class NotificationScheduler {
    private static final String TAG = "NotifScheduler";

    private final Context context;

    public NotificationScheduler(Context context) {
        this.context = context.getApplicationContext();
    }

    /**
     * Schedule a daily notification at HH:MM.
     *
     * @param notifId   unique notification id (for cancel + PendingIntent)
     * @param id        string id (for re-scheduling)
     * @param type      notification type (morning, adhkar, etc.)
     * @param title     notification title
     * @param message   notification body
     * @param deepLink  route to open on tap (e.g. "#/adhkar")
     * @param time      "HH:MM" format
     */
    public void schedule(int notifId, String id, String type, String title, String message, String deepLink, String time) {
        try {
            String[] parts = time.split(":");
            int hour = Integer.parseInt(parts[0]);
            int minute = Integer.parseInt(parts[1]);

            Calendar calendar = Calendar.getInstance();
            calendar.set(Calendar.HOUR_OF_DAY, hour);
            calendar.set(Calendar.MINUTE, minute);
            calendar.set(Calendar.SECOND, 0);
            calendar.set(Calendar.MILLISECOND, 0);

            // If the time already passed today, schedule for tomorrow
            if (calendar.getTimeInMillis() <= System.currentTimeMillis()) {
                calendar.add(Calendar.DAY_OF_YEAR, 1);
            }

            long triggerAt = calendar.getTimeInMillis();

            Intent intent = new Intent(context, NotificationReceiver.class);
            intent.putExtra("id", id);
            intent.putExtra("notifId", notifId);
            intent.putExtra("type", type);
            intent.putExtra("title", title);
            intent.putExtra("message", message);
            intent.putExtra("deepLink", deepLink);
            intent.putExtra("time", time);

            PendingIntent pendingIntent = PendingIntent.getBroadcast(
                context, notifId, intent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

            AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
            if (am == null) {
                Log.e(TAG, "AlarmManager is null — cannot schedule");
                return;
            }

            // setExactAndAllowWhileIdle: fires even in doze mode (one-shot, battery-friendly)
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAt, pendingIntent);
            } else {
                am.setExact(AlarmManager.RTC_WAKEUP, triggerAt, pendingIntent);
            }

            Log.d(TAG, "Scheduled " + type + " at " + time + " (notifId=" + notifId + ", fires in "
                + ((triggerAt - System.currentTimeMillis()) / 1000 / 60) + " min)");
        } catch (Exception e) {
            Log.e(TAG, "schedule failed", e);
        }
    }

    public void cancel(int notifId) {
        try {
            Intent intent = new Intent(context, NotificationReceiver.class);
            PendingIntent pendingIntent = PendingIntent.getBroadcast(
                context, notifId, intent,
                PendingIntent.FLAG_NO_CREATE | PendingIntent.FLAG_IMMUTABLE);
            if (pendingIntent != null) {
                AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
                if (am != null) am.cancel(pendingIntent);
                pendingIntent.cancel();
                Log.d(TAG, "Cancelled notifId=" + notifId);
            }
        } catch (Exception e) {
            Log.e(TAG, "cancel failed", e);
        }
    }

    public void cancelAll() {
        try {
            // Cancel a generous range of notifIds
            for (int i = 50000; i < 60000; i++) {
                Intent intent = new Intent(context, NotificationReceiver.class);
                PendingIntent pi = PendingIntent.getBroadcast(
                    context, i, intent,
                    PendingIntent.FLAG_NO_CREATE | PendingIntent.FLAG_IMMUTABLE);
                if (pi != null) {
                    AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
                    if (am != null) am.cancel(pi);
                    pi.cancel();
                }
            }
            Log.d(TAG, "Cancelled all notifications");
        } catch (Exception e) {
            Log.e(TAG, "cancelAll failed", e);
        }
    }
}
