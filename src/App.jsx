import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Home, ShoppingBag, Wrench, User, Eye, Plus, MessageCircle, ChevronLeft, ChevronRight, Info, Star, Globe, Gavel, Headset, CircleHelp, LogOut, Search, Heart, ScanFace, ShoppingCart, Trash2, Menu, X, Settings, ArrowLeft, ShieldCheck, SlidersHorizontal, Rows3, LayoutGrid } from "lucide-react";

// Set your number (country code + number, digits only)
const WHATSAPP = "18497107705";
const DEV_EMAIL = "";
// Paste your profile links here
const SOCIAL = { Instagram: "https://www.instagram.com/oscar.verdemas/", Facebook: "", TikTok: "https://www.tiktok.com/@oscar.verdemas", YouTube: "", X: "" };
const STORE_URL = ""; // link where users rate the app

const TEXT = {
  en: {
    home: "Home", shop: "Shop", services: "Services", profile: "Profile",
    hi: "Hi", title: "Your Prescriptions", sub: "Manage your eye prescriptions",
    emptyT: "No Prescriptions Yet", emptyS: "Add your first prescription to get started",
    add: "Add Prescription", soon: "This screen is built in a later step.",
    heroT: "Complete glasses, fair prices", heroS: "Starting at RD$5,000 with prescription lenses and anti-scratch.", glasses: "Eyeglasses", sun: "Sunglasses", sample: "Sample frames for preview.", ask: "Ask for price", order: "Order by WhatsApp", want: "Hi, I am interested in the frame",
    rx: "My Prescriptions", h1: "See your island clearly", h2: "Your prescription, always with you", shopNow: "Shop eyeglasses", shopSun: "Shop sunglasses", shopSmart: "Shop smartglasses", saveRx: "Save my prescription", perks: ["Prescription lenses included", "Anti-scratch", "Blue light filter add-on", "Free shipping in the DR"], featured: "Meet the frames", arsT: "Have ARS insurance?", arsS: "Write to us and ask whether your plan can help with your glasses.",
    exams: "Eye exams", insurance: "Insurance", signin: "Sign in", saved: "Favorites", favTitle: "Your favorites", favSub: "Buy one prescription pair and get 20% off additional prescription pairs", bag: "Your cart", search: "Search frames", addBag: "Select lenses and buy", remove: "Remove from bag", noFrames: "No frames here yet.", fresh: "New",
    care: "Eye care", helpT: "Need a hand?", helpS: "We’re here to help. Read common questions or chat with us.", chat: "Chat", fProducts: "Products", fRx: "Get a prescription", fSave: "Ways to save", fAbout: "About us", fShip: "Free Shipping",
    coverAlt: "Model wearing round black sunglasses",
    from: "From RD$5,000", tryOn: "Try on", soonTry: "Coming soon",
    sunS: "Sunglasses in a range of shapes and colors.", shape: "Shape", color: "Color", round: "Round", square: "Square", oval: "Oval", hideF: "Hide filters", showF: "Show filters", frames: "frames", sortBy: "Sort by", featuredSort: "Featured", reset: "Reset",
    haveRx: "Have a prescription?", haveRxS: "Add it now so we can confirm your lenses faster.", useSaved: "Saved prescription", enterT: "Enter your prescription values", enterS: "Type in each value. It is saved on this device.", photoT: "Upload a photo", photoS: "From your library or camera.", noneT: "No prescription", noneS: "Non-prescription lenses.", skip: "Skip for now, I will add it later", c_photo: "Prescription photo to be sent", c_none: "Non-prescription", c_later: "Prescription to be added later", lensL: "Lenses", included: "Included", review: "Review your order", preview: "Your WhatsApp message:", purchase: "Purchase on WhatsApp", payNote: "Any amount marked to confirm is agreed with you before you transfer.", later: "Save to bag for later", back: "Back", close: "Close", expired: "This prescription has expired", expShort: "Expires",
    subtotal: "Subtotal", tbc: "to confirm", incl: "Included", suggested: "Suggested for you", noAdd: "Your saved prescription has no ADD value. We will confirm it with you.", widthT: "Width guide", widthS: "Frame width is measured across the whole front. Compare it with glasses that fit you well.", widthAsk: "Ask us for this frame’s width.",
    smart: "Smartglasses", smartS: "Eyewear with built-in technology.", byNumber: "Number",
    shipT: "Shipping option", domestic: "Domestic (Dominican Republic)", intl: "International", country: "Country", zip: "Postal code", total: "Total", atCheckout: "Free to RD$1,500, chosen at checkout",
    addCart: "Add to cart", cartEmpty: "Your cart is empty", cartHi: "Hi, I would like to order:", qty: "Quantity", editSel: "Edit selections", details: "Details", handy: "Have a prescription handy?", items: "Items total", shipping: "Delivery",
    next: "Next step", payT: "Checkout", delivery: "Delivery details", fullName: "Full name", phone: "Phone", address: "Address", city: "City", transfer: "Bank transfer", transferS: "Choose your bank. Account details appear once your order is saved.", place: "Place order", fill: "Fill in every field and choose a shipping option and a bank.", notOpen: "Online ordering is not open yet. No order was sent, so please do not transfer any money.",
    od: "Right Eye (OD)", os: "Left Eye (OS)", enter: "Enter the prescription values", extra: "Additional Information", extraS: "Pupillary distance and other details",
    sph: "SPH (Sphere) *", cyl: "CYL (Cylinder)", axis: "AXIS", prism: "PRISM", none: "None", pd: "Pupillary Distance (PD) *", by: "Signed By", exp: "Expiry Date (Optional)", obs: "Notes",
    save: "Save", edit: "Edit", del: "Delete", confirm: "Tap again to delete", bad: "Check the highlighted fields. Axis (0 to 180) is required with a cylinder.", noSave: "Could not save on this device.",
    guest: "Guest", settings: "Settings", rate: "Rate the app", language: "Language", legal: "Legal Information", contact: "Contact the developer", faq: "FAQ",
    out: "Sign Out", delAcc: "Delete Account", delWarn: "Tap again to erase all prescriptions on this device", notSet: "This link is not set up yet.", noAuth: "Sign-in is not set up yet.", pending: "Content coming soon.",
  },
  es: {
    home: "Inicio", shop: "Tienda", services: "Servicios", profile: "Perfil",
    hi: "Hola", title: "Tus Recetas", sub: "Administra tus recetas de lentes",
    emptyT: "Aún no tienes recetas", emptyS: "Agrega tu primera receta para comenzar",
    add: "Agregar receta", soon: "Esta pantalla se construye en un paso posterior.",
    heroT: "Lentes completos, precios justos", heroS: "Desde RD$5,000 con lentes graduados y antirrayas.", glasses: "Lentes", sun: "Lentes de sol", sample: "Monturas de muestra.", ask: "Consultar precio", order: "Pedir por WhatsApp", want: "Hola, me interesa la montura",
    rx: "Mis recetas", h1: "Mira tu isla con claridad", h2: "Tu receta, siempre contigo", shopNow: "Ver lentes", shopSun: "Ver lentes de sol", shopSmart: "Ver lentes inteligentes", saveRx: "Guardar mi receta", perks: ["Lentes graduados incluidos", "Antirrayas", "Filtro de luz azul opcional", "Envío gratis en RD"], featured: "Conoce las monturas", arsT: "¿Tienes seguro ARS?", arsS: "Escríbenos y pregunta si tu plan puede ayudarte con tus lentes.",
    exams: "Exámenes de la vista", insurance: "Seguro", signin: "Iniciar sesión", saved: "Favoritos", favTitle: "Tus favoritos", favSub: "Compra un par con receta y obtén 20% de descuento en pares con receta adicionales", bag: "Tu carrito", search: "Buscar monturas", addBag: "Elegir lentes y comprar", remove: "Quitar de la bolsa", noFrames: "Aún no hay monturas aquí.", fresh: "Nuevo",
    care: "Cuidado visual", helpT: "¿Necesitas ayuda?", helpS: "Estamos para ayudarte. Lee las preguntas frecuentes o chatea con nosotros.", chat: "Chat", fProducts: "Productos", fRx: "Tu receta", fSave: "Formas de ahorrar", fAbout: "Nosotros", fShip: "Envío gratis",
    coverAlt: "Modelo con lentes de sol redondos negros",
    from: "Desde RD$5,000", tryOn: "Probar", soonTry: "Próximamente",
    sunS: "Lentes de sol en varias formas y colores.", shape: "Forma", color: "Color", round: "Redonda", square: "Cuadrada", oval: "Ovalada", hideF: "Ocultar filtros", showF: "Mostrar filtros", frames: "monturas", sortBy: "Ordenar por", featuredSort: "Destacados", reset: "Restablecer",
    haveRx: "¿Tienes una receta?", haveRxS: "Agrégala ahora para confirmar tus lentes más rápido.", useSaved: "Receta guardada", enterT: "Ingresa los valores de tu receta", enterS: "Escribe cada valor. Se guarda en este dispositivo.", photoT: "Subir una foto", photoS: "Desde tu galería o cámara.", noneT: "Sin receta", noneS: "Lentes sin graduación.", skip: "Omitir por ahora, la agrego después", c_photo: "Enviaré la foto de mi receta", c_none: "Sin graduación", c_later: "Agregaré la receta después", lensL: "Lentes", included: "Incluye", review: "Revisa tu pedido", preview: "Tu mensaje de WhatsApp:", purchase: "Comprar por WhatsApp", payNote: "Todo monto por confirmar se acuerda contigo antes de transferir.", later: "Guardar en la bolsa", back: "Atrás", close: "Cerrar", expired: "Esta receta está vencida", expShort: "Vence",
    subtotal: "Subtotal", tbc: "por confirmar", incl: "Incluido", suggested: "Sugerido para ti", noAdd: "Tu receta guardada no tiene valor ADD. Lo confirmamos contigo.", widthT: "Guía de ancho", widthS: "El ancho se mide de lado a lado del frente. Compáralo con unos lentes que te queden bien.", widthAsk: "Pregúntanos el ancho de esta montura.",
    smart: "Lentes inteligentes", smartS: "Lentes con tecnología integrada.", byNumber: "Número",
    shipT: "Opción de envío", domestic: "Nacional (República Dominicana)", intl: "Internacional", country: "País", zip: "Código postal", total: "Total", atCheckout: "Gratis hasta RD$1,500, se elige al pagar",
    addCart: "Agregar al carrito", cartEmpty: "Tu carrito está vacío", cartHi: "Hola, quiero ordenar:", qty: "Cantidad", editSel: "Editar selección", details: "Detalles", handy: "¿Tienes tu receta a mano?", items: "Total de artículos", shipping: "Envío",
    next: "Siguiente paso", payT: "Finalizar compra", delivery: "Datos de entrega", fullName: "Nombre completo", phone: "Teléfono", address: "Dirección", city: "Ciudad", transfer: "Transferencia bancaria", transferS: "Elige tu banco. Los datos de la cuenta aparecen cuando se guarde tu pedido.", place: "Realizar pedido", fill: "Completa todos los campos y elige el envío y el banco.", notOpen: "Los pedidos en línea aún no están abiertos. No se envió ningún pedido, así que no transfieras dinero.",
    od: "Ojo Derecho (OD)", os: "Ojo Izquierdo (OS)", enter: "Ingrese los valores de prescripción", extra: "Información Adicional", extraS: "Distancia pupilar y otros detalles",
    sph: "ESF (Esfera) *", cyl: "CIL (Cilindro)", axis: "EJE", prism: "PRISMA", none: "Ninguno", pd: "Distancia Pupilar (DP) *", by: "Firmada Por", exp: "Fecha de Vencimiento (Opcional)", obs: "Observaciones",
    save: "Guardar", edit: "Editar", del: "Eliminar", confirm: "Toca de nuevo para eliminar", bad: "Revisa los campos marcados. El eje (0 a 180) es obligatorio si hay cilindro.", noSave: "No se pudo guardar en este dispositivo.",
    guest: "Invitado", settings: "Configuración", rate: "Calificar la aplicación", language: "Idioma", legal: "Información Legal", contact: "Contactar al desarrollador", faq: "Preguntas frecuentes",
    out: "Cerrar sesión", delAcc: "Eliminar cuenta", delWarn: "Toca de nuevo para borrar todas las recetas de este dispositivo", notSet: "Este enlace aún no está configurado.", noAuth: "El inicio de sesión aún no está configurado.", pending: "Contenido próximamente.",
  },
};

const TABS = [["home", Home], ["shop", ShoppingBag], ["services", Wrench], ["profile", User], ["bag", ShoppingCart]];

const readRoute = () => window.location.hash.slice(1) || "home";

// Storage lives here so it can be swapped for a database later
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };

