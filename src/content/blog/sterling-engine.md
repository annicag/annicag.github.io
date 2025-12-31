---
title: "Sterling Engine Drawings"
url: "sterling-engine"
description: "Embedded engine_drawings.pdf — automatically fit to the page width."
pubDate: 2024-09-22
heroImage: "/engine/engine.jpeg"
tags: ["CAD","Drawings"]
roles: ["Documentation"]
duration: "—"
published: true
---

## Engine Drawings (Auto-fit to width)

> If your browser blocks inline PDFs (mobile Safari or privacy settings), use the **Open in new tab** or **Download** links below.

---

<div id="pdf-wrapper" style="width:100%;height:80vh;border:1px solid rgba(148,163,184,0.12);border-radius:8px;overflow:hidden;background:#0b1220;">
  <iframe
    id="pdf-frame"
    src="/engine/engine_drawings.pdf#page=1&zoom=page-width"
    title="Engine Drawings"
    style="width:100%;height:100%;border:0;display:block;"
  ></iframe>

  <noscript>
    <object data="/engine/engine_drawings.pdf" type="application/pdf" width="100%" height="100%">
      <p style="color:#f8fafc;padding:12px;">
        Inline PDF is not supported. <a href="/engine/engine_drawings.pdf" target="_blank" rel="noopener">Open or download the PDF</a>.
      </p>
    </object>
  </noscript>
</div>

<div style="margin-top:10px;font-size:0.95rem;color:#94a3b8;">
  <a href="/engine/engine_drawings.pdf" target="_blank" rel="noopener">Open in new tab</a> · <a href="/engine/engine_drawings.pdf" download>Download PDF</a>
</div>

<script type="module">
  (function () {
    const base = '/engine/engine_drawings.pdf';
    const frame = document.getElementById('pdf-frame');
    if (!frame) return;

    // Ensure initial src is the "fit width" hint.
    function setFitSrc() {
      // Use both zoom=page-width and view=FitH as hints; some viewers prefer one or the other
      frame.src = base + '#page=1&zoom=page-width';
    }

    setFitSrc();

    // Re-apply src when the viewport width changes significantly so the built-in PDF viewer reflows.
    // Debounced, and only when width delta is > threshold to avoid jitter during pinch-zoom.
    let lastWidth = window.innerWidth;
    let timer = null;
    const THRESHOLD = 40; // pixels change required to trigger reload
    const DEBOUNCE_MS = 180;

    function handleResize() {
      const w = Math.round(window.innerWidth || document.documentElement.clientWidth);
      const delta = Math.abs(w - lastWidth);
      if (delta < THRESHOLD) return;
      lastWidth = w;
      clearTimeout(timer);
      timer = setTimeout(() => {
        // reapply the src (forces many viewers to recalc zoom/fit)
        try {
          setFitSrc();
        } catch (e) {
          // ignore
        }
      }, DEBOUNCE_MS);
    }

    window.addEventListener('resize', handleResize);
    // visualViewport helps detect pinch-zoom changes in some browsers
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', () => {
        // visualViewport width is fractional during pinch-zoom — round it
        handleResize();
      });
    }

    // As a last-resort check: if the iframe renders extremely small (browser blocked or failed),
    // append a friendly fallback note (visible to users), but still do not show controls.
    setTimeout(() => {
      try {
        const rect = frame.getBoundingClientRect();
        if (rect.height < 20 || rect.width < 20) addFallbackNote();
      } catch (e) {
        addFallbackNote();
      }
    }, 800);

    function addFallbackNote() {
      const wrapper = document.getElementById('pdf-wrapper');
      if (!wrapper || wrapper.querySelector('.pdf-fallback-note')) return;
      const n = document.createElement('div');
      n.className = 'pdf-fallback-note';
      n.style.padding = '12px';
      n.style.background = '#111827';
      n.style.color = '#e6e6e6';
      n.style.fontSize = '14px';
      n.style.textAlign = 'center';
      n.style.marginTop = '8px';
      n.textContent = "This browser may block inline PDFs. Use 'Open in new tab' or 'Download' to view the file.";
      wrapper.appendChild(n);
    }
  })();
</script>

---
