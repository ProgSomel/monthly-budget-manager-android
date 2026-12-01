package com.progsomel.budgetmanager;

import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(AppThemePlugin.class);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        // Until the page reports its theme, assume it follows the system (the
        // web UI's default), so dark-mode users don't get a light flash.
        AppThemePlugin.apply(this, getBridge(), AppThemePlugin.systemIsDark(this));
    }
}
