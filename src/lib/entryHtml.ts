/* Static marketing markup carried over from the original index.html (trusted, no user data). */
export const XMENU = `<div class="xmenu" id="xmenu">
     <div><h4>Learn</h4><a href="#/lectures">Lectures</a><a href="#/tests">Tests</a><a href="#/materials">Study materials</a><a href="#/mindmaps">Mind maps</a></div>
     <div><h4>Subjects</h4><a href="#/lectures?sub=phy" style="--c:var(--phy)"><i></i>Physics</a><a href="#/lectures?sub=che" style="--c:var(--che)"><i></i>Chemistry</a><a href="#/lectures?sub=bio" style="--c:var(--bio)"><i></i>Biology</a><a href="#/lectures?sub=mat" style="--c:var(--mat)"><i></i>Maths</a></div>
     <div><h4>Exams</h4><a href="#/practice">My practice tests</a><a href="#/results">My results</a></div>
    </div>`;

export const ART = `<div class="art" aria-hidden="true">
    <div class="shape"><svg viewBox="0 0 520 340" fill="none" stroke="#f3f1e7" stroke-linecap="round" stroke-linejoin="round">
     <g stroke-width="3" opacity=".95"><circle cx="110" cy="100" r="8" fill="#f3f1e7"/><ellipse cx="110" cy="100" rx="56" ry="19"/><ellipse cx="110" cy="100" rx="56" ry="19" transform="rotate(60 110 100)"/><ellipse cx="110" cy="100" rx="56" ry="19" transform="rotate(120 110 100)"/></g>
     <g stroke-width="3"><path d="M262 58l26 15v30l-26 15-26-15V73z"/><circle cx="262" cy="88" r="11"/></g>
     <g stroke="#ffb08f" stroke-width="3"><path d="M390 46c0 28 40 28 40 56s-40 28-40 56M430 46c0 28-40 28-40 56s40 28 40 56"/><path d="M396 62h28M394 142h32M402 88h16M402 116h16"/></g>
     <g stroke="#9fd0ff" stroke-width="3"><path d="M40 250h170M50 250c15-44 30-44 45 0s30 44 45 0 30-44 45 0"/></g>
     <g fill="#f3f1e7" stroke="none" font-family="Figtree,sans-serif" font-weight="700"><text x="240" y="196" font-size="26">PV = nRT</text><text x="240" y="244" font-size="26">∫ eˣ dx = eˣ + C</text><text x="240" y="292" font-size="26">E = hν</text></g>
    </svg></div>
    <span class="dia"></span>
    <svg class="spark" viewBox="0 0 64 64" stroke="#f5b82e" stroke-width="5" stroke-linecap="round"><path d="M32 4v20M32 40v20M4 32h20M40 32h20M12 12l12 12M40 40l12 12M52 12L40 24M24 40L12 52"/></svg>
    <span class="dot"></span>
   </div>`;

export const STRIP = `<nav class="estrip" aria-label="Sections"><div class="in">
  <a href="#/lectures"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="14" rx="3"/><path d="M10 8.5v5l4.5-2.5z" fill="currentColor"/></svg><span>Lectures<small>Topic-wise videos</small></span></a>
  <a href="#/tests"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/></svg><span>Tests<small>Topic-wise practice</small></span></a>
  <a href="#/materials"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/></svg><span>Study materials<small>Notes and PDFs</small></span></a>
  <a href="#/mindmaps"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><circle cx="4" cy="5" r="2"/><circle cx="20" cy="5" r="2"/><circle cx="4" cy="19" r="2"/><circle cx="20" cy="19" r="2"/><path d="M6 6l4 4M18 6l-4 4M6 18l4-4M18 18l-4-4"/></svg><span>Mind maps<small>Revise fast</small></span></a>
 </div></nav>`;

export const STEPS = `<section class="hs" style="background:var(--card)"><div class="in">
  <h2>How Smart Board works</h2><p class="sub">One path from your first lecture to your rank in a full test.</p>
  <div class="steps">
   <div class="step"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="14" rx="3"/><path d="M10 8.5v5l4.5-2.5z" fill="currentColor"/></svg></div><h3>Watch the lecture</h3><p>Pick a lesson and watch each topic's video in order.</p></div>
   <div class="step"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/></svg></div><h3>Revise smart</h3><p>Go over the study material, then lock it in with the mind map.</p></div>
   <div class="step"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/></svg></div><h3>Practise the topic</h3><p>Attempt the topic test to find what you still miss.</p></div>
   <div class="step"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 6h3v2a3 3 0 0 1-3 3M7 6H4v2a3 3 0 0 0 3 3"/></svg></div><h3>Take the full test</h3><p>Sit your teacher's NTA-style paper and see your rank.</p></div>
  </div>
 </div></section>`;

