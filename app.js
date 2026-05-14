const $ = id => document.getElementById(id);

const fields = {
  siteType: $("siteType"),
  styleType: $("styleType"),
  name: $("nameInput"),
  tagline: $("taglineInput"),
  desc: $("descInput"),
  buttonText: $("buttonText"),
  buttonLink: $("buttonLink"),
  items: $("itemsInput"),
  contact: $("contactInput")
};

const preview = $("preview");
const codeOutput = $("codeOutput");

$("modeBtn").onclick = () => {
  document.body.classList.toggle("light");
  $("modeBtn").textContent = document.body.classList.contains("light") ? "🌙" : "☀️";
};

document.querySelectorAll(".tab").forEach(tab => {
  tab.onclick = () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    tab.classList.add("active");
    $(tab.dataset.tab + "Tab").classList.add("active");
  };
});

$("sampleBtn").onclick = () => {
  fields.siteType.value = "portfolio";
  fields.styleType.value = "dark";
  fields.name.value = "Rezon Haque";
  fields.tagline.value = "Student Developer, Author & Creator";
  fields.desc.value = "I build websites, AI tools, creative projects, and digital products. This website was generated using CreatorSite Free without any API key.";
  fields.buttonText.value = "Visit My Main Website";
  fields.buttonLink.value = "https://rezonhaque.work.gd";
  fields.items.value = "Creator Toolkit AI\nTHE VOID Book\nAI Website Builder\nHTML CSS JS Projects";
  fields.contact.value = "Instagram: @rezonhaque123";
};

$("clearBtn").onclick = () => {
  Object.values(fields).forEach(el => {
    if (el.tagName === "SELECT") return;
    el.value = "";
  });
  codeOutput.value = "";
  preview.srcdoc = "";
  localStorage.removeItem("creator_site_free_last");
};

$("generateBtn").onclick = () => {
  const html = buildWebsite();
  codeOutput.value = html;
  preview.srcdoc = html;
  localStorage.setItem("creator_site_free_last", html);
  openTab("preview");
};

$("copyBtn").onclick = async () => {
  if (!codeOutput.value.trim()) return alert("Generate first.");
  await navigator.clipboard.writeText(codeOutput.value);
  $("copyBtn").textContent = "Copied";
  setTimeout(() => $("copyBtn").textContent = "Copy Code", 1000);
};

