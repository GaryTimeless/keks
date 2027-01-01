// The games have their own global styles. Isolate the shared navigation.
(() => {
  const bar = document.createElement('keks-bar')
  const ui = bar.attachShadow({mode:'open'})
  ui.innerHTML = `
    <style>
      :host{display:block;position:absolute;inset:0 0 auto;height:44px;z-index:4}
      nav{background:#fffaed;color:#142f54;display:flex;align-items:center;gap:clamp(10px,2vw,24px);padding:0 3vw;height:44px;font:600 clamp(14px,2.7vw,15px)/1 system-ui;box-shadow:0 2px 6px #102e4826}
      a{color:inherit;text-decoration:none;display:flex;align-items:center;min-height:44px;min-width:44px;gap:6px}
      a:hover{text-decoration:underline}
      a:focus-visible{outline:3px solid #1977b1;outline-offset:-3px}
      a:first-child{margin-right:auto;letter-spacing:-.04em;font-size:17px;font-weight:900}
      a:nth-child(2){font-weight:800}
      @media(max-width:480px){b{display:none}nav{padding:0 2vw}a:first-child{margin-right:0}a:nth-child(2){margin-right:auto}}
      @media(max-width:359px){nav{font-size:12px}}
    </style>
    <nav aria-label="KEKS.studio">
      <a href="/" aria-label="KEKS.studio Startseite"><img width="30" height="30" src="/assets/keks.svg" alt=""><b>KEKS.studio</b></a>
      <a href="/spiele/">← Alle Spiele</a>
      <a href="/impressum/" target="_blank" rel="noopener">Impressum</a>
      <a href="/datenschutz/" target="_blank" rel="noopener">Datenschutz</a>
    </nav>`
  // Loaded with async, this can run before <body> exists. Wait for it instead of failing.
  if (document.body) document.body.prepend(bar)
  else new MutationObserver((_, o) => {
    if (document.body) { o.disconnect(); document.body.prepend(bar) }
  }).observe(document.documentElement, {childList: true})
})()