const MARK = "M266.5 649.4C258.7 648.2 255.2 647.5 238.0 643.0C228.1 640.5 213.2 633.6 200.5 625.7C189.6 619.0 173.6 603.7 166.7 593.3C160.3 583.6 149.8 561.7 146.1 550.0C141.9 536.9 136.1 507.2 134.5 490.5C133.4 478.4 130.9 462.7 129.3 457.0C127.5 450.6 124.5 447.5 115.5 442.4C112.0 440.5 108.6 438.3 107.9 437.4C106.4 435.6 107.4 388.0 109.1 383.2C109.6 381.6 111.2 379.8 112.5 379.2C114.8 378.1 129.4 375.1 142.5 373.0C146.3 372.4 151.1 371.5 153.0 371.0C156.3 370.2 158.8 369.8 176.5 367.0C256.6 354.4 300.5 352.3 349.3 358.6C366.0 360.8 389.3 366.1 398.3 369.8C399.9 370.5 401.4 371.0 401.7 371.0C402.0 371.0 403.6 371.7 405.3 372.5C407.1 373.3 412.1 375.4 416.6 377.3C421.1 379.2 428.5 383.0 433.1 385.7C450.7 396.3 462.7 401.2 475.6 403.0C493.6 405.5 523.1 405.3 544.7 402.5C551.3 401.6 566.1 394.9 580.1 386.5C593.9 378.1 615.9 370.8 640.5 366.5C646.0 365.6 652.8 364.2 655.5 363.5C663.0 361.5 671.2 360.2 684.5 359.0C691.1 358.4 701.0 357.5 706.5 357.0C717.5 355.9 746.6 355.3 747.5 356.1C747.7 356.4 747.3 360.1 746.5 364.4C745.7 368.7 745.0 376.1 745.0 380.8L745.0 389.5L737.7 389.5C728.2 389.6 714.8 390.6 691.0 393.1C650.0 397.3 627.2 403.4 608.4 415.2C587.4 428.3 576.6 449.0 578.5 472.5C579.9 490.1 583.5 510.6 588.0 526.9C596.4 556.9 618.5 587.6 641.8 601.4C664.9 615.1 694.2 620.8 732.5 618.9C749.1 618.1 756.4 617.0 768.9 613.4C791.0 607.0 810.2 594.2 820.3 579.3C826.6 569.8 834.3 553.6 837.9 542.1C840.8 532.8 846.6 506.1 847.2 499.0L847.5 495.5L852.0 496.0C854.5 496.3 862.0 496.5 868.8 496.5C883.0 496.5 881.9 495.0 879.5 511.1C874.5 544.4 863.6 575.0 850.1 593.5C834.5 614.9 808.9 634.1 787.5 640.5C784.2 641.5 781.0 642.7 780.5 643.1C779.2 644.0 768.3 646.5 761.0 647.6C758.0 648.0 754.6 648.5 753.5 648.7C752.4 648.8 741.4 649.3 729.0 649.6C693.6 650.6 669.7 647.3 645.8 638.0C617.9 627.2 592.2 606.0 574.3 579.2C569.7 572.2 560.1 551.9 556.0 540.5C552.1 529.4 546.1 504.6 543.0 487.0C541.3 477.3 537.8 465.3 535.5 461.5C531.7 455.0 524.5 452.0 512.7 451.9C498.5 451.8 486.3 455.4 481.6 461.1C477.5 465.9 476.1 470.1 472.9 487.5C464.9 529.9 461.1 542.9 450.0 565.5C434.2 597.5 411.6 619.8 379.0 635.5C375.4 637.3 370.0 639.5 367.0 640.5C364.0 641.5 359.9 642.8 358.0 643.5C353.9 645.0 337.5 648.0 333.6 648.0C332.1 648.0 330.0 648.4 329.0 649.0C326.2 650.5 276.1 650.8 266.5 649.4ZM328.0 619.0C336.0 617.8 350.9 614.2 352.5 613.0C353.1 612.6 355.3 611.7 357.5 611.0C372.1 606.3 387.0 595.3 402.7 577.5C421.4 556.2 433.9 518.2 435.7 477.1C436.3 461.9 435.6 454.7 432.4 445.0C430.4 439.0 427.4 434.6 420.8 427.9C406.0 413.1 388.2 404.2 359.5 397.5C347.1 394.7 344.4 394.3 324.5 393.0C296.3 391.2 290.9 391.1 272.1 392.1C238.1 393.8 218.0 398.0 201.5 406.8C183.8 416.2 174.9 429.2 170.9 451.4C167.2 472.4 175.8 531.9 185.9 555.0C186.7 556.9 187.4 558.7 187.5 559.0C187.8 560.4 191.9 567.4 196.6 574.5C206.4 589.3 220.0 601.7 233.2 607.9C241.3 611.7 267.1 619.8 273.0 620.4C280.9 621.1 320.2 620.1 328.0 619.0ZM856.9 487.1C850.2 484.9 843.8 479.3 840.2 472.5L837.5 467.5L837.2 435.8L836.9 404.1L804.7 403.8C773.7 403.5 772.3 403.4 768.4 401.3C757.6 395.5 752.6 387.7 752.6 376.5C752.6 368.3 754.9 362.3 760.1 357.2C768.4 349.0 774.0 348.0 809.0 348.0L837.0 348.0L837.0 318.7C837.0 284.7 837.5 281.7 844.3 274.3C852.1 265.8 862.9 262.5 872.6 265.6C880.4 268.0 885.7 272.3 889.6 279.5L893.0 285.5L893.0 316.7L893.0 347.8L924.2 348.2C959.7 348.7 961.8 349.0 969.3 356.3C975.7 362.6 977.5 367.0 977.5 376.5C977.5 383.4 977.1 385.1 974.8 389.0C971.5 394.6 967.8 398.2 962.0 401.2C957.6 403.4 956.8 403.5 925.2 403.8L893.0 404.1L893.0 435.0C893.0 465.3 892.9 466.1 890.7 471.2C888.2 476.7 882.5 482.6 876.8 485.6C873.1 487.5 861.0 488.4 856.9 487.1Z";

function Logo({ size = 44, color = "var(--green)" }) {
  return (
    <svg width={size} height={(size * 387) / 871} viewBox="107 264 871 387" role="img" aria-label="VERDE+">
      <path d={MARK} fill={color} fillRule="evenodd" />
    </svg>
  );
}

const BLANK = { odSph: "0.0", odCyl: "", odAxis: "", odPrism: "", osSph: "0.0", osCyl: "", osAxis: "", osPrism: "", pd: "62.0", by: "", exp: "", obs: "" };
const num = (v) => (String(v).trim() === "" ? NaN : Number(String(v).replace(",", ".")));

function validate(f) {
  const bad = [];
  for (const e of ["od", "os"]) {
    if (!Number.isFinite(num(f[e + "Sph"]))) bad.push(e + "Sph");
    for (const k of ["Cyl", "Prism", "Add"]) if (f[e + k] && !Number.isFinite(num(f[e + k]))) bad.push(e + k);
    const axis = num(f[e + "Axis"]);
    if ((num(f[e + "Cyl"]) || f[e + "Axis"]) && !(axis >= 0 && axis <= 180)) bad.push(e + "Axis");
  }
  if (!(num(f.pd) > 0)) bad.push("pd");
  return bad;
}

function RxForm({ t, initial, onSave }) {
  const [f, setF] = useState(initial || BLANK);
  const [bad, setBad] = useState([]);
  const field = (k, label, props) => (
    <label>
      {label}
      <input value={f[k]} aria-invalid={bad.includes(k)} onChange={(e) => setF({ ...f, [k]: e.target.value })} {...props} />
    </label>
  );
  const head = (cls, Icon, title, sub) => (
    <div className={"sec " + cls}><Icon size={24} /><div><h2>{title}</h2><p className="muted">{sub}</p></div></div>
  );
  return (
    <div>
      <div className="bar"><a href="#rx" aria-label="Back"><ChevronLeft /></a><h1>{t.add}</h1></div>
      {["od", "os"].map((e) => (
        <section key={e}>
          {head(e, Eye, t[e], t.enter)}
          <div className="card grid">
            {field(e + "Sph", t.sph)}
            {field(e + "Cyl", t.cyl, { placeholder: t.none })}
            {field(e + "Axis", t.axis + " (°)", { placeholder: t.none, inputMode: "numeric" })}
            {field(e + "Prism", t.prism, { placeholder: t.none, inputMode: "decimal" })}
            {field(e + "Add", "ADD", { placeholder: t.none, inputMode: "decimal" })}
          </div>
        </section>
      ))}
      <section>
        {head("info", Info, t.extra, t.extraS)}
        <div className="card">
          {field("pd", t.pd + " (mm)", { inputMode: "decimal" })}
          {field("by", t.by)}
          {field("exp", t.exp, { type: "date" })}
          <label>{t.obs}<textarea rows="3" value={f.obs} onChange={(e) => setF({ ...f, obs: e.target.value })} /></label>
        </div>
      </section>
      {bad.length > 0 && <p className="err" role="alert">{t.bad}</p>}
      <button type="button" className="primary wide" onClick={() => { const b = validate(f); setBad(b); if (!b.length) onSave(f); }}>{initial ? t.save : t.add}</button>
    </div>
  );
}


// Account page with tabs. There is no sign-in yet, so details stay on this device.
function Account({ t, first, list, onDelete, onLang, onErase }) {
  const { saved } = useContext(Picks);
  const [tab, setTab] = useState(first);
  const [armed, setArmed] = useState(null);
  const [addr, setAddr] = useState(() => ({ name: "", phone: "", address: "", city: "", ...load("vp-address", {}) }));
  const [msg, setMsg] = useState("");
  const i = t === TEXT.es ? 1 : 0;
  const L = (en, es) => (i ? es : en);
  const wa = WHATSAPP && `https://wa.me/${WHATSAPP}`;
  const tabs = [["home", L("Home", "Inicio")], ["orders", L("Orders", "Pedidos")], ["rx", L("Prescriptions", "Recetas")], ["address", L("Addresses", "Direcciones")], ["pay", L("Payments", "Pagos")], ["fav", t.saved], ["settings", t.settings]];
  const today = new Date().toLocaleDateString("en-CA");
  const eyes = ["od", "os"];
  const given = addr.name.trim().split(" ")[0];
  return (
    <div className="account">
      <div className="ahead">
        <h1>{given ? L(`Hey, ${given}!`, `¡Hola, ${given}!`) : L("Hey there!", "¡Hola!")}</h1>
        <button onClick={() => setTab("settings")} aria-label={t.settings}><Settings size={28} /></button>
      </div>
      <div className="atabs">
        {tabs.map(([id, label]) => <button key={id} aria-pressed={tab === id} onClick={() => setTab(id)}>{label}</button>)}
      </div>

      {tab !== "home" && <button className="mback" onClick={() => setTab("home")}><ChevronLeft size={20} /> {L("My profile", "Mi perfil")}</button>}

      {tab === "home" && (
        <div className="mmenu">
          <section className="abox">
            <h1>{given ? L(`Hey, ${given}!`, `¡Hola, ${given}!`) : L("My profile", "Mi perfil")}</h1>
            <p>{L("Sign in or sign up to keep your prescriptions, orders and favorites together.", "Inicia sesión o regístrate para tener tus recetas, pedidos y favoritos en un solo lugar.")}</p>
            {/* TODO: connect both buttons to Supabase Auth */}
            <button className="mcta" onClick={() => setMsg(t.noAuth)}>{t.signin}</button>
            <p className="msign">{L("Don’t have an account?", "¿No tienes cuenta?")} <button onClick={() => setMsg(t.noAuth)}>{L("Sign up", "Regístrate")}</button></p>
            {msg && <p className="muted" role="status">{msg}</p>}
          </section>
          {[[Eye, t.rx, "rx"], [ShoppingBag, L("Orders", "Pedidos"), "orders"], [Heart, t.saved, "fav"], [Home, L("Addresses", "Direcciones"), "address"], [Info, L("Payments", "Pagos"), "pay"], [Wrench, t.exams, ""]].map(([Icon, label, id]) => (
            <button className="row" key={label} onClick={() => (id ? setTab(id) : (window.location.hash = "services"))}><Icon size={22} /><span>{label}</span><ChevronRight size={20} /></button>
          ))}
          <h2>{L("Need help?", "¿Necesitas ayuda?")}</h2>
          <p className="muted">{L("Message us on WhatsApp or check the common questions.", "Escríbenos por WhatsApp o revisa las preguntas frecuentes.")}</p>
          <Profile t={t} onLang={onLang} onErase={() => { setAddr({ name: "", phone: "", address: "", city: "" }); onErase(); }} />
        </div>
      )}

      {tab === "home" && (
        <div className="dhome">
          <h2>{t.exams}</h2>
          <section className="abox row2">
            <p>{L("Need an updated prescription?", "¿Necesitas actualizar tu receta?")}</p>
            <a className="abtn" href="#services">{t.exams}</a>
          </section>
          <h2>{L("Common questions", "Preguntas comunes")}</h2>
          <section className="abox row2">
            <p>{L("We’re here to help.", "Estamos para ayudarte.")} {wa && <a href={wa} target="_blank" rel="noreferrer">{L("Chat on WhatsApp", "Chatea por WhatsApp")}</a>}</p>
            <button className="abtn" onClick={() => setTab("settings")}>{t.faq}</button>
          </section>
        </div>
      )}

      {tab === "orders" && (
        <section className="abox">
          <h3>{L("No orders yet", "Aún no tienes pedidos")}</h3>
          <p className="muted">{L("Online ordering isn’t open yet.", "Los pedidos en línea aún no están disponibles.")}</p>
          {wa && <a className="abtn" href={wa} target="_blank" rel="noreferrer">{L("Ask on WhatsApp", "Pregunta por WhatsApp")}</a>}
        </section>
      )}

      {tab === "rx" && (
        <>
          <a className="abox addbox" href="#add"><Plus size={24} /> {L("Add a new prescription", "Agregar una receta nueva")}</a>
          {list.map((r, n) => {
            const rows = [["SPH", "Sph"], ["CYL", "Cyl"], ["AXIS", "Axis"], ["ADD", "Add"], [t.prism, "Prism"]].filter(([, k]) => !["Add", "Prism"].includes(k) || eyes.some((e) => r[e + k]));
            return (
              <article className="abox" key={r.id}>
                <h3>{L("Prescription", "Receta")} {list.length - n} {n === 0 && <em>{L("Most recent", "Más reciente")}</em>} {r.exp && r.exp < today && <em>{t.expired}</em>}</h3>
                <table><tbody>
                  <tr><th>{L("Expires", "Vence")}</th><td colSpan="2">{r.exp || "–"}</td></tr>
                  <tr><th /><th>{L("Right eye (OD)", "Ojo derecho (OD)")}</th><th>{L("Left eye (OS)", "Ojo izquierdo (OS)")}</th></tr>
                  {rows.map(([label, k]) => <tr key={k}><th>{label}</th>{eyes.map((e) => <td key={e}>{r[e + k] || "–"}</td>)}</tr>)}
                  <tr><th>{L("Pupillary distance (PD)", "Distancia pupilar (PD)")}</th><td colSpan="2">{r.pd} mm</td></tr>
                </tbody></table>
                {(r.by || r.obs) && <p className="muted">{[r.by, r.obs].filter(Boolean).join(" · ")}</p>}
                <div className="actions">
                  <a href={`#edit-${r.id}`}>{t.edit}</a>
                  <button className="danger" onClick={() => (armed === r.id ? onDelete(r.id) : setArmed(r.id))}>{armed === r.id ? t.confirm : t.del}</button>
                </div>
              </article>
            );
          })}
        </>
      )}

      {tab === "address" && (
        <section className="abox">
          {[["name", L("Full name", "Nombre completo"), "name"], ["phone", L("Phone", "Teléfono"), "tel"], ["address", L("Address", "Dirección"), "street-address"], ["city", t.city, "address-level2"]].map(([k, label, auto]) => (
            <label key={k}>{label}<input value={addr[k]} autoComplete={auto} onChange={(e) => { setAddr({ ...addr, [k]: e.target.value }); setMsg(""); }} /></label>
          ))}
          <button className="abtn" onClick={() => setMsg(store("vp-address", addr) ? L("Saved", "Guardado") : t.noSave)}>{L("Save address", "Guardar dirección")}</button>
          {msg && <p className="muted" role="status">{msg}</p>}
        </section>
      )}

      {tab === "pay" && (
        <section className="abox">
          <h3>{L("Bank transfer", "Transferencia bancaria")}</h3>
          <p>{BANKS.join(" · ")}</p>
          <p className="muted">{L("No card or account details are saved in the app.", "La app no guarda datos de tarjetas ni de cuentas.")}</p>
        </section>
      )}

      {tab === "fav" && (saved.length
        ? <div className="products">{FRAMES.filter((f) => saved.includes(f.name)).map((f) => <Product key={f.name} t={t} f={f} />)}</div>
        : <section className="abox"><p>{t.noFrames}</p><a className="abtn" href="#shop">{t.shopNow}</a></section>)}

      {tab === "settings" && <section className="abox"><Profile t={t} onLang={onLang} onErase={() => { setAddr({ name: "", phone: "", address: "", city: "" }); onErase(); }} /></section>}
    </div>
  );
}

