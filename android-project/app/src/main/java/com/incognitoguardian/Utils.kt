package com.incognitoguardian

import android.content.Context
import android.content.SharedPreferences
import java.io.File
import java.security.MessageDigest
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

object Utils {
    private const val PREF_NAME = "IncognitoGuardianPrefs"
    private const val KEY_MAX_ATTEMPTS = "max_attempts"
    private const val KEY_ADMIN_PIN_HASH = "admin_pin_hash"
    private const val KEY_IS_PREMIUM = "is_premium"
    private const val LOG_FILE_NAME = "incognito_logs.txt"

    const val DEFAULT_MAX_ATTEMPTS = 3

    // PIN Security
    fun setAdminPin(context: Context, pin: String) {
        val hash = hashPin(pin)
        context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE)
            .edit().putString(KEY_ADMIN_PIN_HASH, hash).apply()
    }

    fun verifyPin(context: Context, inputPin: String): Boolean {
        val storedHash = context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE)
            .getString(KEY_ADMIN_PIN_HASH, hashPin("1234")) // Default 1234
        return storedHash == hashPin(inputPin)
    }

    private fun hashPin(pin: String): String {
        val bytes = MessageDigest.getInstance("SHA-256").digest(pin.toByteArray())
        return bytes.joinToString("") { "%02x".format(it) }
    }

    // Settings
    fun getMaxAttempts(context: Context): Int {
        return context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE)
            .getInt(KEY_MAX_ATTEMPTS, DEFAULT_MAX_ATTEMPTS)
    }

    fun setMaxAttempts(context: Context, max: Int) {
        context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE)
            .edit().putInt(KEY_MAX_ATTEMPTS, max).apply()
    }

    // Premium Features
    fun isPremium(context: Context): Boolean {
        return context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE)
            .getBoolean(KEY_IS_PREMIUM, false)
    }

    fun setPremiumStatus(context: Context, status: Boolean) {
        context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE)
            .edit().putBoolean(KEY_IS_PREMIUM, status).apply()
    }

    // Logging
    fun logEvent(context: Context, type: String, details: String) {
        val timestamp = SimpleDateFormat("yyyy-MM-dd HH:mm:ss", Locale.getDefault()).format(Date())
        val logEntry = "[$timestamp] $type: $details\n"
        try {
            File(context.filesDir, LOG_FILE_NAME).appendText(logEntry)
        } catch (e: Exception) { e.printStackTrace() }
    }

    fun getLogs(context: Context): String {
        val file = File(context.filesDir, LOG_FILE_NAME)
        return if (file.exists()) file.readText() else "No logs found."
    }
}
