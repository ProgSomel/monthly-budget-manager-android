package com.progsomel.budgetmanager;

import android.app.Activity;
import android.content.res.Configuration;
import android.view.Window;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.Bridge;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * Keeps the system bars in step with the web UI's light/dark theme.
 *
 * Capacitor pads the WebView by the status/navigation bar insets, so the strip
 * behind those bars is the WebView's own background. This sets that background
 * to the page's canvas colour and flips the bar icons for contrast. The page
 * calls {@code AppTheme.set({ dark })} whenever its theme changes (see
 * scripts/app-theme.js, injected by scripts/build-web.mjs).
 */
@CapacitorPlugin(name = "AppTheme")
public class AppThemePlugin extends Plugin {

    // Must match --canvas in the website's app/globals.css.
    static final int CANVAS_LIGHT = 0xFFF4F5FA;
    static final int CANVAS_DARK = 0xFF080A12;

    @PluginMethod
    public void set(PluginCall call) {
        boolean dark = Boolean.TRUE.equals(call.getBoolean("dark", false));
        getActivity().runOnUiThread(() -> apply(getActivity(), getBridge(), dark));
        call.resolve();
    }

    static boolean systemIsDark(Activity activity) {
        int mode = activity.getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK;
        return mode == Configuration.UI_MODE_NIGHT_YES;
    }

    static void apply(Activity activity, Bridge bridge, boolean dark) {
        int color = dark ? CANVAS_DARK : CANVAS_LIGHT;
        Window window = activity.getWindow();
        window.getDecorView().setBackgroundColor(color);
        if (bridge != null && bridge.getWebView() != null) bridge.getWebView().setBackgroundColor(color);
        WindowInsetsControllerCompat insets = WindowCompat.getInsetsController(window, window.getDecorView());
        insets.setAppearanceLightStatusBars(!dark);
        insets.setAppearanceLightNavigationBars(!dark);
    }
}