function Profile({ t, onLang, onErase }) {
  const [note, setNote] = useState("");
  const [open, setOpen] = useState("");
  const [armed, setArmed] = useState(false);
  const go = (url) => (url ? window.open(url, "_blank", "noopener") : setNote(t.notSet));
  const rows = [
    [MessageCircle, "WhatsApp", () => go(WHATSAPP && `https://wa.me/${WHATSAPP}`)],
    [Globe, t.language, onLang, t === TEXT.es ? "Español" : "English"],
    [Gavel, t.legal, () => setOpen(open === "legal" ? "" : "legal"), "", "legal"],
    [Headset, t.contact, () => go(DEV_EMAIL && `mailto:${DEV_EMAIL}`)],
    [CircleHelp, t.faq, () => setOpen(open === "faq" ? "" : "faq"), "", "faq"],
  ];
  return (
    <>
      {rows.map(([Icon, label, act, value, key]) => (
        <div key={label}>
          <button className="row" onClick={act}><Icon size={22} /><span>{label}</span><small>{value}</small><ChevronRight size={20} /></button>
          {key && open === key && <p className="muted">{t.pending}</p>}
        </div>
      ))}
      <button className="row signout" onClick={() => setNote(t.noAuth)}><LogOut size={22} /><span>{t.out}</span></button>
      <button className="danger center" onClick={() => { if (armed) onErase(); setArmed(!armed); }}>{armed ? t.delWarn : t.delAcc}</button>
      {note && <p className="muted" role="status">{note}</p>}
    </>
  );
}

// Sample catalog: replace with your real frames. Add img: "/frames/name.jpg" to show a photo.
// [hex, English, Spanish]
const COLORS = { black: ["#1d1d1f", "Black", "Negro"], brown: ["#7a4b2a", "Brown", "Marrón"], olive: ["#8a8a5c", "Olive", "Oliva"], teal: ["#14566b", "Teal", "Azul verdoso"], wine: ["#8a3b3b", "Wine", "Vino"] };
// Numbering: 001 eyeglasses, s001 sunglasses, i001 smartglasses
// Photos are optional: imgs: { black: "/frames/001-black.jpg" }
const FRAMES = [
  { name: "001", type: "glasses", shape: "round", colors: ["brown", "black", "olive"] },
  { name: "002", type: "glasses", shape: "square", colors: ["black", "brown", "teal"] },
  { name: "003", type: "glasses", shape: "oval", colors: ["olive", "wine", "black"] },
  { name: "s001", type: "sun", shape: "round", colors: ["black", "brown", "wine"] },
  { name: "s002", type: "sun", shape: "square", colors: ["teal", "black", "olive"] },
  { name: "s003", type: "sun", shape: "oval", colors: ["wine", "brown", "black"] },
  { name: "i001", type: "smart", shape: "square", colors: ["black"] },
];
const RADIUS = { round: 22, square: 7, oval: 18 };

function Frame({ shape, color, type }) {
  return (
    <svg viewBox="0 0 120 60" width="100%" fill={type === "sun" ? color + (color.length === 7 ? "99" : "") : "none"} stroke={color} strokeWidth="4" aria-hidden="true">
      {[10, 66].map((x) => <rect key={x} x={x} y={shape === "oval" ? 14 : 10} width="44" height={shape === "oval" ? 34 : 42} rx={RADIUS[shape]} />)}
      <path d="M54 26q6-6 12 0M10 24L2 18M110 24l8-6" fill="none" />
    </svg>
  );
}

const Picks = createContext({ saved: [], bag: [], toggle: () => {} });
const SHOP_ROUTES = ["shop", "glasses", "sun", "smart", "search", "saved", "bag", "checkout"];

function Product({ t, f }) {
  const { saved, toggle, tint, setTint, buy } = useContext(Picks);
  const [soon, setSoon] = useState(false);
  const fav = saved.includes(f.name);
  const key = tint[f.name] || f.colors[0];
  const label = (c) => COLORS[c][t === TEXT.es ? 2 : 1];
  return (
    <article className="product">
      <div className="shot">
        {f.type === "smart" && <span className="badge">{t.smart}</span>}
        {f.imgs?.[key] ? <img src={f.imgs[key]} alt={`${f.name}, ${label(key)}`} /> : <Frame {...f} color={COLORS[key][0]} />}
        <button className="fav" aria-pressed={fav} aria-label={`${t.saved}: ${f.name}`} onClick={() => toggle("saved", f.name)}>
          <Heart size={20} fill={fav ? "currentColor" : "none"} />
        </button>
        <button className="try" onClick={() => setSoon(true)}><ScanFace size={18} /> {soon ? t.soonTry : t.tryOn}</button>
      </div>
      <div className="meta"><h2>{f.name}</h2><b>{f.type === "glasses" ? t.from : t.ask}</b></div>
      <div className="swatches">
        {f.colors.map((c) => (
          <button key={c} style={{ background: COLORS[c][0] }} aria-label={label(c)} title={label(c)} aria-pressed={c === key} onClick={() => setTint(f.name, c)} />
        ))}
      </div>
      <button className="buy" onClick={() => buy(f.name)}>{t.addBag}</button>
    </article>
  );
}

const rxText = (t, r) =>
  ["od", "os"].map((e) => `${e.toUpperCase()}: ${t.sph.replace(" *", "")} ${r[e + "Sph"]}, ${t.cyl} ${r[e + "Cyl"] || "-"}, ${t.axis} ${r[e + "Axis"] || "-"}, ${t.prism} ${r[e + "Prism"] || "-"}, ADD ${r[e + "Add"] || "-"}`)
    .concat(`PD: ${r.pd} mm`, r.exp ? `${t.expShort}: ${r.exp}` : [], r.obs ? `${t.obs}: ${r.obs}` : []).join("\n");

// Lens menu. extra: 0 = included, a number = added RD$, null = price confirmed before payment.
// Text pairs are [English, Spanish].
const o = (id, name, desc, extra) => ({ id, name, desc, extra });
const LENSES = {
  vision: { title: ["Select your vision need", "¿Qué visión necesitas?"], options: [
    o("single", ["Single vision", "Visión sencilla"], ["Corrects one distance: near, intermediate or far.", "Corrige una distancia: cerca, intermedia o lejos."], 0),
    o("progressive", ["Progressives", "Progresivos"], ["Near to far in one lens, for prescriptions with an ADD value.", "De cerca a lejos en un lente, para recetas con valor ADD."], null),
    o("plano", ["Non-prescription", "Sin graduación"], ["Style and protection, no vision correction.", "Estilo y protección, sin corrección."], 0),
    o("readers", ["Readers", "Para leer"], ["Simple magnification for reading.", "Aumento simple para leer."], null)] },
  single: { title: ["Select a single vision type", "Tipo de visión sencilla"], options: [
    o("standard", ["Standard", "Estándar"], ["One field of vision.", "Un campo de visión."], 0),
    o("fatigue", ["Anti-fatigue", "Antifatiga"], ["A small power boost low in the lens for long screen use.", "Un pequeño apoyo en la parte baja para uso prolongado de pantallas."], null)] },
  type: { title: ["Select a lens type", "Tipo de lente"], options: [
    o("classic", ["Classic", "Clásico"], ["Anti-scratch coating.", "Capa antirrayas."], 0),
    o("blue", ["Blue light filter", "Filtro de luz azul"], ["Anti-scratch plus a blue light filter.", "Antirrayas más filtro de luz azul."], null),
    o("photo", ["Light responsive", "Fotocromático"], ["Darkens outdoors.", "Se oscurece al aire libre."], null)] },
  material: { title: ["Select a lens material", "Material del lente"], options: [
    o("standard", ["Classic", "Clásico"], ["For mild prescriptions.", "Para graduaciones bajas."], 0),
    o("thin", ["Thinner (1.67)", "Delgado (1.67)"], ["Lighter for prescriptions above ±4.00.", "Más ligero para graduaciones sobre ±4.00."], null),
    o("thinnest", ["Thinnest (1.74)", "Ultradelgado (1.74)"], ["For prescriptions above ±8.00.", "Para graduaciones sobre ±8.00."], null)] },
  // Set plan to null if you do not offer one
  plan: { title: ["Add a protection plan", "Agrega un plan de protección"], options: [
    o("care", ["VERDE+ Care", "VERDE+ Care"], ["1 year of coverage: help replacing damaged glasses. Terms confirmed before payment.", "1 año de cobertura: ayuda para reemplazar lentes dañados. Condiciones se confirman antes del pago."], 1000),
    o("no", ["No, thanks", "No, gracias"], ["Continue without a plan.", "Continuar sin plan."], 0)] },
};
const BASE = { glasses: 5000, sun: null, smart: null };
const money = (n) => "RD$" + n.toLocaleString("en-US");

function quote(t, f, sel) {
  const picked = Object.keys(LENSES).filter((k) => sel[k] && LENSES[k]).map((k) => ({ k, ...LENSES[k].options.find((x) => x.id === sel[k]) }));
  const known = picked.reduce((n, x) => n + (x.extra || 0), BASE[f.type] || 0);
  const unsure = BASE[f.type] === null || picked.some((x) => x.extra === null);
  const label = BASE[f.type] === null && !known ? t.ask : money(known) + (unsure ? " + " + t.tbc : "");
  return { picked, known, unsure, label };
}
const needsRxFor = (sel) => sel.vision === "single" || sel.vision === "progressive";

// Buy one prescription pair, get 20% off each additional one. The most expensive
// pair pays full price. VERDE+ Care and shipping are not discounted.
function rxDiscount(rows) {
  const eligible = rows.filter((r) => needsRxFor(r.l.sel))
    .map((r) => ({ id: r.l.id, qty: r.l.qty, price: r.q.known - r.q.picked.reduce((n, x) => n + (x.k === "plan" ? x.extra || 0 : 0), 0) }))
    .sort((a, b) => b.price - a.price);
  const byId = {};
  eligible.forEach((r, n) => { byId[r.id] = Math.round(r.price * 0.2 * (r.qty - (n === 0 ? 1 : 0))); });
  return { byId, total: Object.values(byId).reduce((a, b) => a + b, 0) };
}
const OFF = ["20% off additional pair", "20% de descuento en par adicional"];

function itemText(t, line, list) {
  const f = FRAMES.find((x) => x.name === line.name);
  const i = t === TEXT.es ? 1 : 0;
  const q = quote(t, f, line.sel);
  const rx = list.find((r) => r.id === line.choice);
  const price = (x) => (x.extra === 0 ? ["Free", "Gratis"][i] : x.extra ? "+" + money(x.extra) : t.tbc);
  const prescription = !needsRxFor(line.sel) ? [] : rx ? ["", rxText(t, rx)] : ["", line.choice === "photo" ? t.c_photo : t.c_later];
  return [
    `VERDE+ ${f.name}`,
    `${t.color}: ${COLORS[line.color][i + 1]}`,
    ...q.picked.map((x) => `${LENSES[x.k].title[i]}: ${x.name[i]} (${price(x)})`),
    `${t.qty}: ${line.qty}`,
    `${t.items}: ${BASE[f.type] === null && !q.known ? t.ask : money(q.known * line.qty) + (q.unsure ? " + " + t.tbc : "")}`,
    ...prescription,
  ].join("\n");
}

