package com.muslim.app;

import android.Manifest;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;
import android.os.Bundle;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.widget.Toast;

import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.content.ContextCompat;

/**
 * Reference MainActivity showing the complete integration:
 *
 * 1. Inject NotificationBridge into the WebView as "AndroidNotifications"
 * 2. Request POST_NOTIFICATIONS permission (Android 13+)
 * 3. Handle notification taps (deep links)
 *
 * The Muslim PWA calls window.AndroidNotifications.sendTestNotification(...)
 * which triggers NotificationBridge.sendTestNotification() → shows a native
 * notification via NotificationManagerCompat immediately.
 */
public class MainActivity extends AppCompatActivity {

    private WebView webView;
    private NotificationBridge notificationBridge;

    // Permission request launcher (Android 13+)
    private final ActivityResultLauncher<String> requestPermissionLauncher =
        registerForActivityResult(new ActivityResultContracts.RequestPermission(), isGranted -> {
            if (isGranted) {
                Toast.makeText(this, "Notification permission granted", Toast.LENGTH_SHORT).show();
            } else {
                Toast.makeText(this, "Notification permission denied — notifications won't appear", Toast.LENGTH_LONG).show();
            }
        });

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        webView = new WebView(this);
        setContentView(webView);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);

        // --- Inject the notification bridge ---
        notificationBridge = new NotificationBridge(this);
        webView.addJavascriptInterface(notificationBridge, "AndroidNotifications");

        // --- Request POST_NOTIFICATIONS permission (Android 13+) ---
        requestNotificationPermission();

        // --- Handle deep link if launched from a notification tap ---
        handleDeepLink(getIntent());

        // --- Load the Muslim PWA ---
        // Copy the contents of AB1/dist/ into app/src/main/assets/web/
        webView.loadUrl("file:///android_asset/web/index.html");
    }

    private void requestNotificationPermission() {
        if (Build.VERSION.SDK_INT >= 33) {
            if (ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS)
                    != PackageManager.PERMISSION_GRANTED) {
                requestPermissionLauncher.launch(Manifest.permission.POST_NOTIFICATIONS);
            }
        }
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        // App was already running — handle the notification tap deep link
        handleDeepLink(intent);
    }

    /**
     * When a notification is tapped, NotificationReceiver builds a PendingIntent
     * that launches MainActivity with the "deepLink" extra (e.g. "#/hadith").
     * We inject it into the WebView's localStorage so the Muslim PWA's
     * MainLayout can read it on focus and navigate to the correct page.
     */
    private void handleDeepLink(Intent intent) {
        if (intent == null) return;
        String deepLink = intent.getStringExtra("deepLink");
        if (deepLink != null && !deepLink.isEmpty()) {
            final String js = "javascript:try{localStorage.setItem('ab1:pendingDeepLink','" + deepLink + "');window.dispatchEvent(new Event('focus'));}catch(e){}";
            webView.post(() -> webView.evaluateJavascript(js, null));
        }
    }

    @Override
    public void onBackPressed() {
        if (webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }
}