export const NTA = `<section class="hs nta"><div class="in ntag">
  <div class="mock" aria-hidden="true">
   <div class="mt">Weekly NEET test<span>01:42:18</span></div>
   <div class="mb"><div class="q"><b>Question 12</b>The light reaction of photosynthesis takes place in the
     <div style="height:8px"></div><div class="o">A. Stroma</div><div class="o s">B. Thylakoid membranes</div><div class="o">C. Cytoplasm</div><div class="o">D. Mitochondrial matrix</div></div>
    <div class="pal"><i style="background:#2fa84f">1</i><i style="background:#2fa84f">2</i><i style="background:#d93a2b">3</i><i style="background:#2fa84f">4</i><i style="background:#6c3fb5;border-radius:50%">5</i><i style="background:#2fa84f">6</i><i style="background:#2fa84f">7</i><i style="background:#d93a2b">8</i><i style="background:#2fa84f">9</i><i style="background:#2fa84f">10</i><i style="background:#6c3fb5;border-radius:50%">11</i><i style="background:#e6e8ec;color:#333;outline:2px solid #f0b429">12</i><i style="background:#e6e8ec;color:#333">13</i><i style="background:#e6e8ec;color:#333">14</i><i style="background:#e6e8ec;color:#333">15</i><i style="background:#e6e8ec;color:#333">16</i></div></div>
   <div class="btns"><span style="background:#2fa84f">Save &amp; Next</span><span style="background:#f08c1a">Save &amp; Mark for Review</span><span style="background:#1d64c4">Mark for Review &amp; Next</span><span style="background:#1d2a44;margin-left:auto">Submit</span></div>
  </div>
  <div><h2>Practise on the real NTA screen</h2><p class="sub" style="margin-bottom:22px">The same layout you'll see on exam day, so nothing surprises you.</p>
   <ul class="feat">
    <li><i><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5"/></svg></i><div><b>Live countdown timer</b><span>The test submits itself the moment time runs out.</span></div></li>
    <li><i><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="3.5"/><rect x="3" y="14" width="7" height="7" rx="3.5"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg></i><div><b>Question palette and mark for review</b><span>Skipped questions come back to you before you submit.</span></div></li>
    <li><i><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/></svg></i><div><b>Fair-test protection</b><span>Full screen, with tab switches recorded and limited.</span></div></li>
    <li><i><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg></i><div><b>Instant score, then your rank</b><span>See your marks right away and your rank once results are published.</span></div></li>
   </ul></div>
 </div></section>`;

export const FOOTCOLS = `<div><h4>Learn</h4><a href="#/lectures">Lectures</a><a href="#/tests">Tests</a><a href="#/materials">Study materials</a><a href="#/mindmaps">Mind maps</a></div>
  <div><h4>Subjects</h4><a href="#/lectures?sub=phy">Physics</a><a href="#/lectures?sub=che">Chemistry</a><a href="#/lectures?sub=bio">Biology</a><a href="#/lectures?sub=mat">Maths</a></div>
  <div><h4>Exams</h4><a href="#/practice">My practice tests</a><a href="#/results">My results</a></div>
`;

export const NAVICON: Record<string, string> = {
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/></svg>`,
  lectures: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="2" y="4" width="20" height="14" rx="3"/><path d="M10 8.5v5l4.5-2.5z" fill="currentColor"/><path d="M8 21h8"/></svg>`,
  tests: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/></svg>`,
  materials: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/></svg>`,
  mindmaps: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><circle cx="4" cy="5" r="2"/><circle cx="20" cy="5" r="2"/><circle cx="4" cy="19" r="2"/><circle cx="20" cy="19" r="2"/><path d="M6 6l4 4M18 6l-4 4M6 18l4-4M18 18l-4-4"/></svg>`,
  practice: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg>`,
  results: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 6h3v2a3 3 0 0 1-3 3M7 6H4v2a3 3 0 0 0 3 3"/></svg>`,
  payments: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></svg>`,
};
export const LOGOUT_ICON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>`;
