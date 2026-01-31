package com.incognitoguardian

import android.os.Bundle
import android.widget.*
import androidx.appcompat.app.AppCompatActivity

class SettingsActivity : AppCompatActivity() {

    private lateinit var etMaxAttempts: EditText
    private lateinit var btnSave: Button
    private lateinit var tvLogs: TextView
    private lateinit var btnUpgrade: Button

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_settings)

        etMaxAttempts = findViewById(R.id.etMaxAttempts)
        btnSave = findViewById(R.id.btnSaveSettings)
        tvLogs = findViewById(R.id.tvLogs)
        btnUpgrade = findViewById(R.id.btnUpgrade)

        loadSettings()
        loadLogs()

        btnSave.setOnClickListener {
            val maxStr = etMaxAttempts.text.toString()
            if (maxStr.isNotEmpty()) {
                val max = maxStr.toInt()
                // Premium lock logic
                if (!Utils.isPremium(this) && max < 3) {
                    Toast.makeText(this, "Upgrade to Premium to set limit below 3", Toast.LENGTH_LONG).show()
                    etMaxAttempts.setText("3")
                } else {
                    Utils.setMaxAttempts(this, max)
                    Toast.makeText(this, "Settings Saved", Toast.LENGTH_SHORT).show()
                }
            }
        }

        btnUpgrade.setOnClickListener {
            // Placeholder for your working Paystack integration
            Toast.makeText(this, "Launching Paystack...", Toast.LENGTH_SHORT).show()
            // Simulating success for prototype
            Utils.setPremiumStatus(this, true)
            loadSettings()
            Toast.makeText(this, "Premium Features Unlocked!", Toast.LENGTH_LONG).show()
        }
    }

    private fun loadSettings() {
        val currentMax = Utils.getMaxAttempts(this)
        etMaxAttempts.setText(currentMax.toString())
        
        if (Utils.isPremium(this)) {
            btnUpgrade.visibility = android.view.View.GONE
            findViewById<TextView>(R.id.tvPremiumStatus).text = "Premium Active (PRO)"
        }
    }

    private fun loadLogs() {
        tvLogs.text = Utils.getLogs(this)
    }
}