$("downloadBtn").onclick = () => {
  if (!codeOutput.value.trim()) return alert("Generate first.");
  const blob = new Blob([codeOutput.value], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "index.html";
  a.click();
  URL.revokeObjectURL(url);
};

function openTab(name) {
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
  document.querySelector(`[data-tab="${name}"]`).classList.add("active");
  $(name + "Tab").classList.add("active");
}

function esc(str) {
  return String(str || "").replace(/[&<>"']/g, s => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[s]));
}

function buildWebsite() {
  const type = fields.siteType.value;
  const style = fields.styleType.value;
  const name = esc(fields.name.value || "Your Brand");
  const tagline = esc(fields.tagline.value || "A beautiful website made without API");
  const desc = esc(fields.desc.value || "Describe your work, business, project, or profile here.");
  const btnText = esc(fields.buttonText.value || "Get Started");
  const btnLink = esc(fields.buttonLink.value || "#");
  const contact = esc(fields.contact.value || "Contact link coming soon");
  const items = (fields.items.value || "Fast Website\nMobile Friendly\nEasy to Edit").split("\\n").filter(Boolean).map(esc);

  const palettes = {
    dark: { bg:"#020617", text:"#f8fafc", muted:"#94a3b8", card:"rgba(255,255,255,.08)", primary:"#22d3ee", second:"#a78bfa" },
    light: { bg:"#f8fafc", text:"#0f172a", muted:"#64748b", card:"#ffffff", primary:"#2563eb", second:"#14b8a6" },
    luxury: { bg:"#11100d", text:"#fff7ed", muted:"#d6c7a1", card:"rgba(255,255,255,.07)", primary:"#f5c542", second:"#a16207" },
    gradient: { bg:"#12001f", text:"#ffffff", muted:"#d8b4fe", card:"rgba(255,255,255,.1)", primary:"#ec4899", second:"#8b5cf6" }
  };

  const p = palettes[style];

  const itemCards = items.map((item, i) => `
      <article class="card">
        <div class="num">0${i + 1}</div>
        <h3>${item}</h3>
        <p>Clean, responsive and ready to customize for your personal or business use.</p>
      </article>`).join("");

  const restaurantExtra = type === "restaurant" ? `
    <section class="section">
      <span class="eyebrow">Menu Highlights</span>
      <h2>Popular Items</h2>
      <div class="menu">
        <div><strong>Special Thali</strong><span>₹149</span></div>
        <div><strong>Fresh Tea</strong><span>₹20</span></div>
        <div><strong>Chef Special</strong><span>₹199</span></div>
      </div>
    </section>` : "";

  const linkBioExtra = type === "linkbio" ? `
    <section class="linkbox">
      <a href="${btnLink}">${btnText}</a>
      <a href="#">Instagram</a>
      <a href="#">YouTube</a>
      <a href="#">Portfolio</a>
    </section>` : "";

  const schoolExtra = type === "school" ? `
    <section class="section">
      <span class="eyebrow">Project Overview</span>
      <h2>About This Project</h2>
      <p class="wide">This page is structured like a neat school project with introduction, key points, and conclusion sections.</p>
    </section>` : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${name}</title>
  <style>
    *{box-sizing:border-box}html{scroll-behavior:smooth}
    body{margin:0;font-family:Inter,system-ui,Arial,sans-serif;background:${p.bg};color:${p.text};overflow-x:hidden}
    .glow{position:fixed;width:420px;height:420px;border-radius:999px;filter:blur(90px);opacity:.32;z-index:-1}
    .g1{background:${p.primary};top:-130px;left:-110px}.g2{background:${p.second};bottom:-130px;right:-120px}
    header{max-width:1120px;margin:auto;padding:22px;display:flex;align-items:center;justify-content:space-between}
    .brand{font-weight:950;font-size:22px}.nav{display:flex;gap:14px}.nav a{color:${p.muted};text-decoration:none;font-weight:700}
    .hero{max-width:1120px;margin:auto;padding:70px 22px 50px;display:grid;grid-template-columns:1.2fr .8fr;gap:28px;align-items:center}
    .eyebrow{display:inline-block;color:${p.primary};background:${p.card};border:1px solid rgba(255,255,255,.12);padding:8px 12px;border-radius:999px;font-weight:850;font-size:13px}
    h1{font-size:clamp(42px,7vw,84px);line-height:.95;margin:18px 0;letter-spacing:-.06em}
    h2{font-size:clamp(28px,4vw,48px);margin:12px 0;letter-spacing:-.04em}
    p{color:${p.muted};line-height:1.7;font-size:17px}
    .btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}.btn{display:inline-block;padding:14px 18px;border-radius:16px;text-decoration:none;font-weight:900}
    .primary{background:${p.primary};color:#020617}.secondary{border:1px solid rgba(255,255,255,.14);color:${p.text};background:${p.card}}
    .hero-card{padding:24px;border-radius:30px;background:${p.card};border:1px solid rgba(255,255,255,.12);box-shadow:0 25px 80px rgba(0,0,0,.25)}
    .hero-card .circle{width:140px;height:140px;margin:auto;border-radius:50%;background:linear-gradient(135deg,${p.primary},${p.second});display:grid;place-items:center;color:#020617;font-size:48px;font-weight:950}
    .section{max-width:1120px;margin:auto;padding:45px 22px}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:22px}
    .card{padding:22px;border-radius:24px;background:${p.card};border:1px solid rgba(255,255,255,.12)}.num{color:${p.primary};font-weight:950}.card h3{font-size:22px;margin:12px 0 8px}
    .wide{max-width:820px}.menu{display:grid;gap:12px;margin-top:20px}.menu div{display:flex;justify-content:space-between;padding:16px;border-radius:18px;background:${p.card};border:1px solid rgba(255,255,255,.1)}
    .linkbox{max-width:520px;margin:20px auto 60px;padding:22px;display:grid;gap:12px}.linkbox a{text-align:center;padding:16px;border-radius:18px;background:${p.card};color:${p.text};text-decoration:none;border:1px solid rgba(255,255,255,.12);font-weight:900}
    footer{max-width:1120px;margin:auto;padding:35px 22px;color:${p.muted};border-top:1px solid rgba(255,255,255,.1)}
    @media(max-width:800px){.hero{grid-template-columns:1fr;padding-top:35px}.grid{grid-template-columns:1fr}.nav{display:none}}
  </style>
</head>
<body>
  <div class="glow g1"></div><div class="glow g2"></div>
  <header>
    <div class="brand">${name}</div>
    <nav class="nav"><a href="#about">About</a><a href="#features">Features</a><a href="#contact">Contact</a></nav>
  </header>

  <main>
    <section class="hero">
      <div>
        <span class="eyebrow">${esc(type.toUpperCase())} WEBSITE</span>
        <h1>${tagline}</h1>
        <p>${desc}</p>
        <div class="btns">
          <a class="btn primary" href="${btnLink}">${btnText}</a>
          <a class="btn secondary" href="#features">Explore</a>
        </div>
      </div>
      <div class="hero-card">
        <div class="circle">${name.charAt(0)}</div>
        <h2>${name}</h2>
        <p>${contact}</p>
      </div>
    </section>

    ${linkBioExtra}

    <section class="section" id="about">
      <span class="eyebrow">About</span>
      <h2>Built for clarity, speed and trust.</h2>
      <p class="wide">${desc}</p>
    </section>

    <section class="section" id="features">
      <span class="eyebrow">Highlights</span>
      <h2>What this website includes</h2>
      <div class="grid">${itemCards}</div>
    </section>

    ${restaurantExtra}
    ${schoolExtra}

    <section class="section" id="contact">
      <span class="eyebrow">Contact</span>
      <h2>Let’s connect</h2>
      <p>${contact}</p>
      <div class="btns"><a class="btn primary" href="${btnLink}">${btnText}</a></div>
    </section>
  </main>

  <footer>© ${new Date().getFullYear()} ${name}. Generated with CreatorSite Free.</footer>
</body>
</html>`;
}

const last = localStorage.getItem("creator_site_free_last");
if (last) {
  codeOutput.value = last;
  preview.srcdoc = last;
}
