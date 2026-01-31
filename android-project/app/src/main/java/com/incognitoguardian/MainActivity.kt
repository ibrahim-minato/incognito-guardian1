package com.incognitoguardian

import android.app.AlertDialog
import android.content.Intent
import android.os.Bundle
import android.provider.Settings
import android.widget.*
import androidx.appcompat.app.AppCompatActivity

class MainActivity : AppCompatActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        findViewById<Button>(R.id.btnEnableService).setOnClickListener {
            startActivity(Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS))
        }

        findViewById<Button>(R.id.btnAdminSettings).setOnClickListener {
            promptPin {
                startActivity(Intent(this, SettingsActivity::class.java))
            }
        }
        
        updateDashboard()
    }

    private fun updateDashboard() {
        // Simple dashboard logic
        val logs = Utils.getLogs(this)
        val todayCount = logs.lines().count { it.contains("BLOCK") }
        findViewById<TextView>(R.id.tvStatus).text = "Attempts Today: $todayCount"
    }

    private fun promptPin(onSuccess: () -> Unit) {
        val input = EditText(this).apply { inputType = android.text.InputType.TYPE_CLASS_NUMBER or android.text.InputType.TYPE_NUMBER_VARIATION_PASSWORD }
        AlertDialog.Builder(this)
            .setTitle("Enter Parental PIN")
            .setView(input)
            .setPositiveButton("Unlock") { _, _ ->
                if (Utils.verifyPin(this, input.text.toString())) onSuccess()
                else Toast.makeText(this, "Incorrect PIN", Toast.LENGTH_SHORT).show()
            }
            .setNegativeButton("Cancel", null)
            .show()
    }
}