function Cart({ t, list, lines, setLines, onEdit }) {
  const i = t === TEXT.es ? 1 : 0;
  const rows = lines.map((l) => {
    const f = FRAMES.find((x) => x.name === l.name);
    return { l, f, q: quote(t, f, l.sel) };
  });
  const known = rows.reduce((n, r) => n + (r.q.known || 0) * r.l.qty, 0);
  const off = rxDiscount(rows);
  const more = rows.some((r) => r.q.unsure) ? " + " + t.tbc : "";
  const total = money(known - off.total) + more;
  const change = (id, patch) => setLines(lines.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  if (!lines.length)
    return (
      <div className="empty">
        <ShoppingBag size={48} color="#b5b5b5" />
        <h2>{t.cartEmpty}</h2>
        <a className="opt" href="#glasses">{t.shopNow}</a>
        <a className="opt" href="#sun">{t.shopSun}</a>
        <a className="opt text" href="#smart">{t.shopSmart}</a>
      </div>
    );
  return (
    <div className="cart">
      <section>
        <h1>{t.bag}: {total}</h1>
        {rows.map(({ l, f, q }) => (
          <article className="card line tline" key={l.id}>
            <div className="thumb">{f.imgs?.[l.color] ? <img src={f.imgs[l.color]} alt="" /> : <Frame {...f} color={COLORS[l.color][0]} />}</div>
            <div className="thead">
              <div className="trow"><h2>{f.name}</h2><b>{BASE[f.type] === null && !q.known ? t.ask : money(q.known * l.qty - (off.byId[l.id] || 0)) + (q.unsure ? " + " + t.tbc : "")}</b></div>
              <p className="muted">{COLORS[l.color][i + 1]}</p>
              {l.qty > 1 && <p className="muted">{["Prices below are per pair", "Los precios abajo son por par"][i]}</p>}
              <div className="lineacts">
                <button onClick={() => setLines(lines.filter((x) => x.id !== l.id))} aria-label={`${t.del} ${f.name}`}><Trash2 size={18} /></button>
                <select aria-label={t.qty} value={l.qty} onChange={(e) => change(l.id, { qty: Number(e.target.value) })}>
                  {[1, 2, 3, 4, 5].map((n) => <option key={n}>{n}</option>)}
                </select>
                <button className="link" onClick={() => onEdit(l)}>{t.editSel}</button>
              </div>
            </div>
            <div className="tbody">
              <details open>
                <summary>{t.details}</summary>
                <dl>
                  {[
                    [["Frame", "Montura"][i], f.name, BASE[f.type] === null ? t.tbc : money(BASE[f.type])],
                    [["Frame width", "Ancho de montura"][i], f.width ? f.width + " mm" : ["Ask us", "Consúltanos"][i], ""],
                    ...q.picked.filter((x) => x.k !== "plan").map((x) => [LENSES[x.k].title[i], x.name[i], x.extra === 0 ? ["Free", "Gratis"][i] : x.extra ? "+" + money(x.extra) : t.tbc]),
                  ].map(([label, value, price]) => (
                    <div key={label}><dt>{label}</dt><dd><span>{value}</span><span>{price}</span></dd></div>
                  ))}
                </dl>
              </details>
              {off.byId[l.id] > 0 && <p className="trow deal"><span>{OFF[i]}</span><b>−{money(off.byId[l.id])}</b></p>}
              <ul className="incl">
                {[f.type === "glasses" && needsRxFor(l.sel) && ["Prescription lenses", "Lentes graduados"], l.sel.type && ["Anti-scratch coating", "Capa antirrayas"], ["Free INPOSDOM shipping in the DR", "Envío gratis por INPOSDOM en RD"]]
                  .filter(Boolean).map((x) => <li key={x[0]}>✓ {x[i]}</li>)}
              </ul>
              {needsRxFor(l.sel) && !list.some((r) => r.id === l.choice) && (
                <button className="addrx" onClick={() => onEdit({ ...l, choice: null })}><Plus size={18} /> {t.handy}</button>
              )}
              {LENSES.plan && (
                <label className="care">
                  <input type="checkbox" checked={l.sel.plan === "care"} onChange={(e) => change(l.id, { sel: { ...l.sel, plan: e.target.checked ? "care" : "no" } })} />
                  <span className="trow"><b>VERDE+ Care</b><b>{money(LENSES.plan.options[0].extra)}</b></span>
                  <small>{LENSES.plan.options[0].desc[i]}</small>
                </label>
              )}
            </div>
          </article>
        ))}
      </section>
      <aside className="card summary">
        <p><span>{t.items}</span><span>{money(known) + more}</span></p>
        {off.total > 0 && <p className="deal"><span>{OFF[i]}</span><span>−{money(off.total)}</span></p>}
        <p><span>{t.shipping}</span><span>{t.atCheckout}</span></p>
        <p><b>{t.subtotal}</b><b>{total}</b></p>
        <a className="primary wide" href="#checkout">{t.next}</a>
      </aside>
    </div>
  );
}

// Bank names only. Account numbers will come from the database after an order is saved.
const BANKS = ["Banreservas", "Banco Popular", "BHD"];

// Shipping prices in RD$. 0 shows as free.
const SHIPPING = [
  { id: "inposdom", name: "INPOSDOM", price: 0 },
  { id: "uber", name: "Express (Uber)", price: 200 },
  { id: "usa", name: ["USA", "EE. UU."], price: 1200, intl: true },
  { id: "eu", name: ["European Union", "Unión Europea"], price: 1500, intl: true },
];

function Payment({ t, lines }) {
  const [f, setF] = useState(() => ({ name: "", phone: "", address: "", city: "", ship: "", country: "", zip: "", bank: "", ...load("vp-address", {}) }));
  const i = t === TEXT.es ? 1 : 0;
  const [note, setNote] = useState("");
  const quotes = lines.map((l) => ({ l, q: quote(t, FRAMES.find((x) => x.name === l.name), l.sel) }));
  const unsure = quotes.some((x) => x.q.unsure);
  const items = quotes.reduce((n, x) => n + (x.q.known || 0) * x.l.qty, 0);
  const off = rxDiscount(quotes).total;
  const ship = SHIPPING.find((s) => s.id === f.ship);
  const shipName = (s) => (Array.isArray(s.name) ? s.name[i] : s.name);
  const shipPrice = (s) => (s.price ? money(s.price) : ["Free", "Gratis"][i]);
  const more = unsure ? " + " + t.tbc : "";
  const total = money(items - off + (ship?.price || 0)) + more;
  const field = (k, label, props) => (
    <label>{label}<input value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} {...props} /></label>
  );
  // Orders are not saved yet: never ask a customer to transfer money until they are
  const place = () => {
    const skip = ship?.intl ? [] : ["country", "zip"];
    // Country is already known for USA orders
    if (ship?.id === "usa") skip.push("country");
    setNote(Object.entries(f).every(([k, v]) => skip.includes(k) || v.trim()) ? t.notOpen : t.fill);
  };
  if (!lines.length) return <a className="primary" href="#shop">{t.shopNow}</a>;
  return (
    <div className="pay">
      <div className="bar"><a href="#bag" aria-label={t.back}><ChevronLeft /></a><h1>{t.payT}</h1></div>
      <section className="card">
        <h2>{t.delivery}</h2>
        {field("name", t.fullName, { autoComplete: "name" })}
        {field("phone", t.phone, { type: "tel", autoComplete: "tel" })}
        {field("address", t.address, { autoComplete: "street-address" })}
        {field("city", t.city, { autoComplete: "address-level2" })}
        {f.ship === "eu" && field("country", t.country, { autoComplete: "country-name" })}
        {ship?.intl && field("zip", t.zip, { autoComplete: "postal-code" })}
      </section>
      <section className="card">
        <h2>{t.shipT}</h2>
        {[false, true].map((intl) => (
          <div key={String(intl)}>
            <p className="muted">{intl ? t.intl : t.domestic}</p>
            {SHIPPING.filter((s) => !!s.intl === intl).map((s) => (
              <label className="bank" key={s.id}><input type="radio" name="ship" checked={f.ship === s.id} onChange={() => setF({ ...f, ship: s.id })} /> {shipName(s)} · {shipPrice(s)}</label>
            ))}
          </div>
        ))}
      </section>
      <section className="card">
        <h2>{t.transfer}</h2>
        <p className="muted">{t.transferS}</p>
        {BANKS.map((b) => (
          <label className="bank" key={b}><input type="radio" name="bank" checked={f.bank === b} onChange={() => setF({ ...f, bank: b })} /> {b}</label>
        ))}
      </section>
      <section className="card">
        <p className="sum"><span>{t.items}</span><span>{money(items) + more}</span></p>
        {off > 0 && <p className="sum deal"><span>{OFF[i]}</span><span>−{money(off)}</span></p>}
        <p className="sum"><span>{t.shipping}</span><span>{ship ? shipPrice(ship) : "—"}</span></p>
        <p className="sum"><b>{t.total}</b><b>{total}</b></p>
        <p className="muted">{t.payNote}</p>
        <button type="button" className="primary wide" onClick={place}>{t.place}</button>
        {note && <p className="err" role="alert">{note}</p>}
      </section>
    </div>
  );
}

function Checkout({ t, f, list, order, setOrder, onEnter, onClose, onAdd }) {
  const { tint, setTint } = useContext(Picks);
  const key = tint[f.name] || f.colors[0];
  const i = t === TEXT.es ? 1 : 0;
  const li = i + 1;
  const sel = order.sel || {};
  const needsRx = needsRxFor(sel);
  const steps = ["vision", needsRx && "rx", sel.vision === "single" && "single", f.type !== "sun" && sel.vision !== "readers" && "type", needsRx && "material", LENSES.plan && "plan", "review"].filter(Boolean);
  const value = (k) => (k === "rx" ? order.choice : sel[k]);
  const at = steps.findIndex((k) => k === "review" || !value(k));
  const step = steps[at];
  const rx = needsRx && list.find((r) => r.id === order.choice);
  const { label: subtotal } = quote(t, f, sel);
  const today = new Date().toLocaleDateString("en-CA");

  // Strongest meridian of either eye, to suggest a material
  const power = rx ? Math.max(...["od", "os"].flatMap((e) => [num(rx[e + "Sph"]), num(rx[e + "Sph"]) + (num(rx[e + "Cyl"]) || 0)].map(Math.abs))) : 0;
  const suggested = power > 8 ? "thinnest" : power > 4 ? "thin" : rx ? "standard" : "";

  useEffect(() => {
    const esc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, []);
  const [asking, setAsking] = useState(false); // shows the library / camera choices
  const addPhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAsking(false);
    setOrder({ ...order, choice: "photo", photoUrl: URL.createObjectURL(file) });
  };
  const source = (label, capture) => (
    <label className="opt pick">
      <span><b>{label}</b></span><ChevronRight size={20} />
      <input type="file" accept="image/*" capture={capture} onChange={addPhoto} />
    </label>
  );
  const choose = (k, id) => setOrder(k === "rx" ? { ...order, choice: id } : { ...order, sel: k === "vision" ? { vision: id } : { ...sel, [k]: id } });
  const back = () => {
    const k = steps[at - 1];
    setOrder(k === "rx" ? { ...order, choice: null } : { ...order, sel: { ...sel, [k]: undefined } });
  };
  const option = (id, title, sub, act, price, tag) => (
    <button className="opt" key={id} onClick={act}>
      <span><b>{title} {tag && <em>{tag}</em>}</b><small>{sub}</small></span>
      {price ? <strong>{price}</strong> : <ChevronRight size={20} />}
    </button>
  );
  return (
    <div className="checkout" role="dialog" aria-modal="true" aria-label={f.name}>
      <div className="view">
        {f.imgs?.[key] ? <img src={f.imgs[key]} alt={`${f.name}, ${COLORS[key][li]}`} /> : <Frame {...f} color={COLORS[key][0]} />}
        <p><b>{f.name}</b> <i>{COLORS[key][li]}</i></p>
        <details><summary>{t.widthT}</summary>{t.widthS} {f.width ? `${f.name}: ${f.width} mm` : t.widthAsk}</details>
      </div>
      <div className="steps">
        <div className="progress"><span style={{ width: `${((at + 1) / steps.length) * 100}%` }} /></div>
        <div className="stepbar">
          {at > 0 ? <button onClick={back} aria-label={t.back}><ChevronLeft /></button> : <span />}
          <button onClick={onClose} aria-label={t.close} autoFocus>✕</button>
        </div>
        {LENSES[step] && (
          <>
            <h2>{LENSES[step].title[i]}</h2>
            {LENSES[step].options.map((x) => option(x.id, x.name[i], x.desc[i], () => choose(step, x.id),
              x.extra === 0 ? t.incl : x.extra ? "+" + money(x.extra) : t.tbc, step === "material" && x.id === suggested && t.suggested))}
          </>
        )}
        {step === "rx" && (
          <>
            <h2>{t.haveRx}</h2>
            <p className="muted">{t.haveRxS}</p>
            {list.map((r, n) => option(r.id, `${t.useSaved} ${list.length - n}`, `OD ${r.odSph} · OS ${r.osSph} · PD ${r.pd}${r.exp && r.exp < today ? " · " + t.expired : ""}`, () => choose("rx", r.id)))}
            {option("enter", t.enterT, t.enterS, onEnter)}
            {option("photo", t.photoT, t.photoS, () => setAsking(!asking))}
            {asking && (
              <div className="sources">
                {source(i ? "Elegir de la galería" : "Choose from library")}
                {source(i ? "Tomar foto" : "Take photo", "environment")}
              </div>
            )}
            <button className="skip" onClick={() => choose("rx", "later")}>{t.skip}</button>
          </>
        )}
        {step === "review" && (
          <>
            <h2>{t.review}</h2>
            {order.choice === "photo" && order.photoUrl && (
              <div className="rxphoto">
                <img src={order.photoUrl} alt={i ? "Foto de tu receta" : "Your prescription photo"} />
                <p>{i ? "La foto no se envía sola. Adjúntala en el chat de WhatsApp." : "This photo isn’t sent automatically. Attach it in the WhatsApp chat."}</p>
              </div>
            )}
            <div className="swatches">
              {f.colors.map((c) => (
                <button key={c} style={{ background: COLORS[c][0] }} aria-label={COLORS[c][li]} aria-pressed={c === key} onClick={() => setTint(f.name, c)} />
              ))}
            </div>
            {rx?.exp && rx.exp < today && <p className="err" role="alert">{t.expired}</p>}
            {sel.vision === "progressive" && rx && !(rx.odAdd || rx.osAdd) && <p className="err">{t.noAdd}</p>}
            <pre>{itemText(t, { name: f.name, color: key, sel, choice: order.choice, qty: order.qty || 1 }, list)}</pre>
            <button className="primary wide" onClick={() => onAdd({ id: order.lineId || Date.now(), name: f.name, color: key, sel, choice: order.choice, qty: order.qty || 1 })}>
              <ShoppingBag size={18} /> {order.lineId ? t.save : t.addCart}
            </button>
          </>
        )}
        <div className="subtotal"><b>{t.subtotal}</b><b>{subtotal}</b></div>
      </div>
    </div>
  );
}

