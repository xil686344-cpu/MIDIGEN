package dev.boduarelabs.MIDIGEN

import android.app.Activity
import android.os.Bundle
import android.webkit.WebView
import android.webkit.WebViewClient

/** MIDIGEN (BoduareLabs ©) - WebView offline, zero dipendenze.
 *  I file web stanno in android/app/src/main/assets/www/ (copiati da root con copy-www.sh).
 *  BoduareLabs © */
class MainActivity : Activity() {
  private lateinit var w: WebView
  override fun onCreate(s: Bundle?) {
    super.onCreate(s)
    w = WebView(this).apply {
      settings.javaScriptEnabled = true
      settings.domStorageEnabled = true
      settings.allowFileAccess = true
      settings.mediaPlaybackRequiresUserGesture = false
      webViewClient = WebViewClient()
      loadUrl("file:///android_asset/www/index.html")
    }
    setContentView(w)
  }
  override fun onBackPressed() {
    if (::w.isInitialized && w.canGoBack()) w.goBack() else super.onBackPressed()
  }
}
