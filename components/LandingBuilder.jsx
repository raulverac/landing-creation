"use client";

import { useState, useEffect, useRef } from "react";

const BOOTSTRAP_CDN = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";
const BI_CDN = "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css";

// ─── Default state for a new landing ───────────────────────────────────────
const defaultLanding = () => ({
  id: null,
  name: "Mi Nueva Landing",
  createdAt: null,
  // HEADER
  header: {
    logoText: "MiMarca",
    logoUrl: "",
    bgColor: "#1a1a2e",
    textColor: "#ffffff",
    menuItems: [
      { label: "Inicio", href: "#hero" },
      { label: "Servicios", href: "#services" },
      { label: "Nosotros", href: "#about" },
      { label: "Contacto", href: "#footer" },
    ],
  },
  // HERO
  hero: {
    slides: [
      { imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&q=80", alt: "Slide 1" },
      { imageUrl: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1400&q=80", alt: "Slide 2" },
      { imageUrl: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1400&q=80", alt: "Slide 3" },
    ],
    title: "Bienvenido a Nuestra Empresa",
    description: "Ofrecemos soluciones innovadoras para tu negocio. Descubre todo lo que podemos hacer por ti.",
    btnText: "Comenzar Ahora",
    btnHref: "#services",
    btnColor: "#e94560",
    overlayOpacity: 0.5,
  },
  // SERVICES
  services: {
    title: "Nuestros Servicios",
    subtitle: "Todo lo que necesitas para crecer",
    bgColor: "#f8f9fa",
    titleColor: "#1a1a2e",
    cards: [
      { icon: "bi-rocket-takeoff", title: "Estrategia", desc: "Planificamos juntos el camino al éxito de tu negocio." },
      { icon: "bi-palette2", title: "Diseño", desc: "Creamos experiencias visuales que conectan con tu audiencia." },
      { icon: "bi-graph-up-arrow", title: "Crecimiento", desc: "Potenciamos tus métricas con estrategias comprobadas." },
      { icon: "bi-shield-check", title: "Seguridad", desc: "Protegemos tu negocio con las mejores soluciones." },
    ],
    cardBg: "#ffffff",
    cardAccent: "#e94560",
  },
  // ABOUT
  about: {
    title: "Quiénes Somos",
    description: "Somos un equipo apasionado de profesionales dedicados a transformar ideas en realidades digitales. Con más de 10 años de experiencia, hemos ayudado a cientos de empresas a alcanzar sus objetivos.\n\nNuestra misión es proporcionar soluciones creativas e innovadoras que impulsen el crecimiento de nuestros clientes.",
    mediaType: "image",
    mediaUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
    videoUrl: "",
    bgColor: "#ffffff",
    textColor: "#333333",
    imageLeft: true,
  },
  // FOOTER
  footer: {
    bgColor: "#1a1a2e",
    textColor: "#cccccc",
    companyName: "MiMarca S.A.",
    description: "Transformando negocios a través de la innovación digital.",
    email: "contacto@mimarca.com",
    phone: "+56 9 1234 5678",
    address: "Av. Principal 1234, Santiago, Chile",
    socialLinks: { facebook: "#", twitter: "#", instagram: "#", linkedin: "#" },
    copyright: "© 2025 MiMarca. Todos los derechos reservados.",
  },
});

// ─── STORAGE HELPERS ────────────────────────────────────────────────────────
const loadLandings = async () => {
  try {
    const r = await window.storage.get("landings_list");
    return r ? JSON.parse(r.value) : [];
  } catch { return []; }
};
const saveLandings = async (list) => {
  try { await window.storage.set("landings_list", JSON.stringify(list)); } catch {}
};

// ─── COLOR PICKER ────────────────────────────────────────────────────────────
const CP = ({ value, onChange, label }) => (
  <div className="d-flex align-items-center gap-2 mb-2">
    <input type="color" value={value} onChange={e => onChange(e.target.value)}
      className="form-control form-control-color" style={{ width: 40, height: 32, padding: 2 }} />
    <span style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>{label}</span>
  </div>
);

// ─── TEXT INPUT HELPER ───────────────────────────────────────────────────────
const TI = ({ label, value, onChange, textarea, placeholder }) => (
  <div className="mb-3">
    <label className="form-label" style={{ fontSize: 12, fontWeight: 500, color: "var(--color-text-secondary)", textTransform: "uppercase", letterSpacing: ".5px" }}>{label}</label>
    {textarea
      ? <textarea className="form-control" rows={3} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={{ fontSize: 13 }} />
      : <input type="text" className="form-control" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={{ fontSize: 13 }} />
    }
  </div>
);

// ─── SECTION PANEL WRAPPER ────────────────────────────────────────────────────
const Panel = ({ title, icon, children }) => (
  <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 12, marginBottom: 16, overflow: "hidden" }}>
    <div style={{ padding: "12px 16px", background: "var(--color-background-secondary)", borderBottom: "0.5px solid var(--color-border-tertiary)", display: "flex", alignItems: "center", gap: 8 }}>
      <i className={`bi ${icon}`} style={{ fontSize: 16, color: "var(--color-text-secondary)" }} />
      <span style={{ fontWeight: 500, fontSize: 14 }}>{title}</span>
    </div>
    <div style={{ padding: 16 }}>{children}</div>
  </div>
);

// ─── LIVE PREVIEW ────────────────────────────────────────────────────────────
function LivePreview({ data, compact }) {
  const [slide, setSlide] = useState(0);
  const timerRef = useRef();
  const slides = data.hero.slides.filter(s => s.imageUrl);

  useEffect(() => {
    timerRef.current = setInterval(() => setSlide(p => (p + 1) % Math.max(slides.length, 1)), 3500);
    return () => clearInterval(timerRef.current);
  }, [slides.length]);

  const scale = compact ? 0.45 : 1;
  const W = 1100;

  return (
    <div style={{ transform: `scale(${scale})`, transformOrigin: "top left", width: W, pointerEvents: compact ? "none" : "auto" }}>
      {/* HEADER */}
      <header style={{ background: data.header.bgColor, padding: "0 40px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {data.header.logoUrl
            ? <img src={data.header.logoUrl} alt="logo" style={{ height: 36, objectFit: "contain" }} />
            : <span style={{ color: data.header.textColor, fontWeight: 700, fontSize: 22, letterSpacing: -0.5 }}>{data.header.logoText}</span>
          }
        </div>
        <nav style={{ display: "flex", gap: 28 }}>
          {data.header.menuItems.map((m, i) => (
            <a key={i} href={m.href} style={{ color: data.header.textColor, textDecoration: "none", fontSize: 14, opacity: 0.9 }}>{m.label}</a>
          ))}
        </nav>
      </header>

      {/* HERO */}
      <section id="hero" style={{ position: "relative", height: 520, overflow: "hidden" }}>
        {slides.map((s, i) => (
          <div key={i} style={{
            position: "absolute", inset: 0, backgroundImage: `url(${s.imageUrl})`,
            backgroundSize: "cover", backgroundPosition: "center",
            opacity: i === slide ? 1 : 0, transition: "opacity 1s ease"
          }} />
        ))}
        <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${data.hero.overlayOpacity})` }} />
        {/* slide dots */}
        <div style={{ position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 8 }}>
          {slides.map((_, i) => (
            <div key={i} onClick={() => setSlide(i)} style={{ width: 8, height: 8, borderRadius: "50%", background: i === slide ? "#fff" : "rgba(255,255,255,.4)", cursor: "pointer", transition: "background .3s" }} />
          ))}
        </div>
        <div style={{ position: "relative", zIndex: 2, height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 80px" }}>
          <h1 style={{ color: "#fff", fontSize: 48, fontWeight: 700, lineHeight: 1.15, marginBottom: 20 }}>{data.hero.title}</h1>
          <p style={{ color: "rgba(255,255,255,.85)", fontSize: 18, maxWidth: 560, marginBottom: 36 }}>{data.hero.description}</p>
          <a href={data.hero.btnHref} style={{ background: data.hero.btnColor, color: "#fff", padding: "14px 40px", borderRadius: 6, textDecoration: "none", fontWeight: 600, fontSize: 16 }}>{data.hero.btnText}</a>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ background: data.services.bgColor, padding: "80px 60px" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <h2 style={{ color: data.services.titleColor, fontSize: 38, fontWeight: 700, marginBottom: 12 }}>{data.services.title}</h2>
          <p style={{ color: data.services.titleColor, opacity: 0.6, fontSize: 16 }}>{data.services.subtitle}</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
          {data.services.cards.map((c, i) => (
            <div key={i} style={{ background: data.services.cardBg, borderRadius: 12, padding: 28, textAlign: "center", boxShadow: "0 2px 16px rgba(0,0,0,.06)" }}>
              <div style={{ width: 56, height: 56, borderRadius: 12, background: data.services.cardAccent + "18", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px" }}>
                <i className={`bi ${c.icon}`} style={{ fontSize: 26, color: data.services.cardAccent }} />
              </div>
              <h4 style={{ color: data.services.titleColor, fontWeight: 600, fontSize: 17, marginBottom: 8 }}>{c.title}</h4>
              <p style={{ color: data.services.titleColor, opacity: 0.6, fontSize: 13, lineHeight: 1.5, margin: 0 }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ background: data.about.bgColor, padding: "80px 60px" }}>
        <div style={{ display: "flex", gap: 60, alignItems: "center", flexDirection: data.about.imageLeft ? "row" : "row-reverse" }}>
          <div style={{ flex: 1 }}>
            {data.about.mediaType === "video" && data.about.videoUrl
              ? <iframe src={data.about.videoUrl} style={{ width: "100%", height: 300, borderRadius: 12, border: "none" }} allowFullScreen />
              : <img src={data.about.mediaUrl} alt="about" style={{ width: "100%", borderRadius: 12, objectFit: "cover", maxHeight: 340 }} />
            }
          </div>
          <div style={{ flex: 1 }}>
            <h2 style={{ color: data.about.textColor, fontSize: 36, fontWeight: 700, marginBottom: 20 }}>{data.about.title}</h2>
            {data.about.description.split("\n\n").map((p, i) => (
              <p key={i} style={{ color: data.about.textColor, opacity: 0.75, fontSize: 15, lineHeight: 1.75, marginBottom: 14 }}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="footer" style={{ background: data.footer.bgColor, padding: "60px 60px 30px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 48, marginBottom: 40 }}>
          <div>
            <h3 style={{ color: "#ffffff", fontWeight: 700, fontSize: 20, marginBottom: 12 }}>{data.footer.companyName}</h3>
            <p style={{ color: data.footer.textColor, fontSize: 13, lineHeight: 1.7, marginBottom: 20 }}>{data.footer.description}</p>
            <div style={{ display: "flex", gap: 12 }}>
              {["facebook", "twitter", "instagram", "linkedin"].map(s => (
                <a key={s} href={data.footer.socialLinks[s] || "#"} style={{ color: data.footer.textColor, fontSize: 18, opacity: 0.7 }}>
                  <i className={`bi bi-${s}`} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h5 style={{ color: "#ffffff", fontWeight: 600, marginBottom: 16, fontSize: 14, textTransform: "uppercase", letterSpacing: 1 }}>Contacto</h5>
            {[
              { icon: "bi-envelope", val: data.footer.email },
              { icon: "bi-telephone", val: data.footer.phone },
              { icon: "bi-geo-alt", val: data.footer.address },
            ].map((r, i) => (
              <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
                <i className={`bi ${r.icon}`} style={{ color: data.footer.textColor, opacity: .7, marginTop: 2 }} />
                <span style={{ color: data.footer.textColor, fontSize: 13 }}>{r.val}</span>
              </div>
            ))}
          </div>
          <div>
            <h5 style={{ color: "#ffffff", fontWeight: 600, marginBottom: 16, fontSize: 14, textTransform: "uppercase", letterSpacing: 1 }}>Navegación</h5>
            {data.header.menuItems.map((m, i) => (
              <div key={i} style={{ marginBottom: 8 }}>
                <a href={m.href} style={{ color: data.footer.textColor, fontSize: 13, textDecoration: "none", opacity: .8 }}>{m.label}</a>
              </div>
            ))}
          </div>
        </div>
        <div style={{ borderTop: `1px solid rgba(255,255,255,.12)`, paddingTop: 20, textAlign: "center" }}>
          <span style={{ color: data.footer.textColor, fontSize: 12, opacity: .7 }}>{data.footer.copyright}</span>
        </div>
      </footer>
    </div>
  );
}

// ─── EDITOR SIDEBAR ──────────────────────────────────────────────────────────
function EditorSidebar({ data, setData }) {
  const [tab, setTab] = useState("header");

  const upd = (section, key, val) => setData(d => ({ ...d, [section]: { ...d[section], [key]: val } }));
  const updArr = (section, key, idx, field, val) => setData(d => ({
    ...d, [section]: {
      ...d[section],
      [key]: d[section][key].map((item, i) => i === idx ? { ...item, [field]: val } : item)
    }
  }));

  const tabs = [
    { id: "header", icon: "bi-layout-navbar", label: "Header" },
    { id: "hero", icon: "bi-image", label: "Hero" },
    { id: "services", icon: "bi-grid-3x3-gap", label: "Servicios" },
    { id: "about", icon: "bi-person-lines-fill", label: "Nosotros" },
    { id: "footer", icon: "bi-layout-text-sidebar", label: "Footer" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Tab nav */}
      <div style={{ display: "flex", gap: 4, padding: "10px 12px", borderBottom: "0.5px solid var(--color-border-tertiary)", flexWrap: "wrap" }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            style={{ padding: "6px 12px", borderRadius: 6, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 500, display: "flex", alignItems: "center", gap: 5,
              background: tab === t.id ? "#e94560" : "var(--color-background-secondary)",
              color: tab === t.id ? "#fff" : "var(--color-text-secondary)" }}>
            <i className={`bi ${t.icon}`} />
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: 14 }}>
        {/* ── HEADER ── */}
        {tab === "header" && (
          <div>
            <Panel title="Logo y Colores" icon="bi-type-h1">
              <TI label="Texto del Logo" value={data.header.logoText} onChange={v => upd("header", "logoText", v)} />
              <TI label="URL del Logo (imagen)" value={data.header.logoUrl} onChange={v => upd("header", "logoUrl", v)} placeholder="https://..." />
              <CP label="Color de fondo" value={data.header.bgColor} onChange={v => upd("header", "bgColor", v)} />
              <CP label="Color de texto" value={data.header.textColor} onChange={v => upd("header", "textColor", v)} />
            </Panel>
            <Panel title="Menú de Navegación" icon="bi-list">
              {data.header.menuItems.map((m, i) => (
                <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "center" }}>
                  <input className="form-control" style={{ fontSize: 12 }} value={m.label} onChange={e => updArr("header", "menuItems", i, "label", e.target.value)} placeholder="Etiqueta" />
                  <input className="form-control" style={{ fontSize: 12 }} value={m.href} onChange={e => updArr("header", "menuItems", i, "href", e.target.value)} placeholder="#seccion" />
                  <button className="btn btn-outline-danger btn-sm" onClick={() => setData(d => ({ ...d, header: { ...d.header, menuItems: d.header.menuItems.filter((_, j) => j !== i) } }))}>
                    <i className="bi bi-trash" />
                  </button>
                </div>
              ))}
              <button className="btn btn-outline-secondary btn-sm mt-1" onClick={() => setData(d => ({ ...d, header: { ...d.header, menuItems: [...d.header.menuItems, { label: "Nuevo", href: "#" }] } }))}>
                <i className="bi bi-plus-circle me-1" />Agregar ítem
              </button>
            </Panel>
          </div>
        )}

        {/* ── HERO ── */}
        {tab === "hero" && (
          <div>
            <Panel title="Imágenes del Carrusel" icon="bi-images">
              {data.hero.slides.map((s, i) => (
                <div key={i} style={{ marginBottom: 12, padding: 10, background: "var(--color-background-secondary)", borderRadius: 8 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 6, color: "var(--color-text-secondary)" }}>Slide {i + 1}</div>
                  <input className="form-control mb-1" style={{ fontSize: 12 }} value={s.imageUrl} onChange={e => updArr("hero", "slides", i, "imageUrl", e.target.value)} placeholder="URL de imagen..." />
                  {s.imageUrl && <img src={s.imageUrl} alt="" style={{ width: "100%", height: 70, objectFit: "cover", borderRadius: 6, marginTop: 4 }} />}
                </div>
              ))}
            </Panel>
            <Panel title="Texto y Botón" icon="bi-cursor-text">
              <TI label="Título Principal" value={data.hero.title} onChange={v => upd("hero", "title", v)} />
              <TI label="Descripción" value={data.hero.description} onChange={v => upd("hero", "description", v)} textarea />
              <TI label="Texto del Botón" value={data.hero.btnText} onChange={v => upd("hero", "btnText", v)} />
              <TI label="Enlace del Botón" value={data.hero.btnHref} onChange={v => upd("hero", "btnHref", v)} />
              <CP label="Color del Botón" value={data.hero.btnColor} onChange={v => upd("hero", "btnColor", v)} />
              <div className="mb-2">
                <label className="form-label" style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>Opacidad overlay: {Math.round(data.hero.overlayOpacity * 100)}%</label>
                <input type="range" className="form-range" min={0} max={1} step={0.05} value={data.hero.overlayOpacity} onChange={e => upd("hero", "overlayOpacity", +e.target.value)} />
              </div>
            </Panel>
          </div>
        )}

        {/* ── SERVICES ── */}
        {tab === "services" && (
          <div>
            <Panel title="Encabezado" icon="bi-type">
              <TI label="Título Sección" value={data.services.title} onChange={v => upd("services", "title", v)} />
              <TI label="Subtítulo" value={data.services.subtitle} onChange={v => upd("services", "subtitle", v)} />
              <CP label="Color de fondo" value={data.services.bgColor} onChange={v => upd("services", "bgColor", v)} />
              <CP label="Color de texto" value={data.services.titleColor} onChange={v => upd("services", "titleColor", v)} />
              <CP label="Color acento tarjeta" value={data.services.cardAccent} onChange={v => upd("services", "cardAccent", v)} />
              <CP label="Fondo tarjeta" value={data.services.cardBg} onChange={v => upd("services", "cardBg", v)} />
            </Panel>
            <Panel title="Tarjetas de Servicios" icon="bi-card-list">
              {data.services.cards.map((c, i) => (
                <div key={i} style={{ marginBottom: 14, padding: 12, background: "var(--color-background-secondary)", borderRadius: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                    <span style={{ fontSize: 12, fontWeight: 500 }}>Servicio {i + 1}</span>
                    <button className="btn btn-outline-danger btn-sm py-0" onClick={() => setData(d => ({ ...d, services: { ...d.services, cards: d.services.cards.filter((_, j) => j !== i) } }))}>
                      <i className="bi bi-trash" />
                    </button>
                  </div>
                  <input className="form-control mb-1" style={{ fontSize: 12 }} value={c.icon} onChange={e => updArr("services", "cards", i, "icon", e.target.value)} placeholder="bi-rocket-takeoff" />
                  <input className="form-control mb-1" style={{ fontSize: 12 }} value={c.title} onChange={e => updArr("services", "cards", i, "title", e.target.value)} placeholder="Título" />
                  <textarea className="form-control" rows={2} style={{ fontSize: 12 }} value={c.desc} onChange={e => updArr("services", "cards", i, "desc", e.target.value)} placeholder="Descripción..." />
                </div>
              ))}
              <button className="btn btn-outline-secondary btn-sm" onClick={() => setData(d => ({ ...d, services: { ...d.services, cards: [...d.services.cards, { icon: "bi-star", title: "Nuevo Servicio", desc: "Descripción del servicio." }] } }))}>
                <i className="bi bi-plus-circle me-1" />Agregar servicio
              </button>
            </Panel>
          </div>
        )}

        {/* ── ABOUT ── */}
        {tab === "about" && (
          <div>
            <Panel title="Contenido" icon="bi-file-text">
              <TI label="Título" value={data.about.title} onChange={v => upd("about", "title", v)} />
              <TI label="Descripción" value={data.about.description} onChange={v => upd("about", "description", v)} textarea />
              <CP label="Color de fondo" value={data.about.bgColor} onChange={v => upd("about", "bgColor", v)} />
              <CP label="Color de texto" value={data.about.textColor} onChange={v => upd("about", "textColor", v)} />
              <div className="form-check mb-2">
                <input className="form-check-input" type="checkbox" checked={data.about.imageLeft} onChange={e => upd("about", "imageLeft", e.target.checked)} id="imgLeft" />
                <label className="form-check-label" style={{ fontSize: 13 }} htmlFor="imgLeft">Imagen/video a la izquierda</label>
              </div>
            </Panel>
            <Panel title="Imagen o Video" icon="bi-play-circle">
              <div className="mb-3">
                <label className="form-label" style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>TIPO DE MEDIA</label>
                <div className="d-flex gap-2">
                  {["image", "video"].map(t => (
                    <button key={t} onClick={() => upd("about", "mediaType", t)}
                      style={{ padding: "6px 16px", borderRadius: 6, border: "1px solid var(--color-border-tertiary)", cursor: "pointer", fontSize: 12,
                        background: data.about.mediaType === t ? "#e94560" : "transparent",
                        color: data.about.mediaType === t ? "#fff" : "var(--color-text-primary)" }}>
                      {t === "image" ? "Imagen" : "Video"}
                    </button>
                  ))}
                </div>
              </div>
              {data.about.mediaType === "image"
                ? <TI label="URL de imagen" value={data.about.mediaUrl} onChange={v => upd("about", "mediaUrl", v)} placeholder="https://..." />
                : <TI label="URL de video (embed)" value={data.about.videoUrl} onChange={v => upd("about", "videoUrl", v)} placeholder="https://www.youtube.com/embed/..." />
              }
            </Panel>
          </div>
        )}

        {/* ── FOOTER ── */}
        {tab === "footer" && (
          <div>
            <Panel title="Colores y Empresa" icon="bi-building">
              <CP label="Color de fondo" value={data.footer.bgColor} onChange={v => upd("footer", "bgColor", v)} />
              <CP label="Color de texto" value={data.footer.textColor} onChange={v => upd("footer", "textColor", v)} />
              <TI label="Nombre empresa" value={data.footer.companyName} onChange={v => upd("footer", "companyName", v)} />
              <TI label="Descripción corta" value={data.footer.description} onChange={v => upd("footer", "description", v)} textarea />
              <TI label="Copyright" value={data.footer.copyright} onChange={v => upd("footer", "copyright", v)} />
            </Panel>
            <Panel title="Información de Contacto" icon="bi-telephone">
              <TI label="Email" value={data.footer.email} onChange={v => upd("footer", "email", v)} />
              <TI label="Teléfono" value={data.footer.phone} onChange={v => upd("footer", "phone", v)} />
              <TI label="Dirección" value={data.footer.address} onChange={v => upd("footer", "address", v)} />
            </Panel>
            <Panel title="Redes Sociales" icon="bi-share">
              {["facebook", "twitter", "instagram", "linkedin"].map(s => (
                <TI key={s} label={s.charAt(0).toUpperCase() + s.slice(1)} value={data.footer.socialLinks[s] || ""} onChange={v => setData(d => ({ ...d, footer: { ...d.footer, socialLinks: { ...d.footer.socialLinks, [s]: v } } }))} placeholder="https://..." />
              ))}
            </Panel>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("editor"); // "editor" | "list" | "preview"
  const [landings, setLandings] = useState([]);
  const [current, setCurrent] = useState(defaultLanding());
  const [previewData, setPreviewData] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    loadLandings().then(setLandings);
    // Bootstrap CSS injection
    if (!document.getElementById("bs-css")) {
      const l = document.createElement("link"); l.id = "bs-css"; l.rel = "stylesheet"; l.href = BOOTSTRAP_CDN; document.head.appendChild(l);
    }
    if (!document.getElementById("bi-css")) {
      const l = document.createElement("link"); l.id = "bi-css"; l.rel = "stylesheet"; l.href = BI_CDN; document.head.appendChild(l);
    }
  }, []);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const saveLanding = async () => {
    setSaving(true);
    const newList = [...landings];
    const isNew = !current.id;
    const entry = { ...current, id: current.id || Date.now(), createdAt: current.createdAt || new Date().toLocaleDateString("es-CL") };
    if (isNew) { newList.push(entry); }
    else { const idx = newList.findIndex(l => l.id === entry.id); if (idx >= 0) newList[idx] = entry; else newList.push(entry); }
    await saveLandings(newList);
    setLandings(newList);
    setCurrent(entry);
    setSaving(false);
    showToast("Landing guardada exitosamente");
  };

  const deleteLanding = async (id) => {
    const newList = landings.filter(l => l.id !== id);
    await saveLandings(newList);
    setLandings(newList);
    showToast("Landing eliminada", "danger");
  };

  const newLanding = () => { setCurrent(defaultLanding()); setPage("editor"); };

  const generateHTML = (d) => {
    const slides = d.hero.slides.filter(s => s.imageUrl);
    return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>${d.name}</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"/>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"/>
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'Segoe UI',sans-serif}
  .hero-slide{position:absolute;inset:0;background-size:cover;background-position:center;opacity:0;transition:opacity 1s}
  .hero-slide.active{opacity:1}
</style>
</head>
<body>
<header style="background:${d.header.bgColor};padding:0 40px;height:64px;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:100">
  <span style="color:${d.header.textColor};font-weight:700;font-size:22px">${d.header.logoText}</span>
  <nav style="display:flex;gap:24px">
    ${d.header.menuItems.map(m => `<a href="${m.href}" style="color:${d.header.textColor};text-decoration:none;font-size:14px">${m.label}</a>`).join("")}
  </nav>
</header>
<section id="hero" style="position:relative;height:520px;overflow:hidden">
  ${slides.map((s, i) => `<div class="hero-slide${i === 0 ? " active" : ""}" style="background-image:url('${s.imageUrl}')"></div>`).join("")}
  <div style="position:absolute;inset:0;background:rgba(0,0,0,${d.hero.overlayOpacity})"></div>
  <div style="position:relative;z-index:2;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 80px">
    <h1 style="color:#fff;font-size:48px;font-weight:700;margin-bottom:20px">${d.hero.title}</h1>
    <p style="color:rgba(255,255,255,.85);font-size:18px;max-width:560px;margin-bottom:36px">${d.hero.description}</p>
    <a href="${d.hero.btnHref}" style="background:${d.hero.btnColor};color:#fff;padding:14px 40px;border-radius:6px;text-decoration:none;font-weight:600">${d.hero.btnText}</a>
  </div>
</section>
<section id="services" style="background:${d.services.bgColor};padding:80px 60px">
  <div style="text-align:center;margin-bottom:56px">
    <h2 style="color:${d.services.titleColor};font-size:38px;font-weight:700;margin-bottom:12px">${d.services.title}</h2>
    <p style="color:${d.services.titleColor};opacity:.6;font-size:16px">${d.services.subtitle}</p>
  </div>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:24px">
    ${d.services.cards.map(c => `<div style="background:${d.services.cardBg};border-radius:12px;padding:28px;text-align:center;box-shadow:0 2px 16px rgba(0,0,0,.06)">
      <div style="width:56px;height:56px;border-radius:12px;background:${d.services.cardAccent}28;display:flex;align-items:center;justify-content:center;margin:0 auto 18px">
        <i class="bi ${c.icon}" style="font-size:26px;color:${d.services.cardAccent}"></i>
      </div>
      <h4 style="color:${d.services.titleColor};font-weight:600;font-size:17px;margin-bottom:8px">${c.title}</h4>
      <p style="color:${d.services.titleColor};opacity:.6;font-size:13px;line-height:1.5;margin:0">${c.desc}</p>
    </div>`).join("")}
  </div>
</section>
<section id="about" style="background:${d.about.bgColor};padding:80px 60px">
  <div style="display:flex;gap:60px;align-items:center;flex-direction:${d.about.imageLeft ? "row" : "row-reverse"}">
    <div style="flex:1">
      ${d.about.mediaType === "video" && d.about.videoUrl
        ? `<iframe src="${d.about.videoUrl}" style="width:100%;height:300px;border-radius:12px;border:none" allowfullscreen></iframe>`
        : `<img src="${d.about.mediaUrl}" alt="about" style="width:100%;border-radius:12px;object-fit:cover;max-height:340px"/>`}
    </div>
    <div style="flex:1">
      <h2 style="color:${d.about.textColor};font-size:36px;font-weight:700;margin-bottom:20px">${d.about.title}</h2>
      ${d.about.description.split("\n\n").map(p => `<p style="color:${d.about.textColor};opacity:.75;font-size:15px;line-height:1.75;margin-bottom:14px">${p}</p>`).join("")}
    </div>
  </div>
</section>
<footer id="footer" style="background:${d.footer.bgColor};padding:60px 60px 30px">
  <div style="display:grid;grid-template-columns:2fr 1fr 1fr;gap:48px;margin-bottom:40px">
    <div>
      <h3 style="color:#fff;font-weight:700;font-size:20px;margin-bottom:12px">${d.footer.companyName}</h3>
      <p style="color:${d.footer.textColor};font-size:13px;line-height:1.7;margin-bottom:20px">${d.footer.description}</p>
    </div>
    <div>
      <h5 style="color:#fff;font-weight:600;margin-bottom:16px;font-size:14px;text-transform:uppercase;letter-spacing:1px">Contacto</h5>
      <p style="color:${d.footer.textColor};font-size:13px;margin-bottom:8px">${d.footer.email}</p>
      <p style="color:${d.footer.textColor};font-size:13px;margin-bottom:8px">${d.footer.phone}</p>
      <p style="color:${d.footer.textColor};font-size:13px">${d.footer.address}</p>
    </div>
    <div>
      <h5 style="color:#fff;font-weight:600;margin-bottom:16px;font-size:14px;text-transform:uppercase;letter-spacing:1px">Navegación</h5>
      ${d.header.menuItems.map(m => `<div style="margin-bottom:8px"><a href="${m.href}" style="color:${d.footer.textColor};font-size:13px;text-decoration:none;opacity:.8">${m.label}</a></div>`).join("")}
    </div>
  </div>
  <div style="border-top:1px solid rgba(255,255,255,.12);padding-top:20px;text-align:center">
    <span style="color:${d.footer.textColor};font-size:12px;opacity:.7">${d.footer.copyright}</span>
  </div>
</footer>
<script>
  let s=0;const sl=document.querySelectorAll('.hero-slide');
  if(sl.length>1)setInterval(()=>{sl[s].classList.remove('active');s=(s+1)%sl.length;sl[s].classList.add('active');},3500);
</script>
</body></html>`;
  };

  const downloadLanding = (d) => {
    const html = generateHTML(d);
    const blob = new Blob([html], { type: "text/html" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = `${d.name.replace(/\s+/g, "-").toLowerCase()}.html`; a.click();
  };

  const NAV_H = 56;

  return (
    <div style={{ minHeight: "100vh", background: "var(--color-background-tertiary)", fontFamily: "var(--font-sans)" }}>
      {/* ── TOP NAV ── */}
      <div style={{ height: NAV_H, background: "var(--color-background-primary)", borderBottom: "0.5px solid var(--color-border-tertiary)", display: "flex", alignItems: "center", padding: "0 20px", gap: 16, position: "sticky", top: 0, zIndex: 200 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginRight: 16 }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: "#e94560", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <i className="bi bi-layers" style={{ color: "#fff", fontSize: 14 }} />
          </div>
          <span style={{ fontWeight: 700, fontSize: 15 }}>LandingBuilder</span>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {[
            { id: "editor", icon: "bi-pencil-square", label: "Editor" },
            { id: "list", icon: "bi-collection", label: "Landings Creadas" },
          ].map(p => (
            <button key={p.id} onClick={() => setPage(p.id)}
              style={{ padding: "6px 14px", borderRadius: 6, border: "none", cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", gap: 5,
                background: page === p.id ? "#e94560" : "transparent",
                color: page === p.id ? "#fff" : "var(--color-text-secondary)", fontWeight: page === p.id ? 500 : 400 }}>
              <i className={`bi ${p.icon}`} />{p.label}
            </button>
          ))}
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
          {page === "editor" && (
            <>
              <button onClick={newLanding} style={{ padding: "7px 14px", borderRadius: 6, border: "0.5px solid var(--color-border-tertiary)", background: "transparent", cursor: "pointer", fontSize: 13, color: "var(--color-text-secondary)", display: "flex", alignItems: "center", gap: 5 }}>
                <i className="bi bi-file-earmark-plus" />Nueva
              </button>
              <button onClick={() => { setPreviewData(current); setPage("preview"); }} style={{ padding: "7px 14px", borderRadius: 6, border: "0.5px solid var(--color-border-tertiary)", background: "transparent", cursor: "pointer", fontSize: 13, color: "var(--color-text-primary)", display: "flex", alignItems: "center", gap: 5 }}>
                <i className="bi bi-eye" />Vista Previa
              </button>
              <button onClick={saveLanding} disabled={saving} style={{ padding: "7px 18px", borderRadius: 6, border: "none", background: "#e94560", color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 500, display: "flex", alignItems: "center", gap: 5 }}>
                <i className="bi bi-cloud-check" />{saving ? "Guardando..." : "Guardar"}
              </button>
            </>
          )}
          {page === "preview" && (
            <button onClick={() => setPage("editor")} style={{ padding: "7px 14px", borderRadius: 6, border: "0.5px solid var(--color-border-tertiary)", background: "transparent", cursor: "pointer", fontSize: 13, color: "var(--color-text-secondary)", display: "flex", alignItems: "center", gap: 5 }}>
              <i className="bi bi-arrow-left" />Volver
            </button>
          )}
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div style={{ position: "fixed", top: 70, right: 20, zIndex: 9999, padding: "10px 20px", borderRadius: 8, background: toast.type === "danger" ? "#ef4444" : "#22c55e", color: "#fff", fontSize: 13, fontWeight: 500, boxShadow: "0 4px 20px rgba(0,0,0,.15)" }}>
          <i className={`bi ${toast.type === "danger" ? "bi-x-circle" : "bi-check-circle"} me-2`} />{toast.msg}
        </div>
      )}

      {/* ── EDITOR PAGE ── */}
      {page === "editor" && (
        <div style={{ display: "flex", height: `calc(100vh - ${NAV_H}px)` }}>
          {/* Sidebar */}
          <div style={{ width: 320, flexShrink: 0, background: "var(--color-background-primary)", borderRight: "0.5px solid var(--color-border-tertiary)", overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "12px 14px", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
              <label style={{ fontSize: 11, color: "var(--color-text-secondary)", textTransform: "uppercase", letterSpacing: .5, display: "block", marginBottom: 4 }}>Nombre de la Landing</label>
              <input className="form-control" style={{ fontSize: 13 }} value={current.name} onChange={e => setCurrent(d => ({ ...d, name: e.target.value }))} />
            </div>
            <div style={{ flex: 1, overflow: "hidden" }}>
              <EditorSidebar data={current} setData={setCurrent} />
            </div>
          </div>

          {/* Live Preview Panel */}
          <div style={{ flex: 1, overflow: "auto", background: "#e5e7eb", padding: 24 }}>
            <div style={{ fontSize: 11, color: "#888", textAlign: "center", marginBottom: 10, letterSpacing: 1, textTransform: "uppercase" }}>Vista Previa en Tiempo Real (45%)</div>
            <div style={{ background: "#fff", borderRadius: 12, overflow: "hidden", boxShadow: "0 4px 32px rgba(0,0,0,.12)", width: Math.round(1100 * 0.45), margin: "0 auto" }}>
              <div style={{ height: Math.round(600 * 0.45), overflow: "hidden", position: "relative" }}>
                <LivePreview data={current} compact={true} />
              </div>
            </div>
            <p style={{ textAlign: "center", fontSize: 12, color: "#888", marginTop: 12 }}>
              <i className="bi bi-info-circle me-1" />Usa "Vista Previa" en la barra superior para ver tamaño completo
            </p>
          </div>
        </div>
      )}

      {/* ── PREVIEW PAGE ── */}
      {page === "preview" && previewData && (
        <div style={{ overflow: "auto" }}>
          <div style={{ background: "#1a1a2e", padding: "8px 20px", display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ color: "#aaa", fontSize: 12 }}>Previsualización: <strong style={{ color: "#fff" }}>{previewData.name}</strong></span>
            <button onClick={() => downloadLanding(previewData)} style={{ marginLeft: "auto", padding: "6px 14px", borderRadius: 6, border: "none", background: "#e94560", color: "#fff", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}>
              <i className="bi bi-download" />Descargar HTML
            </button>
          </div>
          <LivePreview data={previewData} compact={false} />
        </div>
      )}

      {/* ── LIST PAGE ── */}
      {page === "list" && (
        <div style={{ padding: 32, maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
            <div>
              <h2 style={{ fontSize: 24, fontWeight: 700, margin: 0 }}>Landings Creadas</h2>
              <p style={{ color: "var(--color-text-secondary)", fontSize: 14, marginTop: 4 }}>{landings.length} landing{landings.length !== 1 ? "s" : ""} guardada{landings.length !== 1 ? "s" : ""}</p>
            </div>
            <button onClick={newLanding} style={{ padding: "9px 20px", borderRadius: 8, border: "none", background: "#e94560", color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}>
              <i className="bi bi-plus-lg" />Nueva Landing
            </button>
          </div>

          {landings.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 40px", background: "var(--color-background-primary)", borderRadius: 16, border: "0.5px solid var(--color-border-tertiary)" }}>
              <i className="bi bi-collection" style={{ fontSize: 48, color: "var(--color-text-secondary)", opacity: .4, display: "block", marginBottom: 16 }} />
              <p style={{ fontSize: 15, color: "var(--color-text-secondary)", margin: 0 }}>No hay landings creadas aún.</p>
              <button onClick={newLanding} style={{ marginTop: 20, padding: "9px 24px", borderRadius: 8, border: "none", background: "#e94560", color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 500 }}>
                Crear primera landing
              </button>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
              {landings.map(l => (
                <div key={l.id} style={{ background: "var(--color-background-primary)", borderRadius: 14, border: "0.5px solid var(--color-border-tertiary)", overflow: "hidden" }}>
                  {/* Thumbnail */}
                  <div style={{ height: 160, background: l.header.bgColor, position: "relative", overflow: "hidden", cursor: "pointer" }}
                    onClick={() => { setPreviewData(l); setPage("preview"); }}>
                    {l.hero.slides[0]?.imageUrl && (
                      <img src={l.hero.slides[0].imageUrl} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.6 }} />
                    )}
                    <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,0.45)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 16 }}>
                      <span style={{ color: "#fff", fontWeight: 700, fontSize: 18, textAlign: "center", textShadow: "0 2px 8px rgba(0,0,0,.4)" }}>{l.name}</span>
                      <span style={{ color: "rgba(255,255,255,.7)", fontSize: 12, marginTop: 6 }}>{l.hero.title?.slice(0, 40)}{l.hero.title?.length > 40 ? "..." : ""}</span>
                    </div>
                    <div style={{ position: "absolute", top: 10, right: 10, background: "rgba(0,0,0,.5)", borderRadius: 6, padding: "3px 8px" }}>
                      <span style={{ color: "#fff", fontSize: 11 }}>{l.createdAt}</span>
                    </div>
                    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: 0, transition: "opacity .2s", background: "rgba(0,0,0,.2)" }}
                      onMouseEnter={e => e.currentTarget.style.opacity = 1} onMouseLeave={e => e.currentTarget.style.opacity = 0}>
                      <div style={{ background: "rgba(255,255,255,.9)", borderRadius: 8, padding: "8px 16px", fontWeight: 500, fontSize: 13 }}>
                        <i className="bi bi-eye me-2" />Ver completo
                      </div>
                    </div>
                  </div>

                  {/* Stats row */}
                  <div style={{ padding: "10px 14px", borderBottom: "0.5px solid var(--color-border-tertiary)", display: "flex", gap: 16 }}>
                    {[
                      { icon: "bi-grid", val: l.services.cards.length, label: "servicios" },
                      { icon: "bi-images", val: l.hero.slides.filter(s => s.imageUrl).length, label: "slides" },
                      { icon: "bi-list", val: l.header.menuItems.length, label: "menú" },
                    ].map((s, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                        <i className={`bi ${s.icon}`} style={{ fontSize: 13, color: "var(--color-text-secondary)" }} />
                        <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}><strong style={{ color: "var(--color-text-primary)" }}>{s.val}</strong> {s.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div style={{ padding: "10px 14px", display: "flex", gap: 6 }}>
                    <button onClick={() => { setPreviewData(l); setPage("preview"); }}
                      style={{ flex: 1, padding: "7px 0", borderRadius: 6, border: "0.5px solid var(--color-border-tertiary)", background: "transparent", cursor: "pointer", fontSize: 12, color: "var(--color-text-primary)", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
                      <i className="bi bi-eye" />Vista
                    </button>
                    <button onClick={() => { setCurrent(l); setPage("editor"); }}
                      style={{ flex: 1, padding: "7px 0", borderRadius: 6, border: "0.5px solid #3b82f6", background: "transparent", cursor: "pointer", fontSize: 12, color: "#3b82f6", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
                      <i className="bi bi-pencil" />Editar
                    </button>
                    <button onClick={() => downloadLanding(l)}
                      style={{ flex: 1, padding: "7px 0", borderRadius: 6, border: "0.5px solid #22c55e", background: "transparent", cursor: "pointer", fontSize: 12, color: "#22c55e", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
                      <i className="bi bi-download" />HTML
                    </button>
                    <button onClick={() => { if (confirm("¿Eliminar esta landing?")) deleteLanding(l.id); }}
                      style={{ padding: "7px 10px", borderRadius: 6, border: "0.5px solid #ef4444", background: "transparent", cursor: "pointer", fontSize: 12, color: "#ef4444" }}>
                      <i className="bi bi-trash" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
