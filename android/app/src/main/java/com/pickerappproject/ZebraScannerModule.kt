package com.pickerappproject

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import androidx.core.content.ContextCompat   
import com.facebook.react.bridge.*
import com.facebook.react.modules.core.DeviceEventManagerModule

class ZebraScannerModule(
    private val reactContext: ReactApplicationContext
) : ReactContextBaseJavaModule(reactContext) {

    private var isRegistered = false

    private val zebraReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            val barcode = intent?.getStringExtra("barcode_string")
            if (!barcode.isNullOrEmpty()) {
                sendToJS(barcode)
            }
        }
    }

    override fun getName(): String {
        return "ZebraScanner"
    }

    @ReactMethod
    fun startListening() {
        if (isRegistered) return

        val filter = IntentFilter("android.intent.ACTION_DECODE_DATA")

        ContextCompat.registerReceiver(
            reactContext,
            zebraReceiver,
            filter,
            ContextCompat.RECEIVER_NOT_EXPORTED 
        )

        isRegistered = true
    }

    @ReactMethod
    fun stopListening() {
        if (!isRegistered) return

        reactContext.unregisterReceiver(zebraReceiver)
        isRegistered = false
    }

    private fun sendToJS(barcode: String) {
        reactContext
            .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
            .emit("ZEBRA_SCAN", barcode)
    }
}
