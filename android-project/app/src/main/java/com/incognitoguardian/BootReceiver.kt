package com.incognitoguardian

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

class BootReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action == Intent.ACTION_BOOT_COMPLETED) {
            // Note: Accessibility services are usually persisted by the system,
            // but we can log the restart here or check status.
            Utils.logEvent(context, "SYSTEM", "Device rebooted, protection active.")
        }
    }
}
