document.getElementById('app').innerHTML = `
  <header style="padding:1rem;display:flex;align-items:center;justify-content:space-between;background:#111827">
    <div style="display:flex;align-items:center;gap:0.5rem;">
      <div style="width:40px;height:40px;border-radius:12px;background:linear-gradient(135deg,#ec4899,#6366f1);display:flex;align-items:center;justify-content:center;font-weight:bold;">PC</div>
      <div>
        <div style="font-weight:600;">Production Company</div>
        <div style="font-size:12px;color:#9ca3af;">Film · Design · Tech</div>
      </div>
    </div>
  </header>
  <main>
    <section>
      <h1>We Produce Creativity</h1>
      <p>From games to films, design to IT — we cover it all.</p>
    </section>
    <section>
      <h2>Our Services</h2>
      <div class="card">🎨 UI/UX Design — User-focused interfaces</div>
      <div class="card">🎮 Game Development — 2D / 3D / Unreal / Unity</div>
      <div class="card">✨ VFX & 3D Modeling</div>
      <div class="card">📈 Digital Marketing</div>
      <div class="card">🎥 Photography & Videography</div>
      <div class="card">💼 Accounting Services</div>
      <div class="card">🔌 Networking & IT</div>
    </section>
    <section>
      <h2>Our Team</h2>
      <div class="card">Member One — Creative Director</div>
      <div class="card">Member Two — Game Developer</div>
      <div class="card">Member Three — UI/UX Designer</div>
      <div class="card">Member Four — Photographer</div>
      <div class="card">Member Five — Videographer</div>
      <div class="card">Member Six — VFX Artist</div>
      <div class="card">Member Seven — Accountant</div>
    </section>
    <footer>
      © 2025 Production Company. All rights reserved.
    </footer>
  </main>
`;