function Shop({ t, view, preset, onPreset, lensPref, onClearLens }) {
  const { saved, bag, tint, setTints } = useContext(Picks);
  const [shapes, setShapes] = useState([]);
  const [color, setColor] = useState("");
  const [sort, setSort] = useState("featured");
  const [side, setSide] = useState(true);
  const [panel, setPanel] = useState(false);
  const [grid, setGrid] = useState(false);
  const [type, setType] = useState(view === "sun" || view === "smart" ? view : "glasses");
  const [q, setQ] = useState("");
  const [note, setNote] = useState("");
  useEffect(() => {
    if (!preset) return;
    setType(preset.type);
    setShapes(preset.shapes);
    setColor("");
    onPreset();
  }, [preset]);
  const lens = !["saved", "bag", "search"].includes(view) && lensPref && lensPref.type === type && LENSES.vision.options.find((x) => x.id === lensPref.vision);
  const list = view === "saved" ? FRAMES.filter((f) => saved.includes(f.name))
    : view === "search" ? FRAMES.filter((f) => f.name.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().includes(q.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()))
    : FRAMES.filter((f) => f.type === type);
  const picker = !["saved", "bag", "search"].includes(view);
  const shown = !picker ? list : list
    .filter((f) => (!shapes.length || shapes.includes(f.shape)) && (!color || f.colors.includes(color)))
    .sort((a, b) => (sort === "az" ? a.name.localeCompare(b.name) : 0));
  const li = t === TEXT.es ? 2 : 1;
  const pickColor = (c) => {
    setColor(c);
    if (c) setTints(FRAMES.filter((f) => f.colors.includes(c)).map((f) => f.name), c);
  };
  const toggleShape = (x) => setShapes(shapes.includes(x) ? shapes.filter((y) => y !== x) : [...shapes, x]);
  const reset = () => { setShapes([]); setColor(""); };
  return (
    <>
      {picker ? (
        <>
          <div className="mhead">
            <div className="mtop">
              <a href="#home" aria-label={t.back}><ArrowLeft size={28} /></a>
              <a href="#search" aria-label={t.search}><Search size={28} /></a>
            </div>
            <h1>{t[type]}</h1>
            <p>{type === "glasses" ? t.heroS : type === "sun" ? t.sunS : t.smartS}</p>
            {WHATSAPP && <a className="mchat" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">{t === TEXT.es ? "Chatea con nosotros" : "Chat with us"} ›</a>}
          </div>
          <div className="mbar">
            <div className="mchips">
              <button aria-expanded={panel} onClick={() => setPanel(!panel)}>
                <SlidersHorizontal size={17} /> {t === TEXT.es ? "Filtros" : "Filters"}
                {shapes.length + (color ? 1 : 0) > 0 && <b>{shapes.length + (color ? 1 : 0)}</b>}
              </button>
              {[["glasses", t.glasses], ["sun", t.sun], ["smart", t.smart]].map(([id, label]) => (
                <button key={id} aria-pressed={type === id} onClick={() => setType(id)}>{label}</button>
              ))}
            </div>
            <div className="mviews">
              <button aria-label={t === TEXT.es ? "Lista" : "List"} aria-pressed={!grid} onClick={() => setGrid(false)}><Rows3 size={26} /></button>
              <button aria-label={t === TEXT.es ? "Cuadrícula" : "Grid"} aria-pressed={grid} onClick={() => setGrid(true)}><LayoutGrid size={26} /></button>
            </div>
          </div>
        </>
      ) : view === "saved" ? <div className="favhead"><h1>{t.favTitle}</h1><p>{t.favSub}</p></div> : <h1>{t[view]}</h1>}
      {view === "search" && <input type="search" aria-label={t.search} placeholder={t.search} value={q} onChange={(e) => setQ(e.target.value)} />}
      <div className={"catalog" + (picker && side ? " with-side" : "")}>
        {picker && (side || panel) && (
          <aside className={"side" + (panel ? " open" : "")}>
            <p className="crumbs"><a href="#home">{t.home}</a> › {t[type]}</p>
            <h1>{t[type]}</h1>
            <p>{type === "glasses" ? t.heroS : type === "sun" ? t.sunS : t.smartS}</p>
            <details open>
              <summary>{t.shape}</summary>
              {Object.keys(RADIUS).map((x) => (
                <label key={x}><input type="checkbox" checked={shapes.includes(x)} onChange={() => toggleShape(x)} /> {t[x]}</label>
              ))}
            </details>
            <details open>
              <summary>{t.color}</summary>
              {Object.entries(COLORS).map(([c, v]) => (
                <label key={c}><input type="radio" name="color" checked={color === c} onChange={() => pickColor(c)} /> <i style={{ background: v[0] }} /> {v[li]}</label>
              ))}
            </details>
          </aside>
        )}
        <div>
          {picker && (
            <div className="toolbar">
              <button onClick={() => setSide(!side)}>{side ? "⇤ " + t.hideF : "⇥ " + t.showF}</button>
              <span>{shown.length} {t.frames}</span>
              <select aria-label={t.sortBy} value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">{t.featuredSort}</option>
                <option value="az">{t.byNumber}</option>
              </select>
            </div>
          )}
          {lens && (
            <div className="chips active"><button onClick={onClearLens}>× {lens.name[t === TEXT.es ? 1 : 0]}</button></div>
          )}
          {picker && (color || shapes.length > 0) && (
            <div className="chips active">
              {color && <button onClick={() => setColor("")}>× {COLORS[color][li]}</button>}
              {shapes.map((x) => <button key={x} onClick={() => toggleShape(x)}>× {t[x]}</button>)}
              <button onClick={reset}>{t.reset}</button>
            </div>
          )}
          <p className="muted">{shown.length ? t.sample : t.noFrames}</p>
          <div className={"products" + (grid ? " two" : "")}>{shown.map((f) => <Product key={f.name} t={t} f={f} />)}</div>
        </div>
      </div>
      {note && <p className="err" role="status">{note}</p>}
    </>
  );
}

// Desktop hover menu for the three shop categories
function MegaMenu({ t, type, onPick }) {
  const i = t === TEXT.es ? 1 : 0;
  const name = { glasses: t.glasses, sun: t.sun, smart: t.smart }[type];
  const visions = { glasses: ["single", "progressive", "plano", "readers"], sun: ["plano", "single", "progressive"], smart: [] }[type];
  const shapes = Object.keys(RADIUS).filter((x) => FRAMES.some((f) => f.type === type && f.shape === x));
  const link = (label, pick, key) => <a key={key || label} href={"#" + type} onClick={() => onPick({ type, ...pick })}>{label}</a>;
  return (
    <div className="mega">
      <div className="mcol"><p>{name}</p>{link(["See all", "Ver todo"][i], {}, "all")}</div>
      {visions.length > 0 && (
        <div className="mcol"><p>{["Shop by lens type", "Por tipo de lente"][i]}</p>
          {visions.map((id) => link(LENSES.vision.options.find((x) => x.id === id).name[i], { vision: id }, id))}</div>
      )}
      <div className="mcol"><p>{["Shop by shape", "Por forma"][i]}</p>{shapes.map((x) => link(t[x], { shape: x }, x))}</div>
      <div className="mpromo">
        {type === "smart" ? (
          <>
            <b>{["Questions about smartglasses?", "¿Dudas sobre los lentes inteligentes?"][i]}</b>
            {WHATSAPP && <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">{["Ask us on WhatsApp", "Pregunta por WhatsApp"][i]}</a>}
          </>
        ) : (
          <>
            <b>{t.favSub}</b>
            {link(t.shopNow, {}, "promo")}
          </>
        )}
      </div>
    </div>
  );
}

const MEGA = ["glasses", "sun", "smart"];

function Header({ t, route, lang, onLang, bagCount, savedCount, onPick }) {
  const [mega, setMega] = useState(null);
  const [hover, setHover] = useState(false);
  useEffect(() => setMega(null), [route]);
  useEffect(() => {
    const close = (e) => !e.target.closest("header.site") && setMega(null);
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  const [top, setTop] = useState(true);
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [route]);
  useEffect(() => {
    const f = () => setTop(window.scrollY < 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, [route]);
  const links = [["glasses", t.glasses], ["sun", t.sun], ["smart", t.smart], ["services", t.exams], ["insurance", t.insurance]];
  return (
    <header className={"site" + (route === "home" && top && !open && !mega && !hover ? " clear" : "")} onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)} onPointerLeave={() => setHover(false)} onKeyDown={(e) => e.key === "Escape" && setMega(null)}>
      {mega && <div className="scrim" onClick={() => setMega(null)} aria-hidden="true" />}
      {mega && <MegaMenu t={t} type={mega} onPick={(pick) => { setMega(null); onPick(pick); }} />}
      <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X size={28} /> : <Menu size={28} />}</button>
      {(
        <div className={open ? "menu open" : "menu"} onClick={() => setOpen(false)}>
          {/* Phone menu: only what the dock doesn't already lead to */}
          <div className="mtitle"><span>{lang === "en" ? "Shop all categories" : "Todas las categorías"}</span><button aria-label={t.close}><X size={28} /></button></div>
          {links.slice(0, 3).map(([id, label]) => <a className="mcat" key={id} href={"#" + id}>{label}</a>)}
          <hr />
          <a className="mlink" href="#insurance"><ShieldCheck size={24} />{lang === "en" ? "Check your insurance" : "Consulta tu seguro"}</a>
          {WHATSAPP && <a className="mlink" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer"><MessageCircle size={24} />{lang === "en" ? "Chat with us" : "Chatea con nosotros"}</a>}
        </div>
      )}
      <a className="word" href="#home" aria-label="VERDE+"><span aria-hidden="true">VERDE<i className="plus">+</i></span></a>
      <div className="links">
        {links.map(([id, label]) => (
          <a key={id} href={"#" + id} aria-current={route === id ? "page" : undefined} aria-expanded={MEGA.includes(id) ? mega === id : undefined} onClick={(e) => {
            if (!MEGA.includes(id)) return setMega(null);
            e.preventDefault();
            e.stopPropagation();
            setMega(mega === id ? null : id);
          }}>{label}{id === "smart" && <em>{t.fresh}</em>}</a>
        ))}
      </div>
      <div className="tools">
        <button onClick={onLang} aria-label={t.language}>{lang === "en" ? "ES" : "EN"}</button>
        <a className="signin" href="#profile"><User size={20} /> {t.signin}</a>
        <a href="#search" aria-label={t.search}><Search size={23} /></a>
        <a className={"savedlink" + (savedCount ? " has" : "")} href="#saved" aria-label={t.saved}><Heart size={23} />{savedCount > 0 && <sup>{savedCount}</sup>}</a>
        <a className={"cartlink" + (bagCount ? " has" : "")} href="#bag" aria-label={t.bag}><ShoppingBag size={23} />{bagCount > 0 && <sup>{bagCount}</sup>}</a>
      </div>
    </header>
  );
}

function Landing({ t }) {
  const es = t === TEXT.es;
  const head = (lead, rest) => <h1 className="dhead"><i>{lead}</i> {rest}</h1>;
  return (
    <>
      <div className="panels">
        <section className="panel a">
          <img className="cover" src="/cover-model.jpeg" alt={t.coverAlt} />
          {es ? head("Mira tu isla", "con claridad") : head("See your island", "clearly")}
          <a className="pill" href="#shop">{t.shopNow}</a>
          <div className="herotext">
            <h1>{t.h1}</h1>
            <div>
              <a className="pill main" href="#shop">{t.shopNow}</a>
              <a className="pill" href="#rx">{t.saveRx}</a>
            </div>
          </div>
        </section>
        <section className="panel b">
          <img className="cover" src="/cover-exam.jpeg" alt={t === TEXT.es ? "Optometrista examinando los ojos de una paciente" : "Eye doctor examining a patient’s eyes"} />
          <h1>{t.h2}</h1>
          <a className="pill" href="#rx">{t.saveRx}</a>
        </section>
      </div>
      <ul className="perks">{t.perks.map((x) => <li key={x}>{x}</li>)}</ul>
      <h2 className="title">{t.featured}</h2>
      <div className="rail">{FRAMES.map((f) => <Product key={f.name} t={t} f={f} />)}</div>
      <section className="ars" id="insurance">
        <h2 className="title">{t.arsT}</h2>
        <p>{t.arsS}</p>
      </section>
    </>
  );
}

// [x, width, height, wall, door]
const HOUSES = [[70,78,70,"#ffc857","#0f4c43"],[152,66,96,"#f08a72","#fff4e2"],[222,84,60,"#8fd3f4","#14566b"],[318,62,82,"#fff4e2","#e0654a"],[824,68,78,"#f8b4a6","#14566b"],[896,86,58,"#ffc857","#e0654a"],[986,64,98,"#01D6C6","#0f4c43"],[1054,80,68,"#f08a72","#fff4e2"]];
const WAVE = "q50-14 100 0t100 0" + " t100 0".repeat(13) + "V310H-100Z";

function Coast() {
  return (
    <svg className="scene" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <circle cx="600" cy="190" r="150" fill="#ffc857" opacity=".12" />
      <circle cx="600" cy="190" r="112" fill="#ffc857" opacity=".25" />
      <circle cx="600" cy="190" r="80" fill="#ffc857" />
      <path d="M0 210Q150 110 330 190T640 225T900 170T1200 180V300H0Z" fill="#17705f" />
      <path d="M0 240Q220 180 440 235T820 240T1200 215V300H0Z" fill="#1f8a70" />
      {HOUSES.map(([x, w, h, wall, door]) => (
        <g key={x} transform={`translate(${x} ${252 - h})`}>
          <path d={`M-5 0L${w / 2}-22L${w + 5} 0Z`} fill="#c94f3a" />
          <rect width={w} height={h} fill={wall} />
          <path d={`M${w / 2 - 10} ${h}v-22a10 10 0 0 1 20 0v22Z`} fill={door} />
          {[10, w - 22].map((wx) => <rect key={wx} x={wx} y="12" width="12" height="16" rx="6" fill={door} />)}
        </g>
      ))}
      {[[425, 1], [775, -1], [28, 1], [1172, -1]].map(([x, d]) => (
        <g key={x} transform={`translate(${x} 256) scale(${d} 1)`}>
          <path d="M0 0Q-4-60 18-118" stroke="#b9855a" strokeWidth="9" fill="none" strokeLinecap="round" />
          <path transform="translate(18 -118)" fill="#63d29b" d="M0 0Q-25-35-62-10Q-30-18 0 0Q-40 0-48 38Q-25 8 0 0Q5-42 45-38Q18-25 0 0Q40-18 62 16Q32 0 0 0Q30 10 32 45Q15 15 0 0Z" />
        </g>
      ))}
      <path className="wave" d={"M-100 256" + WAVE} fill="var(--green)" />
      <path className="wave slow" d={"M-100 274" + WAVE} fill="#087f74" />
    </svg>
  );
}

function Footer({ t, lang, onLang, chat, onChat }) {
  const cols = [
    [t.fProducts, [["glasses", t.glasses], ["sun", t.sun], ["smart", t.smart], ["saved", t.saved]]],
    [t.fRx, [["add", t.add], ["services", t.exams]]],
    [t.fSave, [["insurance", t.insurance], ["shop", t.fShip]]],
    [t.fAbout, [["profile", t.legal], ["profile", t.faq]]],
  ];
  const socials = ["TikTok", "Facebook", "Instagram", "YouTube", "X"];
  return (
    <footer>
      <div className="fgrid">
        {cols.map(([title, links]) => (
          <nav className="fcol" aria-label={title} key={title}>
            <h3>{title}</h3>
            {links.map(([id, label]) => <a key={label} href={"#" + id}>{label}</a>)}
          </nav>
        ))}
        <div className="help">
          <h3>{t.helpT}</h3>
          <p>{t.helpS}</p>
          <div className="hacts">
            <a href="#profile"><CircleHelp size={26} />{t.faq}</a>
            {WHATSAPP && <button onClick={onChat} aria-pressed={chat}><MessageCircle size={26} />{t.chat}</button>}
          </div>
          {/* A link appears once its address is filled in SOCIAL */}
          <div className="social">
            {socials.filter((name) => SOCIAL[name]).map((name) => (
              <a key={name} href={SOCIAL[name]} target="_blank" rel="noreferrer" >{name}</a>
            ))}
          </div>
        </div>
      </div>
      <div className="fbar">
        <button aria-label={t.language} onClick={onLang}>{lang === "en" ? "Español" : "English"}</button>
        <a href="#profile">{t.legal} · {t.faq}</a>
        <span>© {new Date().getFullYear()} VERDE+</span>
      </div>
      <p className="slogan">En VERDE+ te queremos ver mejor</p>
      <Coast />
    </footer>
  );
}

const known = (n) => FRAMES.some((f) => f.name === n);

// Desktop or mobile layout: phone browsers always get mobile. Everything else
// follows the window size (desktop needs at least 900px wide and 500px tall).
function layoutCss() {
  const phone = /iPhone|iPod|Android.*Mobile|Windows Phone/i.test(navigator.userAgent);
  return CSS
    .replace(/@media \(min-width:900px\)/g, phone ? "@media not all" : "@media (min-width:900px) and (min-height:500px)")
    .replace(/@media \(max-width:899px\)/g, phone ? "@media all" : "@media (max-width:899px), (max-height:499px)");
}

// Phone cart: slides up, slides down on close
function CartSheet({ label, onClose, children }) {
  const [closing, setClosing] = useState(false);
  useEffect(() => {
    if (!closing) return;
    const id = setTimeout(onClose, 300);
    return () => clearTimeout(id);
  }, [closing]);
  return (
    <div className={closing ? "sheet closing" : "sheet"}>
      <button className="shut" aria-label={label} onClick={() => setClosing(true)}><X size={28} /></button>
      <div className="sheetbody">{children}</div>
    </div>
  );
}

export default function VerdePlus() {
  const [splash, setSplash] = useState(true);
  const [preset, setPreset] = useState(null); // shape chosen in the header menu
  const [lensPref, setLensPref] = useState(null); // { type, vision } chosen in the header menu
  const pickFromMenu = ({ type, shape, vision }) => {
    setPreset({ shapes: shape ? [shape] : [], type });
    setLensPref(vision ? { type, vision } : null);
  };
  const [chat, setChat] = useState(false); // shows the WhatsApp button on desktop
  // Without this tag, phone browsers report a desktop width
  useEffect(() => {
    if (document.querySelector('meta[name="viewport"]')) return;
    const m = document.createElement("meta");
    m.name = "viewport";
    m.content = "width=device-width, initial-scale=1, viewport-fit=cover";
    document.head.appendChild(m);
  }, []);
  const [route, setRoute] = useState(readRoute);
  const back = useRef("home"); // page to return to when the cart closes
  if (route !== "bag" && route !== "checkout") back.current = route;
  const [lang, setLang] = useState(() => load("vp-lang", navigator.language.startsWith("es") ? "es" : "en"));
  const [list, setList] = useState(() => load("vp-rx", []));
  const [error, setError] = useState(false);
  const editing = list.find((r) => `edit-${r.id}` === route);
  const [picks, setPicks] = useState(() => ({ saved: load("vp-saved", []).filter(known), bag: load("vp-bag", []).filter(known) }));
  const [tint, saveTint] = useState(() => load("vp-tint", {}));
  const setTints = (names, c) => { const next = { ...tint, ...Object.fromEntries(names.map((n) => [n, c])) }; saveTint(next); store("vp-tint", next); };
  const setTint = (name, c) => setTints([name], c);
  const toggle = (key, name) => {
    const next = picks[key].includes(name) ? picks[key].filter((n) => n !== name) : [...picks[key], name];
    setPicks({ ...picks, [key]: next });
    store("vp-" + key, next);
  };
  useEffect(() => {
    if (route === "insurance") document.getElementById("insurance")?.scrollIntoView();
  }, [route, splash]);
  const [order, setOrder] = useState(null); // { name, choice, from }
  const [lines, saveLines] = useState(() => load("vp-cart", []).filter((l) => known(l.name)));
  const setLines = (next) => { saveLines(next); store("vp-cart", next); };
  const addLine = (line) => {
    setLines(lines.some((l) => l.id === line.id) ? lines.map((l) => (l.id === line.id ? line : l)) : [...lines, line]);
    setOrder(null);
    go("bag");
  };
  const editLine = (l) => {
    setTint(l.name, l.color);
    setOrder({ name: l.name, choice: l.choice, sel: l.sel, lineId: l.id, qty: l.qty });
  };
  const buy = (name) => {
    const f = FRAMES.find((x) => x.name === name);
    setOrder({ name, choice: null, sel: lensPref && lensPref.type === f.type ? { vision: lensPref.vision } : {} });
  };
  const isForm = route === "add" || !!editing;
  const tab = SHOP_ROUTES.includes(route) ? "shop" : TABS.some(([id]) => id === route) ? route : route === "rx" || route === "add" ? "profile" : "home";
  const update = (next) => { setList(next); setError(!store("vp-rx", next)); };
  const save = (f) => {
    const next = editing ? list.map((r) => (r.id === editing.id ? { ...f, id: r.id } : r)) : [{ ...f, id: Date.now() }, ...list];
    update(next);
    if (order?.from) {
      // came from checkout: return there with the new prescription selected
      setOrder({ ...order, choice: editing ? editing.id : next[0].id, from: null });
      go(order.from);
    } else go("rx");
  };
  // Navigate with state so it also works inside previews and iframes that block # links
  const go = (next) => {
    setRoute(next);
    try { window.history.pushState(null, "", "#" + next); } catch { /* preview sandbox */ }
    window.scrollTo(0, 0);
  };
  const onLink = (e) => {
    const href = e.target.closest("a")?.getAttribute("href");
    if (href?.startsWith("#")) { e.preventDefault(); go(href.slice(1)); }
  };
  const toggleLang = () => { const n = lang === "en" ? "es" : "en"; setLang(n); store("vp-lang", n); };
  const t = TEXT[lang];

  useEffect(() => {
    const timer = setTimeout(() => setSplash(false), 1400);
    const onHash = () => { setRoute(readRoute()); window.scrollTo(0, 0); };
    window.addEventListener("popstate", onHash);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("popstate", onHash);
    };
  }, []);

  return (
    <div className="vp" onClick={onLink}>
      <style>{layoutCss()}</style>
      <Picks.Provider value={{ ...picks, toggle, tint, setTint, setTints, buy }}>
      {splash ? (
        <div className="splash">
          <Logo size={110} color="#fff" />
          <strong>VERDE+</strong>
          <span>En VERDE+ te queremos ver mejor</span>
        </div>
      ) : (
        <>
          <Header t={t} route={route} lang={lang} onLang={toggleLang} bagCount={lines.reduce((n, l) => n + l.qty, 0)} savedCount={picks.saved.length} onPick={pickFromMenu} />
          <nav style={{ "--i": TABS.findIndex(([id]) => id === (route === "bag" || route === "checkout" ? "bag" : tab)) }}>
            
            {TABS.map(([id, Icon]) => {
              const count = id === "bag" ? lines.reduce((n, l) => n + l.qty, 0) : 0;
              const active = route === "bag" || route === "checkout" ? "bag" : tab;
              return (
                <a key={id} href={`#${id}`} aria-current={active === id ? "page" : undefined}>
                  <span className="dicon"><Icon size={22} />{count > 0 && <sup>{count}</sup>}</span>
                  <span>{id === "bag" ? (t === TEXT.es ? "Carrito" : "Cart") : t[id]}</span>
                </a>
              );
            })}
          </nav>
          <main key={tab} className={isForm ? "form" : route === "checkout" ? "pay-page" : tab}>
            {error && <p className="err" role="alert">{t.noSave}</p>}
            {isForm ? (
              <RxForm key={route} t={t} initial={editing} onSave={save} />
            ) : tab === "home" ? (
              <Landing t={t} />
            ) : tab === "rx" ? (
              <Account key={route} t={t} first={route === "rx" ? "rx" : "home"} list={list} onDelete={(id) => update(list.filter((r) => r.id !== id))} onLang={toggleLang} onErase={() => { update([]); setLines([]); store("vp-address", {}); }} />
            ) : route === "checkout" ? (
              <Payment t={t} lines={lines} />
            ) : route === "bag" ? (
              <CartSheet label={t.close} onClose={() => go(back.current)}>
                <Cart t={t} list={list} lines={lines} setLines={setLines} onEdit={editLine} />
              </CartSheet>
            ) : tab === "shop" ? (
              <Shop key={route} t={t} view={route} preset={preset} onPreset={() => setPreset(null)} lensPref={lensPref} onClearLens={() => setLensPref(null)} />
            ) : tab === "profile" ? (
              <Account key={route} t={t} first={route === "rx" ? "rx" : "home"} list={list} onDelete={(id) => update(list.filter((r) => r.id !== id))} onLang={toggleLang} onErase={() => { update([]); setLines([]); store("vp-address", {}); }} />
            ) : (
              <>
                <h1>{t[tab]}</h1>
                <p className="muted">{t.soon}</p>
              </>
            )}
          </main>
          {!isForm && route !== "checkout" && (tab === "home" || tab === "shop" || tab === "profile") && <div className={"foot" + (route === "bag" ? " wide-only" : "")}><Footer t={t} lang={lang} onLang={toggleLang} chat={chat} onChat={() => setChat(!chat)} /></div>}
          {WHATSAPP && (
            <a className={chat ? "wa open" : "wa"} href={`https://wa.me/${WHATSAPP}`} target="_blank"
              rel="noreferrer" aria-label="WhatsApp">
              <MessageCircle size={28} />
            </a>
          )}
        </>
      )}
      {order && !isForm && !splash && (
        <Checkout t={t} f={FRAMES.find((f) => f.name === order.name)} list={list} order={order} setOrder={setOrder} onAdd={addLine}
          onEnter={() => { setOrder({ ...order, from: route }); go("add"); }}
          onClose={() => setOrder(null)} />
      )}
      </Picks.Provider>
    </div>
  );
}

const CSS = `
/* Cancel the Vite starter styles (index.css / App.css) */
:root{color-scheme:light;font-size:16px;line-height:normal;letter-spacing:normal}
html,body{margin:0;padding:0;width:100%;background:#fff}
body{display:block;place-items:normal;min-width:0}
#root{width:100%;max-width:none;margin:0;padding:0;border:0;display:block;text-align:left}
:where(.vp) :is(h1,h2,h3){color:inherit;letter-spacing:normal}

@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,500&display=swap');
.vp{--green:#01D6C6;--green-ink:#06302a;--green-deep:#05655a;--green-dark:#0f4c43;--ink:#111;--grey:#8a8a8a;min-height:100dvh;background:#fff;color:var(--ink);font-family:Poppins,system-ui,sans-serif}
.vp *{box-sizing:border-box;margin:0;padding:0}
body{margin:0}
.vp button{font:inherit;cursor:pointer;border:0;background:none}
.vp a:focus-visible,.vp button:focus-visible{outline:3px solid #0a8f75;outline-offset:2px}
.splash{min-height:100dvh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:var(--green);color:#fff}
.splash strong{font-size:1.6rem}
.vp main{max-width:720px;margin:0 auto;padding:calc(20px + env(safe-area-inset-top)) 20px 120px}
.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:24px}
.vp .lang{margin-left:auto;font-size:.85rem;color:var(--grey);padding:8px}
.hi{font-size:1.3rem;color:var(--grey)}
.vp h1{font-size:1.7rem}
.muted{color:var(--grey);font-size:.9rem}
.empty{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;padding-top:12vh}
.empty h2{font-size:1.15rem;color:#555}
.vp .primary{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;max-width:420px;margin-top:20px;padding:15px;border-radius:12px;background:var(--green);color:var(--green-ink);font-weight:600}
.vp nav{position:fixed;left:0;right:0;bottom:0;display:flex;justify-content:space-around;background:#fff;border-radius:24px 24px 0 0;box-shadow:0 -4px 20px #0000000f;padding:12px 8px calc(10px + env(safe-area-inset-bottom));z-index:2}
.vp nav a{display:flex;flex-direction:column;align-items:center;gap:4px;color:var(--grey);text-decoration:none;font-size:.7rem}
.vp nav a[aria-current]{color:var(--ink);font-weight:600}
.vp nav a[aria-current] svg{color:var(--green-deep)}
.brand{display:none}
.wa{position:fixed;right:20px;bottom:calc(96px + env(safe-area-inset-bottom));width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:#2fc24a;color:#fff;z-index:3}
@media (min-width:900px){.vp .wa{display:none}}

.vp .primary{text-decoration:none;margin:24px auto 0}
.vp .wide{max-width:none}
.bar{display:flex;align-items:center;gap:12px;margin-bottom:20px}.bar a{color:var(--ink)}
.sec{display:flex;gap:14px;align-items:center;padding:16px;border-radius:16px;border:1px solid;margin:20px 0 10px}
.sec h2{font-size:1.05rem}
.od{background:#e3f0fa;color:#1580d0}.os{background:#e8f3e9;color:#3a8c3f}.info{background:#fdf0e1;color:#c97700}
.vp .card{background:#fff;border-radius:16px;box-shadow:0 2px 16px #0000000f;padding:14px;margin-top:12px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}
.vp label{display:block;font-size:.75rem;color:#666;margin:6px 0}
.vp input,.vp textarea{display:block;width:100%;min-width:0;margin-top:4px;padding:13px;border:1px solid #ddd;border-radius:12px;background:#fafafa;font:inherit;font-size:16px}
.vp [aria-invalid="true"]{border-color:#d93030}
.vp .err,.vp .danger{color:#d93030}
.actions{display:flex;justify-content:flex-end;gap:20px;margin-top:8px}.actions a{color:var(--ink)}
.who{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:28px}.who h1{overflow-wrap:anywhere;min-width:0}
.avatar{flex:none;width:72px;height:72px;border-radius:50%;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,var(--green),#8a6cc0)}
.vp .row{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:16px 6px}.row span{flex:1}
.vp .signout{margin-top:16px;padding:18px;border:1px solid #f0a0a0;border-radius:12px;background:#ffebee;color:#d93030}
.vp .center{display:block;margin:22px auto}

.hero{background:linear-gradient(120deg,#635bf6,#7d52a8);color:#fff;border-radius:20px;padding:28px 22px;margin-bottom:16px}
.chips{display:flex;gap:8px;margin-bottom:10px}.vp .chips button{padding:9px 18px;border:1px solid #ddd;border-radius:99px}.vp .chips [aria-pressed="true"]{background:var(--ink);color:#fff}
.products{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:24px 16px}

.vp main.home{max-width:1160px}
.panels{display:grid;gap:12px}
.panel{display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;gap:16px;min-height:420px;padding:28px;border-radius:24px;color:#fff}
.panel.a{background:#bccab0;position:relative;overflow:hidden;isolation:isolate}
.vp .cover{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%;z-index:-2}
.panel.a::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#00000080,transparent 28%,transparent 75%,#00000059)}.panel.b{background:#e0654a}
.art{width:80%;align-self:center;margin-bottom:auto;padding-top:24px}
.vp .panel h1,.vp .title{font-family:'Source Serif 4',Georgia,serif;font-weight:500;line-height:1.15}
.vp .panel h1{font-size:2.2rem}
.pill{background:#fff;color:var(--ink);text-decoration:none;font-weight:600;padding:13px 24px;border-radius:99px}
.vp .perks{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px 24px;list-style:none;padding:20px 4px;font-size:.85rem}
.vp .title{font-size:1.8rem;margin:32px 0 8px}
.rail{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(260px,31%);gap:12px;overflow-x:auto;padding-bottom:12px}
.rail img{width:100%}
.vp .ars{background:#f6f0e6;border-radius:24px;text-align:center;padding:8px 24px 40px;margin-top:32px}
.vp footer{border-top:1px solid #eee}
.fgrid{display:grid;grid-template-columns:1fr 1fr;gap:28px 16px;max-width:1120px;margin:0 auto;padding:36px 20px}
.vp .fgrid h3{font-size:.95rem;margin-bottom:8px}
.vp nav.fcol{position:static;display:block;background:none;box-shadow:none;padding:0;border-radius:0}
.vp nav.fcol a{display:block;font-size:.9rem;font-weight:400;color:#4a4f55;padding:6px 0;background:none}
.help{grid-column:1/-1}.social{display:flex;flex-wrap:wrap;gap:8px}
.vp .social button{display:flex;align-items:center;gap:8px;padding:9px 14px;border:1px solid #ddd;border-radius:99px;font-size:.85rem}
.vp .social button:hover{border-color:#0f4c43;background:#e6fcf7}
.fbar{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;max-width:1120px;margin:0 auto;padding:16px 20px;border-top:1px solid #eee;font-size:.8rem;color:#666}
.vp .fbar a{color:inherit}.vp .fbar button{border:1px solid #bbb;border-radius:99px;padding:5px 14px}
.vp .slogan{background:#0f4c43;color:#fff;text-align:center;padding:24px 20px 0;font-family:'Source Serif 4',Georgia,serif;font-size:1.3rem}
.scene{display:block;width:100%;height:max(170px,25vw);background:#0f4c43}
.vp footer::after{content:"";display:block;height:84px;background:#087f74}
.wave{animation:drift 7s ease-in-out infinite alternate}.wave.slow{animation-duration:11s;animation-direction:alternate-reverse}
@keyframes drift{from{transform:translateX(-40px)}to{transform:translateX(40px)}}
@media (prefers-reduced-motion:reduce){.wave{animation:none}}
.vp main.home,.vp main.shop{padding-bottom:40px}

@media (min-width:900px){
  .vp nav{position:sticky;top:0;bottom:auto;justify-content:flex-end;align-items:center;gap:8px;border-radius:0;box-shadow:0 1px 0 #eee;padding:14px 32px}
  .brand{display:flex;align-items:center;gap:10px;margin-right:auto}
  .vp nav a{flex-direction:row;font-size:.95rem;padding:10px 14px;border-radius:99px}
  .vp nav a svg{display:none}
  .vp nav a[aria-current]{background:#e6fcf7}
  .vp main{padding-top:20px;padding-bottom:60px}
  .mlogo{display:none}
  .panels{grid-template-columns:1fr 1fr}
  .panel{min-height:560px;padding:44px}
  .wa{bottom:28px}
}

.site{position:fixed;top:0;left:0;right:0;z-index:4;display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px 20px;padding:calc(12px + env(safe-area-inset-top)) 18px 12px;background:#fff;color:var(--ink);box-shadow:0 1px 0 #eee;transition:background .25s,color .25s}
.site.clear{background:transparent;color:#fff;box-shadow:none}
.vp .site a,.vp .site button{color:inherit;text-decoration:none}
.word{display:flex;align-items:center;gap:10px;font-weight:600;letter-spacing:.24em}
@media (max-width:420px){.word{letter-spacing:.1em}}
@media (max-width:899px){.panels{margin:0 -20px}.panel{border-radius:0}}
.word{grid-column:1/-1;justify-self:start;font-size:1.25rem;font-weight:300;line-height:1.2}
.tools{grid-column:1/-1;justify-content:flex-end}
.links{display:none}.tools{display:flex;align-items:center;gap:16px}.tools a{display:flex;position:relative}
.tools sup{position:absolute;top:-8px;right:-10px;min-width:18px;height:18px;line-height:18px;text-align:center;background:var(--green);color:var(--green-ink);border-radius:99px;padding:0 4px;font-size:.7rem;font-weight:600}
.signin{display:none!important}
.vp main{padding-top:calc(124px + env(safe-area-inset-top))}
.vp main.home{padding-top:0}.panel{padding-top:80px}
.vp .card{position:relative}.vp .heart{position:absolute;top:10px;right:10px;color:#e0654a}
.vp #insurance{scroll-margin-top:130px}
.vp .thumb{background:#fff;border:1px solid #ececec;border-radius:12px}
.shot{position:relative;aspect-ratio:1;display:flex;align-items:center;padding:0 9%;background:#fff;border-radius:16px}
.product{background:#fff;border:1px solid #ececec;border-radius:16px;padding-bottom:16px}
.shot img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;border-radius:16px}
.vp .shot button{position:absolute;bottom:14px;display:flex;align-items:center;justify-content:center;gap:8px;background:#fff;border-radius:99px;box-shadow:0 2px 8px #0000000f;height:42px}
.vp .shot .fav{left:14px;width:42px;color:#222}.vp .shot .fav[aria-pressed="true"]{color:var(--green-deep)}
.vp .shot .try{right:14px;padding:0 18px;font-size:.85rem;font-weight:500}
.meta{display:flex;justify-content:space-between;align-items:baseline;gap:8px;padding:16px 16px 0}
.vp .meta h2{font-family:'Source Serif 4',Georgia,serif;font-weight:500;font-size:1.4rem;margin:0}
.swatches{display:flex;gap:12px;padding:14px 16px}
.vp .swatches button{width:24px;height:24px;border-radius:50%}
.vp .swatches [aria-pressed="true"]{box-shadow:0 0 0 2px #fff,0 0 0 4px #444}
.vp .buy{display:block;width:calc(100% - 32px);margin:0 16px;padding:13px;border:1px solid #ddd;border-radius:99px;font-weight:600;color:#3d434a;transition:background .2s,border-color .2s,color .2s}
.vp .buy:focus-visible,.vp .buy:active{background:var(--green);border-color:var(--green);color:var(--green-ink)}
@media (hover:hover){.vp .buy:hover,.vp .shot button:not(.fav):hover{background:var(--green);border-color:var(--green);color:var(--green-ink)}}

.meta{flex-wrap:wrap}.meta b{white-space:nowrap;font-size:.9rem;margin-left:auto}
.side,.toolbar{display:none}
@media (min-width:900px){
  .vp main.shop{max-width:1360px;padding-left:40px;padding-right:40px}
  .shop .hero,.shop .chips:not(.active){display:none}
  .catalog.with-side{display:grid;grid-template-columns:280px minmax(0,1fr);gap:36px;align-items:start}
  .side{display:block;border-right:1px solid #eee;padding-right:28px}
  .vp .side h1{margin:8px 0 12px}.side p{font-size:.9rem;line-height:1.6;color:#555}.side .crumbs{font-size:.8rem}.side a{color:inherit;text-decoration:none}
  .side details{border-top:1px solid #e5e5e5;padding:18px 0;margin-top:14px}.side summary{font-weight:600;cursor:pointer}
  .vp .side label{display:flex;align-items:center;gap:10px;font-size:.9rem;color:#222;margin:14px 0 0;cursor:pointer}
  .vp .side input{display:inline;width:18px;height:18px;margin:0;padding:0;accent-color:#05655a}
  .side i{width:16px;height:16px;border-radius:50%}
  .toolbar{display:flex;align-items:center;gap:16px;margin-bottom:16px}.toolbar span{color:#666;border-left:1px solid #ddd;padding-left:16px}
  .toolbar select{margin-left:auto;font:inherit;border:0;background:#fff;cursor:pointer}
  .catalog .products{grid-template-columns:repeat(3,minmax(0,1fr));gap:40px 24px}
  .catalog .shot .try{padding:0 12px}
}

.checkout{position:fixed;inset:0;z-index:20;background:#fff;overflow-y:auto}
.view{display:flex;flex-direction:column;justify-content:center;align-items:center;min-height:36vh;padding:24px 10% 12px;background:#fff}
.view svg,.view img{width:100%;max-width:640px;max-height:60vh;object-fit:contain}
.view p{align-self:flex-start;font-family:'Source Serif 4',Georgia,serif;font-size:1.6rem}.view i{font-size:1rem;color:#666;margin-left:8px}
.steps{padding:0 22px 40px;width:100%;max-width:520px;margin:0 auto;text-align:center}
.progress{height:5px;background:#eee;margin:0 -22px}.progress span{display:block;height:100%;background:var(--green);transition:width .3s}
.stepbar{display:flex;justify-content:space-between;padding:12px 0}.vp .stepbar button{width:40px;height:40px;display:grid;place-items:center;font-size:1.2rem;color:var(--ink)}
.steps h2{margin-bottom:8px}
.vp .opt{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;text-align:left;margin-top:14px;padding:18px;border:1px solid #ddd;border-radius:14px}
.opt b{display:block}.opt small{color:#666}.opt strong{font-size:.85rem;white-space:nowrap}.opt em{font-style:normal;font-size:.7rem;background:#d5faf4;color:#05655a;border-radius:5px;padding:2px 8px}
.subtotal{display:flex;justify-content:space-between;gap:12px;border-top:1px solid #eee;margin-top:28px;padding-top:16px}
.view details{align-self:flex-start;font-size:.85rem;color:#555}.view summary{cursor:pointer;color:#05655a;font-weight:600}
.vp .opt:hover{border-color:var(--green);background:#e6fcf7}
.vp .skip{margin-top:22px;text-decoration:underline;color:var(--green-deep);font-weight:600}
.steps .meta,.steps .swatches{padding-left:0;padding-right:0;text-align:left}
.steps dl{display:grid;grid-template-columns:auto 1fr;gap:8px 16px;text-align:left;font-size:.9rem;margin-bottom:16px}.steps dt{color:#777}
.steps pre{white-space:pre-wrap;overflow-wrap:anywhere;text-align:left;font:inherit;font-size:.8rem;background:#f8f7f4;border-radius:12px;padding:14px;margin-top:6px}
.vp .steps .primary{margin:18px 0 10px;color:#06302a}
@media (min-width:900px){
  .checkout{display:grid;grid-template-columns:1.6fr 1fr;overflow:hidden}
  .view{padding:40px 6%}.view svg,.view img{margin:auto 0}
  .steps{overflow-y:auto;max-width:none;padding:0 48px 40px;margin:0;box-shadow:-8px 0 30px #0000000d}
  .progress{margin:0 -48px}
}

.vp main.shop .cart h1{font-family:'Source Serif 4',Georgia,serif;font-weight:500}
.cart{display:grid;gap:20px}
.vp .line{display:grid;grid-template-columns:90px minmax(0,1fr);gap:14px}
.thumb{align-self:start;border:1px solid #eee;border-radius:12px;padding:18px 6px}.thumb img{width:100%}
.line .meta{padding:0}
.lineacts{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:12px 0}
.vp .lineacts button:first-child,.vp .lineacts select{height:40px;min-width:40px;border:1px solid #999;border-radius:99px;background:#fff;display:grid;place-items:center;padding:0 10px;font:inherit}
.vp .lineacts .link{margin-left:auto;color:#05655a;font-weight:600}
.cart summary{cursor:pointer;color:var(--green-deep);font-weight:600;font-size:.9rem}
.cart dl div{margin-top:10px}.cart dt{font-weight:600;font-size:.85rem}.cart dd{display:flex;justify-content:space-between;gap:8px;font-size:.85rem}
.vp .addrx{display:flex;align-items:center;gap:10px;width:100%;margin-top:12px;padding:12px;border-radius:12px;background:#f6f6f4;font-weight:600}
.vp .care{display:flex;gap:10px;border-top:1px solid #eee;margin-top:14px;padding-top:12px;font-size:.85rem}.vp .care input{display:inline;width:20px;height:20px;margin:0;flex:none}
.summary{align-self:start}.summary>p{display:flex;justify-content:space-between;gap:12px;margin-bottom:8px}
.summary pre{white-space:pre-wrap;font:inherit;font-size:.8rem;margin-top:8px}
.vp .summary .primary{margin:14px 0 8px;color:#06302a}
@media (min-width:900px){.cart{grid-template-columns:minmax(0,1fr) 360px;gap:32px}.vp .line{grid-template-columns:160px minmax(0,1fr);padding:24px}.vp .summary{position:sticky;top:130px;margin-top:44px}}

.vp main.pay-page{max-width:640px}.pay .card h2{font-size:1.05rem;margin-bottom:6px}
.vp .bank{display:flex;align-items:center;gap:12px;border:1px solid #ddd;border-radius:12px;padding:14px;margin-top:10px;font-size:.95rem;color:var(--ink)}
.vp .bank input{display:inline;width:20px;height:20px;margin:0;padding:0;accent-color:#05655a}
@media (max-width:899px){.wide-only{display:none}.vp main.shop:has(.cart){padding-bottom:120px}}
.sum{display:flex;justify-content:space-between;gap:12px}
.vp .primary.wide{color:var(--green-ink)}

@media (min-width:900px){
  .vp nav:not(.fcol){display:none}
  .fgrid{grid-template-columns:1fr 1fr 2fr;padding:48px 20px}.help{grid-column:auto}
  .vp footer::after{display:none}
  .site{padding:18px 40px}
  .word{font-size:1.25rem}
  .tools{grid-column:auto}
  .links{display:flex;flex-wrap:wrap;gap:12px 22px;font-weight:500;font-size:.95rem}
  .links a[aria-current]{text-decoration:underline;text-underline-offset:6px}
  .links em{font-style:normal;font-size:.75rem;background:#d5faf4;color:#05655a;border-radius:5px;padding:3px 9px;margin-left:8px}
  .signin{display:flex!important;gap:8px;align-items:center;border:1px solid currentColor;border-radius:99px;padding:9px 20px}
  .vp main{padding-top:165px}
  .vp main.home{max-width:none;padding:0 0 60px}
  .panels{gap:0}.panel{border-radius:0;min-height:88vh;padding:150px 44px 56px}
  .home>:not(.panels){max-width:1120px;margin-left:auto;margin-right:auto;padding-left:20px;padding-right:20px}
}

.burger,.menu,.herotext{display:none}
@media (max-width:899px){
  .foot,.vp .perks{display:none}
  .vp .site{grid-template-columns:72px 1fr 72px;gap:4px}
  .vp .site .burger{display:flex;grid-column:1;grid-row:1;color:inherit}
  .vp .site .word{grid-column:2;grid-row:1;justify-self:center;font-size:1.6rem;font-weight:400;letter-spacing:.24em}
  .vp .site .tools{grid-column:3;grid-row:1}
  .vp .site .tools>*{display:none}
  .vp .site .tools>.cartlink.has,.vp .site .tools>.savedlink.has{display:flex}
  .menu{display:flex;flex-direction:column;position:absolute;top:100%;left:0;right:0;max-height:70vh;overflow-y:auto;background:#fff;color:var(--ink);padding:8px 22px 16px;box-shadow:0 12px 24px #0002}
  .vp .site .menu>*{padding:13px 0;text-align:left;font-size:1rem}
  .vp main{padding-top:calc(88px + env(safe-area-inset-top))}
  .vp main.home{display:flex;flex-direction:column;padding-top:0}
  .home>*{order:2;min-width:0}
  .home>.panels{order:0}.home>.title,.home>.rail{order:1}
  .home .panel.b,.home .panel.a>.pill,.shop .hero{display:none}
  .home .panel.a{min-height:76svh;padding:24px 16px;align-items:stretch}
  .herotext{display:flex;flex-direction:column;gap:18px;text-align:center}
  .vp .herotext h1{font-size:2rem}
  .herotext div{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .vp .herotext .pill{display:flex;align-items:center;justify-content:center;padding:14px 10px;font-size:.9rem;color:var(--ink)}
  .vp .herotext .pill.main{background:var(--green);color:var(--green-ink)}
}

.vp .tline{padding:16px}
.trow{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap}
.vp .thead h2{font-size:1.15rem;color:#05655a}.trow>b:last-child{margin-left:auto}
.tbody{grid-column:1/-1;min-width:0}
.tbody summary{cursor:pointer;font-weight:600;text-align:right}
.tbody dl>div{margin-top:14px}.tbody dt{font-weight:600}
.tbody dd{display:flex;justify-content:space-between;gap:12px}
.incl{list-style:none;margin-top:16px;font-size:.85rem;color:#05655a}
.vp .tline .care{display:grid;grid-template-columns:auto 1fr;gap:6px 10px;align-items:center;color:var(--ink)}
.care .trow{font-size:1rem}.care small{grid-column:1/-1;font-size:.85rem;color:#555}
@media (min-width:900px){.vp .tline{padding:24px}.tbody{grid-column:2}}

.help{text-align:center}.help p{font-size:.9rem;color:#4a4f55;line-height:1.6}
.hacts{display:flex;justify-content:center;gap:28px;margin:18px 0}
.vp .hacts>*{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:.85rem;color:#4a4f55;text-decoration:none}
.help .social{justify-content:center;gap:8px}.vp .help .social a{background:#05655a;color:#fff;border-radius:99px;padding:7px 14px;font-size:.78rem;font-weight:600;line-height:1.2;text-decoration:none;transition:background .15s}
.vp .help .social a:hover,.vp .help .social a:focus-visible{background:#0f4c43}
@media (min-width:900px){
  .vp .fgrid{grid-template-columns:repeat(4,minmax(0,1fr)) minmax(0,1.8fr)}
  .vp .help{grid-column:auto;border-left:1px solid #e5e5e5;padding:0 20px}
  .vp .wa.open{display:grid}
}

.favhead{text-align:center;padding:8px 0 24px}
.vp .favhead h1{font-family:'Source Serif 4',Georgia,serif;font-weight:500;font-size:2.2rem}
.favhead p{color:#4a4f55;margin-top:8px}
@media (min-width:900px){
  .favhead{padding:24px 0 72px}
  .vp .favhead h1{font-size:4rem}
  .favhead p{font-size:1.2rem;margin-top:16px}
}
.vp .deal{color:var(--green-deep);font-weight:600}

.mega{display:none}
@media (min-width:900px){
  .mega{display:flex;position:absolute;top:100%;left:0;right:0;background:#fff;color:var(--ink);border-top:1px solid #eee;min-height:300px;max-height:70vh;overflow-y:auto;box-shadow:0 18px 30px #0002;z-index:5}
  .mcol{display:flex;flex-direction:column;align-items:flex-start;gap:14px;padding:32px 40px;min-width:200px}
  .mcol p{color:#777}.vp .mega .mcol a{color:var(--ink);text-decoration:none;font-weight:500}
  .vp .mega .mcol a:hover{color:var(--green-deep);text-decoration:underline}
  .mpromo{margin-left:auto;width:32%;min-width:260px;background:#05655a;color:#fff;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:24px;padding:32px}
  .mpromo b{font-family:'Source Serif 4',Georgia,serif;font-weight:500;font-size:1.6rem;line-height:1.3}
  .vp .mega .mpromo a{background:#fff;color:var(--ink);border-radius:99px;padding:12px 24px;text-decoration:none;font-weight:600}
}

.scrim{display:none}
@media (min-width:900px){
  .scrim{display:block;position:absolute;top:100%;left:0;right:0;height:100vh;background:#0003;z-index:4}
  .vp .site .links a{transition:color .15s}
  .vp .site:not(.clear) .links a:hover{color:#6b7075}
  .vp .site .links a[aria-expanded="true"]{color:#05655a}
  .vp .mega .mcol a{display:inline-flex;align-items:center;gap:10px;transition:transform .2s,color .2s}
  .vp .mega .mcol a::after{content:"→";opacity:0;transition:opacity .2s}
  .vp .mega .mcol a:hover,.vp .mega .mcol a:focus-visible{color:var(--green-deep);text-decoration:none;transform:translateX(4px)}
  .vp .mega .mcol a:hover::after,.vp .mega .mcol a:focus-visible::after{opacity:1}
}

.account{background:#f9f8f5;box-shadow:0 0 0 100vmax #f9f8f5;clip-path:inset(0 -100vmax);max-width:920px;margin:0 auto;padding:28px 0 56px}
.ahead{display:flex;justify-content:space-between;align-items:center;gap:12px}
.vp .ahead h1{font-family:'Source Serif 4',Georgia,serif;font-weight:500;font-size:2.2rem}
.atabs{display:flex;gap:28px;overflow-x:auto;border-bottom:1px solid #ddd;margin:20px 0 24px}
.vp .atabs button{flex:none;padding:12px 0;border-bottom:2px solid transparent;color:#4a4f55;font-weight:500}
.vp .atabs button[aria-pressed="true"]{border-color:var(--green-deep);color:var(--green-deep)}
.vp .account h2{font-size:1.1rem;margin:28px 0 12px}
.abox{display:block;background:#fff;border-radius:16px;padding:22px;margin-bottom:16px;box-shadow:0 2px 10px #0000000d}
.abox label{display:block;margin-bottom:14px}.abox input{display:block;width:100%}
.row2{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px}
.vp .abtn{display:inline-block;border:1px solid #ccc;border-radius:99px;padding:12px 28px;font-weight:600;text-decoration:none;color:var(--ink);margin-top:8px}
.vp a.addbox{display:flex;align-items:center;gap:14px;text-decoration:none;color:var(--ink);font-weight:600}
.abox h3 em{font-style:normal;font-size:.75rem;background:#e6fcf7;color:#05655a;border-radius:6px;padding:4px 8px;margin-left:6px}
.abox table{width:100%;border-collapse:collapse;margin:16px 0;font-size:.9rem;table-layout:fixed}
.abox th,.abox td{border:1px solid #e3e3e3;padding:12px;text-align:left;font-weight:400;overflow-wrap:anywhere}
.abox th{background:#f9f8f5}

.vp .panel .dhead{max-width:11em;text-wrap:balance}
.home .panel.a>.dhead{display:none}
@media (min-width:900px){.home .panel.a>.dhead{display:block}}
/* Square heroes */
.vp .home .panel{aspect-ratio:1/1;min-height:0;min-width:0}
@media (min-width:900px){
  .vp .home .panel{padding:clamp(100px,11vw,150px) clamp(20px,3vw,44px) clamp(24px,3.5vw,56px);gap:clamp(10px,1.2vw,16px)}
  .vp .home .art{width:min(80%,34vw);min-height:0;padding-top:0}
  .vp .home .panel h1{font-size:clamp(1.5rem,2.6vw,2.8rem)}
}
/* Exam photo: darkened top and bottom so the header and headline stay readable */
.panel.b{position:relative;overflow:hidden;isolation:isolate}
.panel.b::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#00000073,transparent 30%,transparent 50%,#000000bf)}
/* Crops the thin dark edge that is part of the left hero photo */
.vp .panel.a .cover{transform:scale(1.03)}
.dicon{position:relative;display:flex}.dicon sup{position:absolute;top:-7px;right:-10px;min-width:17px;height:17px;line-height:17px;text-align:center;background:var(--green);color:var(--green-ink);border-radius:99px;padding:0 4px;font-size:.65rem;font-weight:600}
@media (max-width:899px){.vp .wa{display:none}}
.mmenu,.vp .mback{display:none}
@media (max-width:899px){
  .account .ahead,.account .atabs,.account .dhome{display:none}
  .account .mmenu{display:block}
  .vp .mback{display:flex;align-items:center;gap:6px;font-weight:600;padding:4px 0 18px}
  .vp .mmenu h1{font-size:1.4rem;margin-bottom:10px}
  .mmenu .abox p{color:#4a4f55;line-height:1.6}
  .vp .mmenu .mcta{display:block;width:100%;text-align:center;background:#05655a;color:#fff;border-radius:99px;padding:15px;margin-top:18px;font-weight:600;text-decoration:none}
  .vp .mmenu .row{border-bottom:1px solid #e4e4e0;padding:20px 4px;font-weight:500}
  .mmenu .signout{display:none!important}
  .vp .mmenu .msign{margin-top:18px}.vp .msign button{font-weight:700}
  .vp nav:not(.fcol){left:14px;right:14px;bottom:calc(10px + env(safe-area-inset-bottom));border-radius:99px;padding:5px;box-shadow:0 6px 24px #00000026;background:#fffffff2;z-index:5}
  .vp nav:not(.fcol) a{flex:1;padding:8px 2px;border-radius:99px;color:#3d434a}
  .vp nav:not(.fcol) a[aria-current]{background:#ececea;color:var(--green-deep)}
  .vp nav:not(.fcol) a[aria-current] svg{color:var(--green-deep)}
  .vp main:not(.home){padding-bottom:120px}
  .vp main.home{padding-bottom:100px}
}
.vp .empty .opt{display:block;width:100%;max-width:420px;padding:16px;border:1px solid #777;border-radius:99px;color:#111;font-weight:600;text-align:center;text-decoration:none}
.vp .empty .opt.text{border:0}
.vp .chips button:not([aria-pressed="true"]),.vp .shot .try{color:#111;-webkit-text-fill-color:#111}
.mhead,.mbar,.badge{display:none}
@media (max-width:899px){
  .vp:has(.mhead) .site{display:none}
  .vp main:has(.mhead){padding-top:env(safe-area-inset-top)}
  .vp .mhead{display:block;text-align:center}
  .mtop{display:flex;justify-content:space-between;padding:12px 0 18px}.vp .mtop a,.vp .mchat{color:#111}
  .vp .mhead h1{font-size:1.5rem;margin-bottom:10px}.vp .mhead p{line-height:1.6;margin:0 0 10px}
  .vp .mchat{font-weight:600;text-decoration:none}
  .mbar{display:flex;align-items:center;gap:10px;padding:22px 0 16px;border-bottom:1px solid #ddd}
  .mchips{display:flex;gap:10px;overflow-x:auto;flex:1;min-width:0}
  .vp .mchips button{flex:none;display:flex;align-items:center;gap:8px;white-space:nowrap;border:1px solid #ddd;border-radius:99px;padding:11px 18px;font-size:.9rem;font-weight:600;color:#111;-webkit-text-fill-color:#111}
  .vp .mchips button[aria-pressed="true"]{border-color:#111;background:#f4f4f2}
  .mchips b{background:#f0f0ee;border-radius:99px;padding:0 8px}
  .mviews{display:flex;gap:8px;border-left:1px solid #ddd;padding-left:10px}
  .vp .mviews button{padding:4px;color:#999}.vp .mviews button[aria-pressed="true"]{color:#111}
  .vp .toolbar{display:flex;justify-content:space-between;align-items:center;padding:16px 0}
  .vp .toolbar>button{display:none}.vp .toolbar select{border:0;background:transparent;font:inherit;font-weight:600;color:#111;width:auto}
  .vp .side.open{display:block;padding:8px 0;border-bottom:1px solid #ddd}
  .side.open>h1,.side.open>p{display:none}
  .side.open label{display:flex;align-items:center;gap:10px;margin-top:12px}.vp .side.open input{width:18px;height:18px;margin:0}
  .side.open i{width:16px;height:16px;border-radius:50%}.side.open details{padding:8px 0}
  .catalog .muted{display:none}
  .vp .catalog .product{border:0;padding:0;background:transparent;box-shadow:none}
  .vp .catalog .shot{background:#f9f8f5}
  .vp .catalog .meta h2{font-family:'Source Serif 4',Georgia,serif;font-weight:500;font-size:1.7rem}
  .badge{display:block;position:absolute;top:16px;left:16px;background:#05655a;color:#fff;border-radius:6px;padding:6px 12px;font-size:.8rem}
  .vp .catalog .products.two{grid-template-columns:1fr 1fr;gap:28px 10px}
  .products.two .try,.products.two .buy,.products.two .badge{display:none}
  .vp .catalog .products.two .meta{flex-direction:column;align-items:flex-start}.vp .catalog .products.two .meta h2{font-size:1.2rem}
}
.vp .shut{display:none}
@keyframes vpfade{from{opacity:0}}
@keyframes vpup{from{transform:translateY(100%)}}
@keyframes vpdown{to{transform:translateY(100%)}}
@media (max-width:899px){
  .vp main{animation:vpfade .25s ease}.vp main:has(.sheet){animation:none}
  .vp nav:not(.fcol)::before{content:"";position:absolute;top:5px;bottom:5px;left:5px;width:calc((100% - 10px)/5);border-radius:99px;background:#ececea;transform:translateX(calc(var(--i)*100%));transition:transform .35s cubic-bezier(.3,1.25,.5,1)}
  .vp nav:not(.fcol) a{position:relative;transition:color .25s,transform .15s}
  .vp nav:not(.fcol) a[aria-current]{background:transparent}
  .vp nav:not(.fcol) a:active{transform:scale(1.15)}
  .vp .site .menu{display:flex;height:calc(100dvh - 70px);max-height:none;background:#f9f8f5;box-shadow:none;padding-bottom:110px;transform:translateY(100%);visibility:hidden;transition:transform .35s ease,visibility .35s}
  .vp .site .menu.open{transform:none;visibility:visible}
  .vp .sheet{position:fixed;inset:0;z-index:6;overflow-y:auto;background:#fff;padding:calc(14px + env(safe-area-inset-top)) 20px 40px;animation:vpup .35s ease}
  .vp .sheet.closing{animation:vpdown .3s ease forwards}
  .vp .shut{display:block}
}
@media (prefers-reduced-motion:reduce){.vp *,.vp *::before{animation:none!important;transition:none!important}}
.word .plus{font-style:normal;position:relative;top:-.07em} /* centers + on the capital letters */
@media (max-width:899px){
  .vp .site .menu{position:fixed;inset:0;height:auto;z-index:6;padding:calc(20px + env(safe-area-inset-top)) 24px 40px}
  .vp:has(.menu.open) nav:not(.fcol){display:none}
  .vp .site .menu>.mtitle{display:flex;justify-content:space-between;align-items:center;font-size:.9rem;font-weight:600;color:#3d434a}
  .vp .site .menu>.mcat{font-family:'Source Serif 4',Georgia,serif;font-size:1.7rem;font-weight:500;color:#111;text-decoration:none;padding:14px 0}
  .vp .site .menu>hr{border:0;border-top:1px solid #ddd;padding:0;margin:14px 0}
  .vp .site .menu>.mlink{display:flex;align-items:center;gap:16px;color:var(--green-deep);font-weight:600;text-decoration:none}
}
.sources{padding-left:18px}
.vp .opt.pick{position:relative;font-size:1rem;color:var(--ink);cursor:pointer}
.vp .opt.pick input{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:0;opacity:0;cursor:pointer}
.opt.pick:focus-within{outline:3px solid #0a8f75;outline-offset:2px}
.rxphoto{display:flex;align-items:center;gap:12px;margin:12px 0}.rxphoto img{width:72px;height:72px;object-fit:cover;border-radius:12px}.rxphoto p{font-size:.85rem}
/* iPhone browsers color unstyled buttons blue */
:where(.vp) button,:where(.vp) select{color:inherit;-webkit-text-fill-color:currentColor}
`;