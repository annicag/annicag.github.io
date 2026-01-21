---
title: "Stirling Engine — SolidWorks Modeling, Assembly & Drawing Package"
url: "sterling-engine"
description: "SolidWorks engine CAD with a mate-driven assembly and fully dimensioned drawing set (materials + BOM-ready documentation)."
pubDate: 2024-09-22
heroImage: "/engine/banner.jpg"
category: "builds-cad"
tags: ["SolidWorks", "CAD", "Assembly", "Mates", "Drawings", "Materials", "BOM"]
roles: ["CAD Modeling", "Assembly", "Drawings"]
duration: "—"
published: true
---

## Stirling Engine — SolidWorks CAD + Documentation

A SolidWorks-based Stirling engine build focused on **clean parametric modeling**, a **fully constrained assembly** (mate strategy + stable rebuilds), and a **manufacturing-style drawing package** with materials and clear communication.

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1rem;align-items:stretch;margin:1rem 0 1.25rem 0;">

  <div style="border:1px solid rgba(148,163,184,0.22);border-radius:12px;padding:14px 14px 12px;background:rgba(56,189,248,0.10);height:100%;">
    <div style="font-weight:650;font-size:1.05rem;margin-bottom:8px;color:#0f172a;">CAD + Assembly Focus</div>
    <ul style="margin:0;padding-left:1.1rem;color:#0f172a;line-height:1.55;">
      <li><b>Parametric part modeling</b> with fully-defined sketches and edit-friendly feature structure.</li>
      <li><b>Assembly structure</b>: logical subassemblies and reference geometry for predictable alignment.</li>
      <li><b>Mate strategy</b>: concentric/coincident/distance/angle mates organized to avoid over-constraint.</li>
      <li><b>Mass properties</b>: materials applied per component for consistent documentation and sanity checks.</li>
    </ul>
  </div>

  <div style="border:1px solid rgba(148,163,184,0.22);border-radius:12px;padding:14px 14px 12px;background:rgba(56,189,248,0.10);height:100%;">
    <div style="font-weight:650;font-size:1.05rem;margin-bottom:8px;color:#0f172a;">Drawings + Documentation</div>
    <ul style="margin:0;padding-left:1.1rem;color:#0f172a;line-height:1.55;">
      <li><b>Part drawings</b> with readable dimensioning, callouts, and clear view choices.</li>
      <li><b>Assembly documentation</b> for how components relate and should be built/checked.</li>
      <li><b>Consistency</b>: units, annotation style, and labeling standardized across the set.</li>
      <li><b>Manufacturing clarity</b>: dimensions placed to communicate function-critical features first.</li>
    </ul>
  </div>

</div>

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

<div style="margin-top:10px;font-size:0.95rem;color:#64748b;">
  <a href="/engine/engine_drawings.pdf" target="_blank" rel="noopener">Open in new tab</a> ·
  <a href="/engine/engine_drawings.pdf" download>Download PDF</a>
</div>

<script type="module">
  (function () {
    const base = '/engine/engine_drawings.pdf';
    const frame = document.getElementById('pdf-frame');
    if (!frame) return;

    function setFitSrc() {
      frame.src = base + '#page=1&zoom=page-width';
    }

    setFitSrc();

    let lastWidth = window.innerWidth;
    let timer = null;
    const THRESHOLD = 40;
    const DEBOUNCE_MS = 180;

    function handleResize() {
      const w = Math.round(window.inner
