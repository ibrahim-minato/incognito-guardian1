package com.incognitoguardian

import android.accessibilityservice.AccessibilityService
import android.view.accessibility.AccessibilityEvent
import android.view.accessibility.AccessibilityNodeInfo
import android.widget.Toast
import android.content.Intent
import android.app.NotificationChannel
import android.app.NotificationManager
import android.os.Build
import androidx.core.app.NotificationCompat

class IncognitoDetectorService : AccessibilityService() {

    private var sessionAttempts = 0
    private var lastDetectionTime: Long = 0

    override fun onAccessibilityEvent(event: AccessibilityEvent?) {
        val pkg = event?.packageName?.toString() ?: ""
        
        // Monitor specific browsers
        val browsers = listOf("com.android.chrome", "com.sec.android.app.sbrowser", "org.mozilla.firefox", "com.microsoft.emmx")
        if (!browsers.contains(pkg)) return

        if (event?.eventType == AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED || 
            event?.eventType == AccessibilityEvent.TYPE_WINDOW_CONTENT_CHANGED) {
            
            val rootNode = rootInActiveWindow ?: return
            if (findIncognitoKeywords(rootNode)) {
                handleViolation(pkg)
            }
        }
    }

    private fun findIncognitoKeywords(node: AccessibilityNodeInfo?): Boolean {
        if (node == null) return false
        val text = (node.text ?: node.contentDescription ?: "").toString().lowercase()
        val keys = listOf("incognito", "private browsing", "private mode", "secret mode", "inprivate")
        
        if (keys.any { text.contains(it) }) return true
        
        for (i in 0 until node.childCount) {
            if (findIncognitoKeywords(node.getChild(i))) return true
        }
        return false
    }

    private fun handleViolation(browser: String) {
        val now = System.currentTimeMillis()
        if (now - lastDetectionTime < 3000) return 
        lastDetectionTime = now

        sessionAttempts++
        Utils.logEvent(this, "BLOCK", "Incognito attempt in $browser")

        // Block action
        performGlobalAction(GLOBAL_ACTION_HOME)
        
        val max = Utils.getMaxAttempts(this)
        if (sessionAttempts >= max) {
            triggerAlert("Limit Reached", "Max incognito attempts ($max) reached in $browser")
        } else {
            Toast.makeText(this, "Incognito mode is blocked by Guardian", Toast.LENGTH_SHORT).show()
        }
    }

    private fun triggerAlert(title: String, message: String) {
        // Local Notification as prototype for SMS/Email
        val channelId = "guardian_alerts"
        val manager = getSystemService(NOTIFICATION_SERVICE) as NotificationManager
        
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            manager.createNotificationChannel(NotificationChannel(channelId, "Guardian Alerts", NotificationManager.IMPORTANCE_HIGH))
        }

        val notification = NotificationCompat.Builder(this, channelId)
            .setContentTitle(title)
            .setContentText(message)
            .setSmallIcon(android.R.drawable.ic_dialog_alert)
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .build()
            
        manager.notify(sessionAttempts, notification)
        Utils.logEvent(this, "ALERT", "$title: $message")
    }

    override fun onInterrupt() {}
}
