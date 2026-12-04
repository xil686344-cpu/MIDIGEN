import SwiftUI
import WebKit

/// midigen (BoduareLabs) - WKWebView offline. Aggiungi root (index.html) come folder "www" in Xcode.
@main
struct MidigenApp: App {
  var body: some Scene { WindowGroup { WebContent() } }
}
struct WebContent: UIViewRepresentable {
  func makeUIView(context: Context) -> WKWebView {
    let w = WKWebView()
    if let u = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "www") { w.loadFileURL(u, allowingReadAccessTo: u.deletingLastPathComponent()) }
    return w
  }
  func updateUIView(_ v: WKWebView, context: Context) {}
}
