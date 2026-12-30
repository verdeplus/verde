import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Home, ShoppingBag, BriefcaseMedical, User, Eye, Plus, MessageCircle, ChevronLeft, ChevronRight, Info, Star, Globe, Gavel, Headset, CircleHelp, LogOut, Search, Heart, ScanFace, ShoppingCart, Trash2, Menu, X, Settings, ArrowLeft, Gift, Cable, Glasses, SprayCan, ShieldCheck, SlidersHorizontal, Rows3, LayoutGrid, Share, Palette, BookOpen, MapPin, Droplet, Grid3x3 } from "lucide-react";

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
    accessories: "Accessories", accS: "Cases, cleaning and cords for your glasses.", smart: "Smartglasses", smartS: "Eyewear with built-in technology.", byNumber: "Number",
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
    accessories: "Accesorios", accS: "Estuches, limpieza y cordones para tus lentes.", smart: "Lentes inteligentes", smartS: "Lentes con tecnología integrada.", byNumber: "Número",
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

const TABS = [["home", Home], ["shop", ShoppingBag], ["services", BriefcaseMedical], ["profile", User], ["bag", ShoppingCart]];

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
          {[[Eye, t.rx, "rx"], [ShoppingBag, L("Orders", "Pedidos"), "orders"], [Heart, t.saved, "fav"], [Home, L("Addresses", "Direcciones"), "address"], [Info, L("Payments", "Pagos"), "pay"], [BriefcaseMedical, t.exams, ""]].map(([Icon, label, id]) => (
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
// Sample accessories: replace with your real items
const ACCESSORIES = [["case", "Glasses case", "Estuche", Glasses], ["clean", "Cleaning kit", "Kit de limpieza", SprayCan], ["cord", "Eyewear cord", "Cordón para lentes", Cable]];
const GIFT_CARD = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wgARCAI7A34DASIAAhEBAxEB/8QAHAAAAQUBAQEAAAAAAAAAAAAAAAEDBAUGAgcI/8QAGgEAAgMBAQAAAAAAAAAAAAAAAAECAwQFBv/aAAwDAQACEAMQAAAB9Sgp5iq5GVvVjmpnrNojEHI7TixllCZ3CeB8R5pof6FG5mKFTE0DQZ9LKuJIKDuuLAw9KutKx9rqk5104Zq5mV1Vt3IzTNV+tjZRxxn0lkmrFWEyJfmRFecdhpuK7F38/Rx3tXFkPs72F+F49C88H1YxvQYz8lh3EDRht9G0ZtDyVcofEurlhYdKlGoK6wtyqsfoXdLd1N1TcqKl1Nk7UFV965QzsvTldsP5OtYKhRT0IoAACKgoEKVDv0STnoaNvjIaS4raDTkjoRx08r0lmNFElQpyCRuklXYbBGZUJN8vNJmhzPMn6i7gt1fPyrLuuWc6fYZi8puch2SQsY74HHpmeCzzWjqLIRO4nNlVw9R9tXSUiBdt04O3j14n0IgtWkB7ndfifCt4zw+tzO6uz5C6zOmcUm1lTC3Y94iRCewby7aehqa3nVhXhU05JTDbqk09sKqvRzvvNLKFunxD7Lr6n1tbOtiyqrGdLkPYvU35TQSnIT675eo1cc00q7PLfp7FriBcwbKptTJgyj1JjrONi7TJTfetV1tRrj9yYOXuXPUSTRT0vKRTg0oOcJCk4z/LF10uNGdBruQjcc6RyQUDkUGKncs/I4tmJvpK+zHZJmm7ct31xJhOM62Ai9IhdbkByzfQxs50mLOiRsvirts+hXI/UWxzLWQy5HkCdor8DHrfZ++g561hZlNBa1tei1taC6p3J5p6R5xdik2FLKlnuLmiu8HRzOyyOrDG6bPamUcbpK2ZZVP7qolV2ocxYntouPblC+pG02c9dpitsWaTHaTzqrc4+07fzFkxNhC3LUHpHm8ocbXF7pRfj09BCzfO1tzToRqKjXbOf1c66vmyyllO2bINV8Qy7mzBpCj09dqXEKBn13NQxIsqWw7rcnZdl9R6N9i5T9xjZtwG25DEiM5d2kSuI21dKmKFa820iQZZNGPStQLKOjjqTFlDtG+ZVOx67P25nGLLUaOZT2kispvmUdPsJ1rxMyUZWcx2PGQo4pZ5h9dvPbnQ5acN7uKndcU1tRpfRW4TmccvhEeegseUvY3wMlNLVX2qMSHa1yNKn0HzvdY+E223i7Bzps3Kz6om2x2tz68xrMrqoWUz7ctSpbHjmdfU2G1Cy5hV0hKFU65Ls+R6s423BGkOvItb9KrP1c9b5NrRzNbk0HDq6pLFwNVJ7zbeHlzld1q/Ffsqw25yGvlVzktbjR6fJs2U4VhfOooub9sKixq1vzauyycunTMmw9FC2M1W2+boxJtfNq2svQLZWNtQbtRqe8yxp5zjHUTXytdnrKqy9HiyhPbMPcOU2KVo8LLzbJlTos04xtHLtrMytVWZTuKVNRbQ9Z91mfVWRarUXUWVdZ5ym6+VxqMs5Jaf24GA7cXoklIzj1ls8TjWM7vPthJIlwtg285irV1AWc54/iLxp5q9JxbmZmVgP0PqJlc3R0+Yu62zHGs+HLMzc2rSuzrRZq4o1Mzq2ZVcrEiNGb0nqCpWHNc0nxF08O/NUEFrZzbFms5lGyhNDSoDgAAlzTPRn6IvHWPo9ZDU46ym+luU6dfqMIl1FzScvSqu9HoLenpea0WmyduPSWkXdw0+W0fpfmbpb6LSebTQzH59uwmZ2BbTruWaWq6ff+d6mUc/bUfFmfZY7d5CjVERzu+u8qnuc296LANnL6ReWnSNc13aWVDOd15dXLzrjNTL968OqusJPjPRYjQ9JZfd0egsztYvU5SUdpV2WfhYrrburFXy4fIWFm5eUdGHTctq2gk2fc6q3h6qcdhOx2zz6a5xmIqbbJ31zKzJR9dzOrDaqzy7TlP11bimTa+yC0ZpQbjti4OLCrGEWrtJ1F6erfo6dO8w28wVOjcZqRo6rvPrita6XGsK4SUFQJQAAAABFBAA3UHMNVaLypZWdMyIg0ANHSdDk7DDlV/qMXzl2rT6Tnckkoucol+J3XZfmq5rkLaFBWtjktbjcu1bWqevyyq60q05Ojyk6NkJHmLKkvaJYXuNXfdd9Al/JaqdBU1cJ3tEyunHrclqMxn1zJvDl+XmDzCYs+FxGfoT0GXye9mKdHOt53Y5fV56nVy6zI04K+BaVpL0nvCa/J2smPQdGCwizKpqD1ySzSNRWLVri2+XmvNc9tzKNDXbXal1ldZU2U04GjIqlwD2dmxG+TrgQioByqJiAGpzit06edjjgWkzWqy0bBA04gAAAAEAFQAAFQAUAAAABB1yB2vPQ1QGdCKJBUAAAVOgUUI39AhXagpOt+OISVBGneEVCIo5Iqg0URNQAROkC7rW73Nvq2Wm9GSYkVQbm8aijXIiToeXbR3Asd06JJiSz1Ept3o+dbsYd5g6lND01RGVvnrG2vliGNVEvxZSVplRKxXfE86KEs48yBcWWV6ru1vFRZ1aMwjrenEACAATnrlsRBMRUARQEAEAMF5VMBGlBAFQBUVAUQAVAFEUAABFAAEAAHXKgq8gdnADg2N9nIjs4VrpeQHE4A6TkGpyI6EA6XlWHXHYxQBEVE1BAUQG7qKJqu6yr4EmFyTo0+F1m9Tt5+hoYTzVejkkxoaJUafXzzkO6odnBl3FdY4uiIpm2S8/dZvq8t7jlvVy6lqTGlUAJCoMUQAABRFAAQAAAgIi8toLyAgIAAARgAAAAAAAAAAAAAAAAqAAAAAKAAAgAAAAAAAYAJgDAAAAAABUEKIAvXHbfSp0NeV5BRFBUEQoA0EQaqiibv6HR5uk/wAOu5OwljVXFVzJGUJFfNiJy6S0jacPc2PNpvVWeaZyIUkdGeciyu35ivhToUoIAkAAAoIKAioAogAAAHIIIjkIAgAABAiowFQAAAAAAAAAAAAQAMAAAAFRAqDFEAUAEUAAEADARRgAAiggAKAACAoiiFQH3032NRFGAgKioNQE+QBKAHOhz1xRvtF475/oU74mo4elM1xZj2EKTTm3S11jicKSuKtcUEVRycpa3r+VlQnmbMwAAigAAAAICggAAcDXlAAAaAAACAAAGCKgAAAAAAAAAAgAYAAAgABRFBAGAAKIAAAoAAijAAAQBUAAUQAAAAAAANe+OxioowXkFATAUOU6QAAXLzIpa6TCveT6SqZ0HVV9ROSPEkIIlG74NOidxD6cWUtWgh9KkZGWm1+zhRwNfEAAAAAABFAERi8nIxAQIqAADAAABAAAAIKgADAAAAAAQAAAMAAAEAo0VAFQABUAVFBFAAAAAYigAAIKgKAJFEBQAAAABr1z0NV56GB0jkBtRBJOeuRrNhauE8ollXShI0MLVYO3XdSWcfR7ltsIl88toh9sP6hvtl2zN25xzRvmsNOMZ4mMDz1Xr8nv83yBfywAAFYic8Dc55EKgDABIAAAMAEAAAgAKwRUBQAQUBBQEFAQUBBQSKAIoAADQUBBQEFAAAAEADAAAAYAAioAogKAAAAAAAB3x0M74dBFFS4XpG5kays6dGUTSUk64+gztkna57TwKr1k8uY/QpftxaJMz6LQAy61LI0EuC50eQ/xy1Gc8bey9dtxK8qsOctNvpuc81Fv5ynaaeOcuNg4i8gzx3wpAAwAAAQIDABAAAqAigwAAFBIAAAAAACggKCCgIAMAEAACoAAAAMAAAABQQAAAAAAAAAAAYAIRQYAB1yqO+0UQCggDOr/AD6wnqeK+fn2UkHWUdlV5xFn06Iz7PefsSq9/RtUlxNdjJUVJGJEe3+ba7NFVozrzApd5awqbaAWdbngye2yKovDi5x0gdcOcAzwqKQAMAEIqAAAAoAAAgAKjAUAAEAAAAAAAAAAAAAAAAAAiooCKAIoCCgAAAAIKgwUBFAEFAQUBBUAAAUBiKAgohzpp0SggKiowHpcZVsicRsfmU0OFku6o7OM3nY2uz9TL63KX7qi2FT2pX4pHbhpMY3eckc3OequH4F3KLeP9BzalVbmB0LPRJmrnVS2b2ehZDh896MXXC8NRwFIAGIqCAAAAUAAJI4xsKknSgrrQWYEI2FErKwTVEcumzUnizacixpo824iy9OPGmz5Txxqc64sAEAs9CWYs2QpY01VA4RBFIAPDZNmK3FrswMYbOiI1IqOsBQQVAABgAAAAAAAwBA42MeG+0lBRdWNYinp+8m5VfpDPcqV/HpJzWmvq+Jn6cW5p7pKHDs6kjsai3yK0V5HOh59yzi3tOjLaPOaYXNXYpk6LufsqTVi0tNTpOrhpUszvrcVdWhhntq7PyAmIqCAAAAFRQAAFQH7xCze/XR+e0tqh87r0jzb3g0SvDfUfHyXHufh/uIrNM15ErvoFfn/AJdXrvkHSOjQ+x+NeyR1snlmUcPoSu8n9qV3g8L0Dz54Nd6v5P6ytqHkObcPoJrxD0pTocF9C+TunJWNfYvP7oh5jHpenHz8rz/QHmuJbKxAecnwbclvMj6/5stmERUeAAAAGAAioowBACgKDO+uOhK51KjbFizYbJFtRya53xS3lWgl2TlWyMzKiqVhStSSGmx+vxxOtWRa7eLCtqqzp0Z3SZnRSjy/wxh6bj2XZ2c/XpkGXHWYzgtoLN6mhZf5vrhoAsoQAAAFEAUAAABRBWnuHz37CbKLzv3fw0hofX8pfrT5nk15lgX3Pwv3RaKzyX39Fd4Evvg6/n3jX5Iy6H2Pxz2NbfI8v7o04eR+4Mxy3EYCfAMOv9W8n9YWzxzOaTOSxi8KQ92rot7HpeEzq20fP9z819LRdLwI99Hn8BZ+hPDSqslxvSivCWXsQazAegIrvC+fdqp5/D1VHjQAYAAAAAg656AAYtrVdKenzYRs0lSRozig5ZRzr+HM25OZ1hVfn7OxYVs2jlCnPzHaSobtKuzvw013m9K40tnzIjNnqQlGqph3vV2bHQthjb83YnUqrSNDuaNVI3Og20AJKAAAAAAAAAqAKCAazJuOf0F5d6M7Hod4Te+HldWiksB7p4X7mtTHn208hHqDMIZ58BFcND7J457FHdlNV5Lft3Hk/vfkhDMIgYtd6x5R6uuh45nNHnHjEXVtbyRbYGPQ85nwZ8ud7ritp5fHoRDLK8OpzbXLiugzqhupvnVsrvbsrqfNVrWLjkliUQKgAAAYAAAgDoAToDttR7PJcLGyznZ2Qpx728t4bGOkfz7pFNdpC3Ipr68oo58qI67Ckl8Mp7jPaPVy6d6xjJ1Eq0eCqlSUz7MnXuM7Oaijkoy4ekz1HQRl4uyxxzh1oioVgAAAAAAAAKCKACoM9J3nhnqS3ceP6fMGdEUdJ7n4Z6utOiz05FphJOUWd899N8xeXQey+Jeml2FzF3n3l9ps/FfU1s8trfS/MjJrfWfHfRDU3Dnop86HL5sWz8cb4lkSwr5ZD3ujbWPRr1nhGvym6xzrxQqPCW1SpL3jzzFIrxAedRFGAAAAAAHfQuXFEk47ZGog5d98uCmb6pu8vY5Zc5q19TeHIWDLwp5Pq9iRvrpHGgdcCVJJU+fWqVe7zr0iHy1aPUSRsvmY8Ku+jCRpxMWdfoc/R7z2gztW1OuV0c3lOxkYCeERQSKAAKHKgCKAAAAIwVAFEUAAQCAogPoRUAI0qCj56RA6QBCoD6OVEIqDUQBUAQqA+kRBdIgNQAAAAQFQAUAAAAEBQAOkfEgoIASRp7kk0vfTkltU3sLdY4tXl7VrJ8w5syerc+bbSvVa9UnELLXlqBDVH0eeuI2TBUnRmnmJtmBrqqvmmMPvfOrKthDn5TNe3Nl6GynHXFjDo6kbO3FPqwdKLdjQFJR+eubMIKEEFQAVABQaACAAAAQUYAgKICVABQUETVOK3IrZy3GiOtyGETVVgU5vqZTzS8qVdJr+izHK/wBOuKmtyQxdW6rMgkzQkcia2sClOkdYIDVAAAAABRFAAAAAVOkd98hHoRQABAAwRAXW5DXQ2aV+NIx9zy9yzrtvAWaw2Gwxs6vjb16P5r6PXoq+8BPjf6WldY599WsCarMnZU/ezj6vBeledqWrgVtaV6WPV3VFjstzjJ1qCl3kHVhyz227sjge90zOvGM7frTzMAnoUMhiC4qiKcqokFQXIAAigigAgAAMAAABD7APWQ7mlVxLf5DIekedasGc010VbPHa7IkubKveI2tFuqQtz+szu3CPitnThfx2uiefu85riOI2dXYEcggOoAAAAAAAABQAECoArnDojjpA6VFIgAASFOSxqneZ28Hd81vQ5vpkmluMvbr85pMnZlgpf1N2BuNKelRXegec3cdOfsIehsoTcZSLj7NHtcNoLKG63W5Fraw64hZpHvP4sq9uzn73Frkcd3dWpqXcU/T5uSz0/NX8r0PUYrdw10sLZZmrVEQTRzmquwzRXTqgViAHIqCAAAQAVGAAAAgAAAfdhWA+n4qi7cZA5UEPMKNqIEZEmuUkPMoJH2Qb3HAKU7AAnwBBqgogAAAAAAAFAQAAAB07x01z0nQCgogIAqA9XYZDW8j0TmW07ELMtuMxoOtybDz7bMDyRpmbMtC3cUwplQ9bxnAnRYMo7fEXlDXpsVtc8rd/lLSdn31Boqy3PxdZrhG4ZrLijbTcXFTktt7HIu3Uzque5pxvW+ZjVX2kBhKbFzllA2cyl465184AaDpA4RUQAAgAADAAAAAAQAAAMBQQAFQBAAwAQCAoAAAAAAijAAAAAAEVAURQAAAUAAABDyCCXpOhCKggAYCAWNZNjbrHmX+b3eui32Y6qJYsX5cM5KHVD61zQZHqxqCNpSzHo2Vrjbkob7EbvOYu/XsbPqdGB73cmdWH0ulbq0dKnNOtznpRU7F3S5Z8nHVbEUBABEGdxOvNVehoOvwOVFuyooEeOO+CQCDUQAAAVAABgAIAABRiKIQVGAAAAAAAAAAgAAAEUAAAAAAAAAAAABiooAAC89h0nQjsSUlFAaAARUQbuyr7B3pLTtTXTZibCyIc6WUcpltny4ZF6xiEeG2YQkmQ2QlRLimT30CviZuxd1MB2zLw1aXQVG1jSs/Q7SlgOGs7wlo4aitjY+K1K43qNexMl1GWo6hTcm7lFITq6XRUXR5EBFN/HQUDhp9slwKgwAAAAAABgAAACgIBAABgAAKiABgAAAJFAAAAABAAVFAAGAAAAAAKigAqAQY6tpxVbB2mH3dGrCvx9JoyVUKdCceekmyjr16V6Fdas4zrFRXDq5pbeN1RxJradmepdtSJVDj0y3JVt6CsHCtah6ebS3zTvP8ATd8jUZdR6Fq/DrMroMnKl0VNXHl7imfy9jFvx9JZkynPM23K1JTpO6l1lnx+/wA898VXsZ7S0G3m1QqdLhkhnaUaslGkMXZ0ToceEcGNcvoEcf5JNDiBwKgCiAqKAgqIBUAFRgAAAAAAAAAAAIAGgoAAAAAoAgoCAAKigKgAdqpObHC7fNsx27yGiRktjk9DKGYvoc9qoegSbs22TjiV8jtjpNWiDn2z7ahTN17GvOq9Ay9EnjdzukZnVkknQdvE74tatx9HCDzfUNZSNL3+fdvKPSKXed0ubR01IjW4vQKG6w2brJIr7C7nsp0+488K5GT90w5yu09FtK6FzFNfV12ag4tpu3mTZ3UPn9fEKJ2vMKAIAYAIEUbTnpRto5yNtO+RoAAAgAARRiKAIKCQUBBQEFAQUBAUEABUUABQQVAVFBoCggAgEDrW5Ba77NmZTIs4sV2dTgWgV7Gkkw0ZM1GUnVrnc7p46O+QwehIkphRak1k+zE/1Lm5+rWVehzdvMmS4FzCyJXW0CMokO2m35ZOakk7crPg22zhMaPPXFWuxzGpysZyoc2vvwxzu3U24rLyH7Jq6zbIciDWZtUp6ps782iZ7lY+tUClMmZfMyS4yenwO3mciSejxo3ez0FG/Aydp52Sr0NVbz8sXdI1x1J6bicg1ygD5FQABAAwAAAAAAABQAEAAAFAEgoCCoNRAAXoOVkSBQFtFCoLVAqkt2wrEksAhzro202l4y1evXQoFbKN/feZWVej0nzH0agq0xLRt2nd0IVaU56dcadbGr1+e060dnh6RS3FRZn4u6G8AqJ1RZXbzIk2jdl9Th95tyYCzkQtHM66kRXG4pO21ZKr58gg7UT+4tydWcV6ICymrsorHbXdxU6LF0JFpU2+Xq0bMKCWaCZkWpV6avh2bgzqotldDhBhWVGEeTd55hNVmJVdypDKkzbZx5x54JMlFO+RIioAIoBZ1yfIIxS+ok0FRxFQBUAAXsGx3kOBUAO/R4Weano8aNmAkainspa6dV1qc9DTnQWMNWQmW1eptQpd4pZV3aTYTxdjeZWOnHXdbO1cpyM5XA2828penU11Ucz06NuNqXSw3Z5X7qtu6NUPM7LKW82JY08u7Jb1VpX0aoN5R3M6ole93dRZyEXmdrE6TNv9rz2wxeyyNO+x6jO3c+xz9ikbXq6Rw64nVzTsXrQ3Vd+Ekb5qq/FWlrT0WyDPW0LLKyqZVWmopLzIa6oXTkjfxItq8Jv22aWjf6PiH6uFtQk+Tp5dP1okhozxo1RmrjuvnVKrULciog4CdA3GdVlIz12f0+brnB00PUBnM+41ZX0J1KHLstxph07DpUUXPDyjiczUFxvsHsKNdl3Gdy7UrbXiUcI3o81s517pW4mTuUuchXOvlSIcyFKqq5cRP0ahdYo2Q9XkLSzPSyNBl5Ja15qVayOd9Vp5zt1Aw+gldo5Xe1Fu0s5tTb0Dd3P11ZBnYujStWVbt5ts229XbV21PZTqhWlTfxm9WPVFd1Q9Gk9PjctOyVNqxppqHZa1MZcWHKSjNrW+lOxlUwnbx69oJHEbmdUjU0eh5vWcWbAy9Gtx2zzm7I1ZNps5DkXvgIsaRJVtu93Y4etS1F1l7IMtPsbuKOP2LXFlAj591vT29VTsgIqbuDa1uiroT0OZvWK7LPK6aqTv8/KysouJMubKc2/d1DO5Lb4++5UrD3K3uWxbmSM6s6ISTGLM7NxW8kNvIpX8PXnyK+InOxuusbc2au3uVd5pbSKzZz+a2dVyq775cT1tZpclXfyoW4plvnCF949nFVmqj0N5m6fQ/OydeBZP9Qr57VtVxc1oY1mbOTX67bzLqCzMqur50PuymJYQO2lvK5mu0ksW4YnpvrdzuURBl9BcjOBxZauvThpdjTTosFithNbh9uDzXPLSPsWKlbT1TiehuK2ygWNjN6ePOGTdsq/dzozL786Il9zbUa16VI5qah02enoLBt7TzXIbkdqALZV7I1W+zKieRN2qsroslsIzzV/nNKnGgOzWUOmg1Iaugp5U6+HOlspFEZZV8/jJ1W5nEGVdk3WBKx6jsVapjkXqNky3zkkr0JVXFOijNBniy/ad4swu4mbbWSwTfo8PRhxO07gI5r3WLcQjiOHIt8Og6lQQvX49vVvlvwnuX23Eqq51aKFRcyqvimfjKyitOIq495D1Y2ojb1tCpw44vxSbGyc5Us06YdX6x5tv58BbqEQmV3LhF5+tfU+2ZwGlmYaxzdTRQ2e4XtDiSqfs6S5q1yK23rctlnXusC7sYzMoyauc5oy03Vvy4Qh9mWYQCDVNfsF+bSzh3VxOJTsotXC2FGilzm4yN+Di9k5Vx0tRqsdF3EWxgMikxlqwm5ttPWwaBZ1vshZSs+BMr1Psw51OyETWLsDPTklTai98SrWVDmQuj7HJ7yEotVoec26HTxbuOm0aiWk8Xnmlt2pSzVVYTdXNnWCM5tlVnNhkNOJeue7c/fWiilkysauiVZb984eqidJbRzwvPL67EaeEaRnQ8X5qFLpu2mnLfmUKpmyg20x0clOLblu/m2UulNPa3INi1qqwUH0WihT5g7wW5X+ZsQJbenYqtpWo3VlXfKKPg6uI2287jrn+i7a7YqrWyrVlVbdUj8L7QRboonaSXPD3JXEjOx54wCWcb7CTDvaJiopDiHORrO2ud2dsMrY0tzKulkTZo6uw6jxnPfzDRHS0sLq6jjsalB1U6BDoErrCqbjagkFHHlVBzLXOFOzb8Q7PLuSr1CRshxrSonnnqonRXBw4c8SG2MYvV5TRkRFLsvWgzyktg3WWqv7UIXCLzXajTree8FOf00OuRI3xW35ZMSFJ2YElSplN7UC0iU6npy6PRWkrh3dl/8QANRAAAQQCAQIEAwcFAQADAQAAAgABAwQFERIQExQgITEGIjIVFiMwMzQ1JEBBUGAlNkJDRP/aAAgBAQABBQJWbcVSO/nLVl9E7tEaaua8Ka8Ma8OS8MaarIuxIy4v10tJwYk9ZkUZB5cYG5MiGpca7tZltR9w8eMgyAURRVZplFjAZR14o+p2oIlNkydETm/kxWP7LLOSMUweyigknc4zjfoOPnJrLakVGozszbWunja+xJj6e3lJuQpvRDZMF44k19NdjXfidSSgTV/p/IsfQIOa8NIvDSLsSMnjNk7ebS4rXk+ZadcXXB1wWkJvG9XLuziTEyt246cFixJdm5my/AlT0YnXgBT0iZFDIHVl3TZDYJd4l3VyjX4a4Cu06dnR12dOLi/TFt+Dk23DjW3ZygfMMpxPLPGBTTTRN9qmnykqLI2HX9TYTY+dfZs6fHWEVScU7OPQHZjExka3djpxnIUsjOtbVaDw8M0QzRqqHcs7WUNjuwRd6UQUlmGFPlK7KG3FYUuNiN6lVqrMnXdIJFJLwcZGPpI2j8jM5IIJNFAQNWf8mw6EnBeJkXipF4o14qReJkRGmPfXbLa5LkuS5LkvGW5SEMgaGEmTNpaTk3XH3CrGz7WeuPatNtnr2OScBNPGYJzdnDtOuYJ2CRFUfR/I/cZbZ2Z0Jb67ZdwV4lmXjRUlgJB6Yp27GRf+mxX13w5Vldi51a1ySs/hILbNQgBwihDrvSKxECPJwgpshJM3QLU8aMnkJBtUuDWPdXrPh4kBvEcuWm4OTmVGaOA7F6adNUnJR42Z1Wqx1ujMtpnUkbGmbQzBzQvxdvVSPs2baGuRJqsYpnqxp7sbLxhEnI5HjfhI3ndSlyIShdnrgSKAxW/y9LivRbdaR24QTGbre0wJ32taQrEWecfqxdvY+yrzdwXf092eqJLuyQppebfiIwYxkoIhcHTETLkX5OLPRZF/wcSrLf08I85CZiRDxKLk2OCxFdGaucBtFK6arZdeBsOnpWGTxmPTfWOMppI8JCzZCmFMvdRXp4mllOYulh/mVSp4h4owhb1WkyH1d3WV32qkvdhnsnHNFI0gqcNIJdRLk65v1jhklUdQRTzADEXJ4ZOTb6ey2tramlQQcxkjKNbdk1g2XeE1oHT+bS11d2FpMhACkyxOo4rN5RQR127builZjfbMOgf3f/Im4p22ope2U8WnjN4jF+TB7A/rtHX9WskC5uSbuooWlGeicPV+gCUhQ4SzIo8LVBQ1q8b5Ot4mqq0nbnyLrE+9n0r0W3bL3uNxswtxrzR9uXHzFJFJc7JDcrkmMXW1tSV4ZVLjQUkTxEsLVYQWem+aP26Q15J1YjOsn9elMONZHNHGopI5Wda4Mpo2njrwNXjuR+lI9GjHY+SKA5lHUjjUlwBUk8kqhEjRiMQt7jMhPa2n9U5MKOfaEXJCZRvHMMjSVmdOOlEHMnAGXbiXYRRkHXXXkppxhGeYpyCMpCr44I16kiOOATty3TigGtHIQwhU5SL28jqAmJij+atLwdvd/lkd/nL6eLSD2jhUU4mnkXddT1GlT/K4AUp1sGzMWUqU2LM2ZHiuW2UMzTK7McFPoUjzFjX42LvpVofvDWQ/dOOhyMepcc34YSNs8fMz+FsCuVmNPZmdczfyYzIROFm3FUjlkKxKPXFjqtl42koJ1F+jbyHBxY5ZKNXwwB6KxYeKWy7jBjrJDK6IeYRTFDPy0rdhoYORMmmkZBPM5Q+HhF8nGTHMcjqGApiMgqB3HN4Y9MT8z9lyNm5m6dtLsbAS4OYNIPLSjtOK/CsDIBQqS2wxyZMyccjOo8nIKjt17CeP0W17qe8EKOQpSq0jsKOEIB91ZvR10RzXJatca0furdh7U3BowsPwg166Qe5Mv8yj3RIdqGxxRfO0ntvagL5A+qSAZHaQo32S3Iix/jkR1cNFZuTW3jqk6jAY2lstGI2pWln1bx3BMLJxdRmUZ3zYqdc+Fh1b+a0TLJj8tIdVrwcZqkhSQ+MKI47AyJwE0ePgNS46UE/o/TSZtrHVGmKxw8O78Wx2UgjDJ5aOWLpLe/pauPKwoK0ddmbbk6mr995B5ND8sxJ/a6Ors84wjNYKc+nN1tNsVFaUETzudgYBd+T1Ye4VmTiq47RvyOb5Y4v1LI6KsSsR8XGbtPYZijO25IbEgHXuFaDJcnkihdmEgBHJzTioLksLgcdoZr/bKW1LMmVTHdDMIhs5IpFx29Kn4YVkbaxoc7D+r3y+c2+ZkPvKP4mvWAtIx4EQqOcoFHKEzC3oHyy74zEWiPWnEoUA91SmNOue53CMY0/JdiVymgN37ErLDO503bT9e67wKAu7Cbcjb1bI/TX9K+QH5KH6PbGdyx7pvFQIcg7Ib0LqQqlhpawCu0mibpj+PhcxbaJjNz8tKHvza6a02VnKMaUry1nL1kDV7/Je1uXlaMzmOOhphnoQL7ThXiqEykx4mJC4uKG68QRyiaAXMvlrQmTmT/09aD55bb6QmzPZb8PvNG4mNmK4cgS17RwPOwl0xzfh2ZP6pjKVMO17IjZEypzPDLkK3fHw8qp0WgZWsiEKkmOYlj6nBles9iNYyPjX/wA2T55A/feiZTN85L2RfOCcWJvUCiuuy7gSKX1Ey2L7IYqnpHWiiPJM/a9GTzMmsScgkNeIk2FplizY4ijgmeTFQGjiKM2FBU9D7OqcrAKrFyhyD/PVfda9+jjv07LOBuT8QlGRSVo5VLTONM3XaecWQ3p40ZkZeXFnxnFM3rtZV9z0Plpug/GyZEIDbyPcZgcnqVZdw/DnJzGCpF9ozcoOxajn+HhU4luSMoSTE7LGREMNi8E8ldu5Ldk5SU23NeL8XelzaeiU7ksVa7UuXq840LuPTF/SUO5/w4mOztPI7pnd17IfmJ29RFtELspIZJk9fHwrWMJBTpEXFnVmRqoSylMbC5OANGHsoi7lt39bk3ZkZTfVtOo305jxL2TY6a0gw9WuP2hjqqf4hBlBlatx2iAFJO0blYJTB4yo/o6YeQyfIHQP/NxcF6aBBky0ZPIURtGpI5nHptUC9Ln69Evkvfo45Wf0Kk4kph4qPKCyinjmazV2z2HTzm6d3f8AJhPtS7W9Le1bfv3Bi4DcuhG0MxwEcpyuoz4Fj7laWB221ys5h4Gzyp1XjjZtNl71Yazu79MdU8TNl7vAdrHztAnsSO+GIpHyExFcfbrDybAw7cix9prkFuv4acW2/sqs3blvO4T7300nLpjYXOV25lLOEA17Pehv2ictJg2grE6aWeBocoJqSjXnUGPmhsq8fbq1v3BLKv8AiMp/qIuBMhUVY7IjVr1BtZiR07yzkNUnRVgZvQGxV3vFbDjIqlrtPfo+Jb2cS00vz9MdjO2+Ru+MkUHKVNWmdV6TCrtlj6RQlMVuOOIIJ2gksWROWhY/qcu+ocbJxsyNzjhkeGRtEshV7JNtnhyc8atzRTl+XDJ/TSZOEXlyhkISFGUlqaVvLBPJXKpnGR2IrbdtNaipjczbmjkKUk3qmlDG0ydzLrgm1FIXI1jC42ciOrarTlWmvcbdZO79IyG7FLCcD7T9K1EpnFxZ7GQYERkZY9uNP3UVfknEYl3FLIzuWlUsvEVcyRMJLKy7Ov8Arksm+7Km+qdvkgNQUtIXVoytytADInGNf4nsMKfbvRPtW8nI0PT2mgnOCQnp3EWFAk2FFk/gcaNu/LcfpDYOB/tWTUt+aVoHE3jgrMpchXgCSU5j6AXAsrK0iAnjON2kE20eMs6c4xmjkieI/wA0pCNvy2fS70jJ9v5ICYHmlKY/JQ/BxXSI+El92OTpWneN5R4n0Z3F4r7EzwU5k2OFNHVrKfIES7h8OlAuVQUEq2ynk0mZ3XB2b/MLcBKXbTS96WuJPMSt1HlnU31Tfpg7gcUw6fci73FeIIkELOpJNr36QNynz7/LVs8VICINSEPIY35B6uuDEJg8Z9dbUFMa8S10/wA+XEzchl/WVG532y0Pp/pXti2K6mXOPq7782vNjZdKePtWN8WIlHFtScWTk5KnD3ZW9rnLsR0GZCzMnT+6k9yFyFxdlUuy11VtNOsjB2bEQ8iml+Sb5Q6YeB5bWXm7tpQ2pIUFuKRa2uLiXuhfayEXUeO47sEDT2ZLL9W80ExQSkXIkzuz17QXYnbT/wCo2tra2t/mQyPDJYiazG5aXLS5u6FDC8hwV2gjUj7Lyl9MQdw46QCpMaDpnOtN+FkK7wPWXLkc3r0r1pLUkskWIqe/kCWSNR30BhI2lOPdg87r/H5Xv/q9LX5oA5lxCvC/h7ykx8wP4SdQ46Ql+DUGKVpUb6brv5UYcD//ACrfrdLsexx0biBvBYE8Knws7ocPBA0uUhrxmZSF5mdxeO8TIbMRKVuMn+z2tra5Lktra35Nrf5lTiL2LDzkgtTxt9oTqrYnlU7KGbtmb7dRwvKvZ542EFcD1b9Oq34vTXJGLANotyCZMDzyqbfc/wCcgbhAzbYqgM6Ou3aqnxlthqQJBeBTBzjZ/Sm3kORzEmdiB9E/o9j6/wDm3X/5MifadU5flJtGchSKODuRsLknlUjaOD0jZ38liPk20Ssf8dtb/Oi+aBuvB1CTxyWhYZB7kYdJY+aiH09k5rk6Yk/tvjK3qNj/AJ2kewbrFMvdEDOvVoiB2RbHoPo7vvpp1xdOz8bfpPDJyVn/AJ2GTtSBERrw0qeCRk7Oyim0vfq04GnqBIxxnE+9piFl3GXcXLau1iFxLi8p8y/52nkn4jOB9ShB12nFMt9GJxcbO0dZjZxcX0tdbUPZk/5uSs4j0D0IITNDXlTxzCoxkdFpPoGEfIJOL94JGKv0fejgsqXu/mb/AOQj9RuQdom9Xx0cRv3Y9PPGy7zyFx4iBPIUmhGD9MX30c9P0EnBdwZEcbivVOLOrVbt/lbW/wDhW8rLwjuxwyR+SqXKAm70bA4FCHEXQA5lGAxDNN3HhHUdh9Rw/pReyP3D6eok4J+JdCHbEPAvLpP/AMdUk2zKSrHKpoDhdUT+ZTx/iCtO7xRNGNmdbUf0SxyTEMRRAD6dH7Rl6+Z30rzN3tdNJ+r/APDsteZn08E7Sit8lZqcFEfCRvVjbYshfSksE7OoaUkqaLTt6ImYujE7LudBLfWzP2hiuHE/2n6SXpjTezL/ACteqf2f/iP8eZncXitMS9+lqt21Tk5Am6fUq9IIkcrAevNxfTLaObtgZvIXl/ym6Oi9/wDh29vyIpziQXY3WwlF2KpKxcm934PxUB9yK4X9RVl7kfWKIpiIXArDM9Tpbd3bpXpSWVZrvVl6MtoemvV/f/h280cRSpqROvALwLoqcjIo5YlHb20LMzQgR3rETeGVB9xXf3FU+M3WvO8Byyd2R5CcSPSFubvVB4jjIHp13syizCORPnaigkmeLGCKGCMVbYWsN0/x/wASz+UScXjt6QTgad2dfKnRMK8TBGq5GAxWAnaYe3Jjv0rzfjC+nVqyQSdC7f2e5dKw/I/opo2NqMHYgt2PDRUqj2HEWFiJgazkXfoPsif0/NrQPan+61xZDEWMcPWnTkvT/da4r+Pkx0ig+HLViH7rW1917a+69tfda4rmCsUa6qVTuWPutcX3Xtr7rXFJ8N342lhkgPpRoyX5vuvbX3Wtr7rW1J8N3wVitNVfrDG8033Xtr7rW191ra+61tfde2shjZccf9ptb8zSGK8TMnnldMxE8NUyNrUTNJ2XeWXvLHfo5FvVvdSO8km2W16k51BaNQtqM/pEPnI2ABiPIymUcAy5VmUkxzOoojmIgeMnRfnCTgVOw1utmKvi6HX4XqcY39GyNrxtxYz+PW2W1tl8RfxSwH8qiljB+/EtsrtGG/FcqHSsL4Zf/wBHptukkYSjlvh7tD0xzf1/TbLbL0XxV+460IBs2/utTWbxsWNk/sG6hGUpTV5a7qKucqjqRivpW0xOggllX2c2oZDpHc1JXgblKfsz6fpUHcqNtEPtIgD1t9pmkyE0i7E5p60zJ2dumMkjjGxL3Zn2zv8An/C1v5Vla3hL6FnIqddqtbP2/DUOmN/j/iF9YvmS5EuRLb9MB/Kr4k/k1islLRsL4riZnXwx/Ir4gJ2yvMlXyFuqWJzgXunxDjmqWVj/AN+vil3a5zJcyXMk7u/kxH8mviz9f+wbpHBLKqdzwj2bJ2jQyGCG5Ky8cSAd064RQxFdjZPkFJcGQQmKNUfWwf0daad/Wb9UfVtbJvRu0DvpaTsykhg1Iwsax8TST5Ux1+fjrXg7nu3xTV2K+HqviMgviO3373TG/wAf8Qi5YzsSrsyrsSohcXWA/lV8Sfyix1I7tpfFcrP0+Gf5FfEP8t0EyjOhZ8ZUzsHexqx/79fFERnb7Eq7Mq7Mq1rpFWmnb7PtrF0rQZFfE1WexL9nXUdG1GP59CGKaW1kRjZUsYxBfeDu9I4SlIyYk5OuJEuChouSaGNhmhKpJDMNiP2VcO5LYjY4qf1GpPWSJ9xuWltWbU0crZKwvtGwiuWCTu5Ogx3OqxOy3t/7DA2/FY+7Wa3VcXF/hyr2KNyw1SsREZdMb/H+T4mb/wBFYD+VUtGtYP7KoqOKOEbd2GlFdtHesr4Y/kV8Qfy3X4afeMu+tNljv3/lyP79fCv6Hlyv8b+e6ACkd2cXK7MUMdeSdOzs8RA0gBsWAlHBM6Gltcq1dFkI2X2iK8fGTNJ2pTJiOj9RfTVLU0n0wQPM5b123XaU2OCYixCmpyw+T7QLwtenLZYhcH/sPhu32LyymOcs0AsA/FNvQdcb/H5e1JTo/eS+vvJkF948grdyW7KsB/Kq3mXp5Te1mpb0EE00tg+nwx/Ir4g/luuDgevjctL2sdpY/wDfrO5azQsfeXIL7yZBfeS+pZSmkWMzJ40PvXMqXxJLatrMZg8ZJ97JVa+JJLNf+wA69CqZPIdGqE72cmIAzOZV8UfIQ4Cz8kzaazHZd9EtIYiJR0DJDTiBrEDwFR+ovpAuJGPMfExA7TRl1cxFMQu01qCJvJjLgwFdlGez/YATgdSwNqsUIFK76bI2vGXOuM/j/iP+K8uA/lV8S/yfw7lO4OtrOYvwE3T4Z/kV8QN/63TC4crsi+KLrMCx/wC+XxV+88+I/k18V/r/AJuumurdYKxzvRojXb0FO3J4x6uTMrM+kd708ZIvGGntSEqj6ml9I68HdexZQfUgJ2fmSs2Zu85kXWGFni6e39n8L29gs9b8Lj/JjP4+5UjuwfdmkvuxSX3XpLI4CpUpLAfyq+Jf5MTeMsTkmyNaxXjtQ36J0LC+Gf5JW8FWuT/dikoMBQgdvRZPKRY6OeY7Eqx/75X8PXyMn3YpL7sUl92KSzmKhxzdcUbBkfG1V8TzRyzfmMy10d/LVrPZOKEIQcugtt9a6S8mjd+S36N6uNfmbUYkNeIUL8SJu/GcT8GpRsmgjFcRXAV22Uu+50AO4XFmF20Sda9P7HG3PBXft7HLPZAL1jyUMzRhpfb2OX29jl9vY5fb2OWVzFKzj1h5o62Q+3scs5ait3lj7h0LLZ/HO2UuYvI11grMVS79u45fb2OX2/jlJ8SURVz4nmkY5DkPpTNo7f27jl9u45fbuOX27jl9vY5fEOQrXW/sGb8hlpyenD2i6N8yAePkkqRmiokyhZikEWBukYPIU0vhwa3Mya+6a7G6ecV3mU9rjHvfR20qYaZSfX00tf7La3/Zsy1+Qyx4s80I8QXqow9PbySTjG7WYyRt25Wfk3QdVIuMkj+GlTwSihAiVknZwEiG2J9phdN6JvxDYePR32//AB+lrrTbjE305Op3a7pidRTzAsdbe1HduS1Jgy8Lp+zcYqsrJ4jFqhco+jFGb9NIg4KQ+clX1r3TGIUNKWWKtEQzKR9B5S9/+Db8vHA0kWvT3aQXiljBiTi4FTteEsZUWkqISeM5C4xV8nXuDETwTdBpRMhhjFZOV41XlaaK6/8ASKNuzXlkeaSpT59CBnTx8VaPQeUvf+5rYyCKs0uDNZKmFKbCVYrlovR7FfF0oSmw3CiVIVWrYi2EsuGePpHjatKBnwdl7ADDPWhezPm8ZFT6UatL7LhHC25LtYqVmpWoDix+w5lkcYVAv7N035OIduJ+wPybLRdu8ml9JInBNd/oBTr66Y+qiuHG9KwM8XXKFu1hpdjcbdMA5lkmeYhqQ1EWSiZfabqCwU/TIQE3Rmcl2ZVwNBDKaKlOyevKDuLt/bwsxzfEUjvfp4ea9Ddwk9KD4b/eyfVfpBcrz4qGKFYP9p0xgNJkc5IUmT6YIBhbHm+Ux6oQeKwMWFGjLk7bXbr/APxllA/e+Hf7P/PmChIYz1ZIOmLmYJjDkAtob1EbqkxFkFKEkSin7akg+VkShl3jGdWq/bDEGQMJMYjcArKyf7vFFxuEHcCGR4JRvSxA7uTx1ppFDjwFa9E+nQY+AHFuK9U7bXbZaXBk8bOjoQSKbHSA5C4P/Z+ysQtna8WGvmWXkjrVfhv97K3zZ/8AR6YN/wCl6QyPBLkKH2s0GCvSnag8NYlmhxFKrmqkU+breFvwf/GsfPHkYLNWSpNDWls/DsWDvmWRlhpUv7BujpvNX13g9nbauUe2gLgq91pqwuztkCkCpHmLQpsxKTT8ZiiM4HkhGQSdQ3mHFgHJsl8tbAgzwz3JaduQ370MrTRZaNUPS5cttUjqYsGjGjWFcII1NJCLjIB9P818cRKwMdaK9b8KA5OyxVrHeiaKKzFNROPySb42o+5XT/2YGcRFlLpDtRTyQFvalnkmbpHPLC3WKeSApcjbmEXcXlmknJS2Jp008rRMTs8tiWd471mEDvWpG/sW6P8AkVZO6HS9W7JVrRVzhm4scokJQ9s+K+Zl3HZgmKMpIhtDraqR7sZSTZ4ZmioSyPLJI2pMTJ6W4e9XqEwWY54zmmzkhI7c8yfarY2eyoqg1emOij6ZBvly8ROtrHRFHWqDxr+ysmBSdJpgiaxkDLp/n/dN+VVsdiQX2ynj70UGMQCwMjrxSO9CJPjhRYxTw9l45CiM4htBUnGvJIbmZXWDEf4vx8LVA+Fra8M122+BlX2DKo8EDKGhWg6GDGxjxTE4vDfW4rIS1TjTVohKCoRudqONTW3lTyMyKwIjYyZSMZlI/wDvWTpvyatx4EBsbdGbpaj7sHMhXfkXPkmRqGYoTtRNKHXKxco4H1NfmdmrQtWiLJVo2POCy+3ZE2dmVG7Lb6EDEpI3B0xobJivGyo7BkuT9PdGBxKasM4+Z/8AdN7fkVaxWCABiFvVMoKwnHMLRyK9B2pKUMchDCAKybBEEMRgemKvO8B2q7B0ZGLGJxvWnC64zTWZZ0zrW1FTlmVXDgC9urixNJG8b+d12uMl2LiXlL/bt+XHEU0kcYwRszkTeib3Imjjd+TszupYxlCSA4SEpF2ZSXgZjZ8bwaQBEqk7CrFd4JOl1vFWxhjEezEvDRKIBjf6m9vKY8xcXF/K3siRh6+3lf2/2w+SatLX8+Mg4Rk78mHrNZ7oqGNoIn9X/wAFk4WRZR0d2c0/quPSE2tREziU0rQRY+LjHNkoY0WUnNHZlJdyRVBvSuAEMQvtk3Wy3Fe/k2xeSYdPZZml8j/7j3ZvZvR8y26aijKU7UHh5ekYPLILcRZvVBG59R9CtTMQOnLSyEGi2mJdxl3FvaYnF5Q8YGQMp5pQuSrws6ajO6DFyuoaMMaFc2ETycMbnlZnRXrJLH1ClWRyHhkTkadczFd+VbI1THUXWdndrXt5NLj/ALfGMxzXa/hZ3dXvxMasNFuW7L3rXSj+4fryaOr1qgwhGPipJWZpdKehpNSndBjXRR1aqmtlL0jmOF8bE/Ho/Q544yZW7JWJGbpUr+JnJxiA5HmlCucsf+EIdKv6PWZvwp9kHWGEppJ4+1J00uLLguDrT/7GGV4ZclE1mnpF82IUX9Fi1Rod9p+HdpfuHW+ju5I/oCbkO3dWJ2irhYaOv0J/UyJo5Lsx9demnUYNEHSWYIRnyEkyox8rNgu3XHriItQ5Y+FQBcitu1amuPaTN0pl69T9mfnB0ESMqddq4zFzl/I0uK4rX+qASkKQDidYaZpK9mHsWIZW+yAHkeZmbdGr4mXIX+XSu+ppH03LaZb0nfa+kt78pP6x+01SOZTVZIejxdup1uXhrLmdiRYwVf8A2zL/AOpP6Uh4VM5J80EnZnu2PFHpqyAOtX9ZOPyOpWQ/hW5Q7Ugi5lVpjWEvkj/K1/rBJwKvZgyIXKJ0yrWSqy27LWZ+XUZpIw6b0qs3dji+hn03SVlGe26MLumjUvoMP1cVxU1WJ0UTzD9lH0uWfCwuTkUI9Mc34F9v6ZP+mSrTC9W3Y8Xaf5z9KjCC9ugRlIoomiYTY2hbmBLWxswcwlHxMVCt2hFtrIydur/uPtEir9NoGc3jxdyRNg50OCVjCtHAqUnGTyS+2+EgP6xw8k0QiiJmex+lXL8XiOvRTEyh+rfTMoFB69Mc/wCBd/bIm/CJE7qNncvloAKZ0NGV2GrGC9GaezyVN/w63vOHE+jRNzZl7Nk5+c3URI3ixliRWcdHVreX1/0mlpcXWlp1p/NVx1i4hxVOkP2tWhaTOTCgz57hsR2wZxjDt85K9dgTPvyO22IdtETu1WbkBy7RfTP+gD/KiLiMpbev6lpUrMk8+XDlACrDp1ji+a1+3Ze9c3TA5loKEbciLax5xhZksxbO6DKSY5elH2r/AFyhzDoyZWTeOIhLpBBLZKvhIxQRRwiQ7V+29qfahiqhHfsQSAoKxWCnpy11v/Qa2mZDE5JoWZMzMtMnFlwFlxRizp407a6YrFNK17ONGgY7UvaUjMTrHWPC28lG5Uo4BjFmd38kYcyuRduV/kMS4lvaL6S9YofWIfpnf1b5rFb6Vji42ZY2miEXGSD0lJtFDJ2ZbNqMoVH80P1OIhTjd3mOoNdTy1O307bstdKbfhxvxNvVpyGKTvRoZBdMQoz5PLXaVVsI5OMQxg3otrMW+1AtdIwOV5aksIRTnAR5TnG/r/fhE7oRZkMTD5Nodkhp2ST0rIomcVx9RrHOq+EN5c5aKCuyh+SM5HdWX4jpMClfnT6ctLk3WCPgFqLuxO3Joi20JovYfav+lF+nI/zV/wBOFtRoCcCEmMcnD25RdWPVwApCMCjJQfRXhaES4THqstVlqsnONk8sjrXqgApHAeAt7j9Nv57TsiII28VAgsRuoZpIniyEUi906kMYgs2SszwPH3fF0ohN2Iql4a8di+c47QxSmxM4uHbNnHT+WjWazM7afo1IYKn5HAnXaNcCWn6M3qNaMA8HAbyYeuSlwxwrWvILOTw4mU0VahRYs1GKkz1gU3xDZVTLQX38DVYndhEZYpH+IQ+aGPkt6QOjLkSaT0L0x/Qm30AtquLGaf0aceJSfITOmfkLKD2if8Kd9RCHprXRljZuUc0TTxRPpw/Egpfr5AfwlVDtx2JXmdvTrte6GvMSalNuDGxrTAhMTQqF/kyEIxzWJuzH7uhBzeOPtprCr2ihQSDMOWutMXTa9/JVyLwBcutabynCQRrEjxgtDxsrH0eCy0238jRkSaBkwAy2tuvdcE8W00CEGFwk5R6T+os78LVYZnIXAlWxhyqKGKu1/NExQs80jhtGDOn91i7T261+WSSwJvGd2JsnQgdhY/Vpn7cSZV4Hs2czLxjCyYIJGkFOO04OzxzbeK4pTZwlHmDsoH0oCRehRekjPqCX5pK47kdSSu7igkKE4ZhnCzob8EnCQ/wJrNrvDVg5q1PzetVKwnxvpIBRHWxocQqwAm9Ok7MyK6ESmsHK9RtQMoy02QLZ3X3KA7QwvIgjYUfyp32gm7Ru5PG9FFTmZR0gZd2CBfaIprsZLjFMpKIoqsgrWvMMPfxqpNxq3v3eOq945ZGiCQnkPozbQgILmtOtfkRF3Y4z0nZwTadSCrtfnCu5zG5I8VNQR8Bc9NKfAOmAfT5D96qNx6p5DHd9CXrIXMlDBLZOjRjxcUz98nqA6EGBkEG1NXY1IG3Gd2cZXFCbGrEenkbSAlL9Teljf4UfzT120Ex7RcpSDpso3FvmTv3YIYu+duwwt7qGeSu32jIpDKUor9iJvtedPlrKK9ZNETuuTJvmQjwEw4qP1V/6rn7qGHaZkRaTozW0Ol20/orMz8nYWTv0ACJ45p4UJhKJgxtYhaJa6BV7lJUH/pL8Xas1v21xnO9DG0EWStdw+jIVx2gDb9tdlkwRLtwOvDi6KIh8lCToz6Ri4JnGQG9GsxPBJjhssrEPer1w2fsxb3KfM2X+cDH62S52Ole3LWcrFG8vsmgSHH4uFPkoYhMykLpHG5uMQxri5L2VisMqkiXIoEJIZGNjDgUf4Zl9P/8AS76Cq245D4CZO7iDCIpvVt6Q8Tbk4vX2byyDThGIjTVJdPDIC5My2LrbLkK5inmW3fpTj5Spx7gArjbGxF/VDpkUq90btpVoWkOsHR/QuDkniJELsoqzumDiiL0rFxn5K4Xz9MQX4d6v2JcUXKHLxqj81OsHdyN+72mUVSaVRYhThVrsPyplGXEnOR0IRGL1Y09RPWkZNIYKSPku1Iu1IyHfKK1JwYrBLuWhTW+0bWIZS4s7dpmTSfiZKu9acpdoz4gmTKIfs7G+XXQfqZBG8iGuIrSb06EbCikckQsaOJxTxFGo5WNcubSjtgk5gf61gtRQt2xll0oQ4tGHBtaTut7XsnVYGrQySPKfomd2QyzivGyrxUbruVnTlVTyQMnndbcnZmZUw4xqJtDrRcWMZoy1rmtMCI/VADyEETMzNxZSt8w+zeqjiYU7CpNsjfgqfzz2JHBlREDnt1CrHjT4WLUPfhxk3CzkR51MUX4Dy+DrV8fLMoacUKkkjgafIlKmXHq3rCo+66Z5GXddFMt8hYOafYJn27fIYXWZePF09oTaeIVAdhVrByr6p34TBbxstMjLk6ijOY6eOCk1y29uTXmBuRnSFRxu5R66O+kzujkZk7u79ThUsTEmmeN3fa/Tkl95m2RFpRt3CiHgnnZlz0nNnTu3SnB3TtTd46oxjY7MTterRws5oadkmKCWNC7LTOuK4relSqnclMeBKP8ATk9JB9FJF4h5qxxO8ZLw8qGq6ijUYNG3SduMjhwMGZlyTmnJStzarD2YJnd5VGfbMwC1DKB1ZopWljvB4a3IbTU8QxOuFeE5MpCKkyc8i5c00brWvJB8wRxMinZkRkXWNtR8nQSFuZ9OMwoXE0Bxs8cNc28LEhjfvVq7wtG342Rn5TY+5ITTjjSfhhwT5MAYoLdl5YigJb6x1YTinqlF0q2eXRn0nPTTRlIj74LuysvFJrG13TTTkvEMnKORpINtxOFfLMDluL6py/GIXYVJMmlkJZOq9K5vo3qiPsQ60ml2wyTQtLLLM/s8FqOyyOCKRPj4HT4sE2LBDQgBRF23sBsVB+lIW5BF5HEGjY5RZGEZv4cE0MbeWQOYnHzW3Fb2nfpDBzUQPIV2o0gwcfEWqxVjxdjlHka/fixljiWVh5V8cbyQ2TcVFjZjQYuAUNSEE7xxKTIsyM3kLoEGm36zs7P1YXJ5H4imfT2G9Ig7kkFVgE67ExCdQgtgYVmPYGMoMOimryBNXh7EOQ9wApCrVwrj7lkhY+rM5OcMkagslCQEMwz0lj4PxPI77RRCSeuigZdgF23ZamXKZl3yFeIB07C7kfqJppBZcJTQVm3j6XNZbHePg+z7e48RMS4j3SPk4/MLIXcH5Caes604vHflBDkgX2lCvtOFfaYKG5LZmdQlyaWPtm0nCAAc13OC4ymvDuvDsuwK7Ip4XZOzt5JYmkRxungBeGQRRi4QkbrbEsjB2jHhdq/iULUZNIN2Dw9iCXxtSlwqQNkoImfLkny8y8bYlWum+viS07u7xSCTFVddiRk0JOuQRMTuT9InYxj3XnF+Q8nRcJBsA0UlIxGN/wCklU/0SR6bIv8AiY2D0YdyGSnBng6AfbOOUZhkpRyIQnqFHIMog7D5H8rgLrsCvDLw6eHSIWUoRigrvK8FUCcYRFMIsooXmKMGAXU1dpFlTKuGOr/IoT4SlH25FHBOYNI4v4h3RFG60ycenq71K/h40L8XkLkXuhMBZnbzuO08KcHHyPGBLsxphYeulagCaPGS8CuVfExY+12SysfODHc/FW+7cnixSHHQMmrRCmjBkdivGrE7S9PbysTiu/InkMvK3o7SiQ1bPZbxrJ3nnQ0Y2B4jgONu9DXkeGSdvwy/TlqBOemjEPlBx4vI/EOoGUbwWxk6MAs/kfzlIIIrDujlYUzySqKoyYGFSs8cgvyaCucqiiGMU6dGAyDYjGJ3b5tKX6FjP2mUiB67eR1iwHl5G6jIe29vI6MyTk7/AJdj8O+siLDbgd5cZiBbtvITLumjsysju2E5kfk/y351EyKCMy31ybfgh80Rfpiyn/TL3k+qx7eTSoyEX5kruwurJkKrRjwibfWz+ni4gKJkyZf/xAAwEQACAgEDAwMCBQQDAQAAAAABAgADEQQSIRATMSIyQQVRFCAwQmEjJFBSFTNAcf/aAAgBAwEBPwF3xCCZ24VnE4mBMCbZz17f9tKywo3Ra0tGfECU1e6fjKh4h1bn2LLRe/uEKMPIgHMXZWkts3vmaenuGaijtmaegWDJjj14igKIGB8Qbsz/AKx/M3Zm4eJcPmKxXxBqbBNFc7t6ofbx+VPE9U9Uz95mW2lfAjWahviGq9p+Es+Zu+OuYDC2TmVtngzHQoDDV9pibZtmOmIr/wBvKV/t5pE3K0053ZV/E7ipyiwaxv8AWNqrP9ZbqLG89Ms3EbSuq7jNNqBXwZfd3GguZBxBkmdrPmLWBFG0bjC+WwYCCZYn7hLGyIpUeYNQF9qyiy5mB+IvMIx1AzOPEyRN35LNSieTH15/aJZqWPkzufaDPz1EEz8xWz0x9ujKDCuJXUz+J2ql9xzKlq+BNeFDDEWzFZWadv6Bmg9hmmX+o0pBW8rDe/leYNYflY+tT5WWure0TR7d/qmsvG3aOmnq7jYmqr7bYlEa3HiVDPJjWZMUhuY4w2Yx4mZXUXm6mrxyY19lpwJprlTFTHmcGGuCuD+I2DA+PMZofqCA4lesRvEs7tnC+INEP3Gai+qnhPMCs5yZwsyXjnaIvA6gwHBisD08zEqqDcnxG3PwvAm0J4jGw8zV8hW6U27VKzQN5WaM5dog/uDFXbqCJusHI5ENtbcWLLNNU3NZhQg9AFrpzK7zW2RLrjacmIT4ESvEsbauIMSr5lniYazxBp1+Wjac/tOZiC7trhfM0teT3G8CUa0sTnxE1KON0FyMcgzvLu4Mt+ojcVltr7vMsuPYGZnM2zTapkO1pqnv3YMWv5MazHiDLmcKIvqaWHoPHQ8jMrVm8RaSPeYtaHw0TTActDtxhY1hjM0W1o1yoAtk1HaPs6JYUORNE+LJW/8AcGMf7kQ+m3b94blHptl2lGN1cLzfC5PHVDgwS88TIUQWgTduPM7fEcHPEpTI5mqAHmVoXbaJqbAi9pJv21YHzC2NMJo7PUV+8Sw1vmaxAcWrKNMbRky5VFQA+IXm4ykF3wI+qUHEsNQXuGfil/1i3VHyuJZpu4M1GV1lfdLDziOcCDxMTTaInl45I9NfAnZHyY1qr7ZXeWqOYH2nIhC2cjgw6ZjNqU8tyZZaXOTA4m4dFt2nIiXHubjLrv7jdNefa4hC6mrPzBY9ZwIzbjk/mN32hcmE561ahkn4ms+VjavjCCE58yqztjPzM556ajitFlTbWBl3uMqt42GbmXgSi81nnxDQj81mDRn9xhuSoba4zFpqT/TSAQyp2RsiXhSuTDlm4naZ+Fg8Rc+ZTq0f0/MsZ9+2WNj09B6aD/MS74MBB8TMuXIz0AhP5Xu3VhT8TT6g1NmavaTvX5/8dlhfHQnP5c9U/q1bfkRvtKz8TT0ZbcfAiIb3/iJpkQcCaIckzGCVmgqVkyZqtKAN6RV3oHbzG09n2goCc2GX3dz/AOdAcRbiPMDqwh/w1b7ORO9W/wD2CUJQz4EtHG0TS17E6adNuZrq9lmfvNAuKhMT6ixCgCdxseYT/hh+h9NHqJhQsRDPnpr9N3K/TKl21hZtMvqDqQ0IwSv+P+nOBZgwQzdAYW+8GJkxgSJqa2Sw5/x6NtORKLxYMibpx08zb9oD9+n1Cw2Lgp/jkXMIxPp6FUz+TTNvrBlNzd8o0Y4g/iEA+Z9S0wrbcv8AiczMCBhGQiVnmFN0pUKmJ5h8TPE0et7Q2t4l2pTui1IjrauRHt7IyfET6nURzNdrltXav+LR9sBDR1xyJUeQZe2K+JRduWb89AMnAlVO4HPxKbCowJqLWbgmAZjDEH+KCEwIwm5vmJBZ3KcTTH1YitizorFTkS4FOc+ZQ0erdyIi7BmCvccmHakb9ADMNTDoBmGth5ioW8Tsv9p2X+0ZSvmLWzeJ2X+0ZCPPRa2Pidl/tDWw8jr2XnZeGthyf1VYiC77zuiBiTxEOwSnHclnDy1yo4m6Iu4cygczb6MxzGsb4hJjVKKg3zMY/ODFO9Yy4OJp05zNS/xNL5ll2wz8V/Ets3HM03tjajBxEcOJau1sTT+yNqcHGIlytxL6v3CL5jttGZ+K/iWX7xjonmXIoXI/SRBn1+I4XPpilfmIc+ItY8sYSg9sJ3sJqItZIzKvbKPdNpYRrApxO8sd8wKamDOJfb3H3foaZvialcHMqG1I53HM0vkyynecz8L/ADHG04mm9sfTknMrTtiWtubM0/slnuME8pF8x13DE/DCW1bJWu44g04HMZdwxDpxj9BG2tky2xn5MZ1K7EEA5laECComKiD3GMazLH3CVeyVHgiVgCd1oyqfMsUDx0rbusBaeI4AOB+gjbTmMgcS9sL003kzUOQeJ3Wh+5mm9sWz1bTNQp8jpp/ZLPcYiljGO1IvmXHC8Tut94XLeYpK8iJcxMtbC5neb9G24tgRLDjaglOkxy0URk3CDSZhRFODHKEcSk5GJ2yBgRaSJSwUYaO2SYoLHAms03bVcQV8Rk/Rps9ODL33N005AMOw+ZiuXhc8TTsAss92ZXaGHMtQA8ShgFmK53EXxLbS8XzCynzNtcsCbeOgODmPfuGPz5g66SoIMzzFGOgcS1V+RNiicqOJucQO/wAxM4yZifTqdzbz8T6geAIIRxD/AIUGZlAy0JKrkT8d/Ep1a2HEOpQHaYm1hLPHRNG/zFpBcpNYNuFEvs2VgTT6PeMvNPSKhtE1zZbEHR/P6or+82c4ipmbf5nb/np2/vMc4hXacGduBDnEKY/X0fvnEsG1yIh2ncJqbA53CaFzgzT6/nbZ0Vw3iBtuomvHrBh1C5zjJiPqLPEqBC8mXaQu2RPwiDy0fRt5Q5jJzzNkx+kIV9WZ4fiL4MbHxG9oinmMpJiDByY4yMwY4i5JMUEcn9E/kQZOJ/x6FeJtaizmVsG5E1IqDeuOqDlDPM0r7c5hldoSoFpo7dthWapNt26NchO54dWo9qyi6x/IjPtGZfc5EZjNO7Ay0h19XQ/p7j+TPTJmZmZmTM5/W0V4dP5mqoFqSm1q+Jc5s5M2mYnnpfZ6VUS1e3fLQLTt+BGSgeYtlC+IrAjIgj6dWjaA/BlekC+ZZQGl+nx7Yf8ACVOyHKyrWK3DS+v1+mHpjp556a2vcAfmfg7CPdPwB+8q0iL5mOgP5HXM1SYbI/wAUnn8ijA6I2BFXdCJjpnEIlt/9TIHiPfc8TTXP5ldPb5Jj6utfmJqxY2FEt1grOBB9R+4h+oj7SptyhumtXg/+81HZvE0nNbiU173CyzAY4g6DpWCeBK9ASeZqtD2xuWLpLG+JZpxWPUeYDKU2piMQvJh1oL7En1G3GEHTTr2qt0qr35dpiYmlbdWOmsGeOmm0xtP8R/ccTMzM/8Ao2nzNGc5qPzNMdhZTNMwRWeVVqB3HmeeigngT8NswXldNeAVgUCa5sKJYj21goZZWynDQjEdgoyZqNS1p/iaAZtn1L/s6ahwKgoiuwXbBApbgTS19tdphl9eeYNIXswPEYLVXxD/AOuq4p/8jlQ26uMSxzFqdvAn4W4/Espav3TT0NceJRplqHE1abq5o9RsO0wvNe2cTRv6MTVONnM0+lSxctLrO7QSsHmaFsWz6mPWIYOYZpqUYbnMbU1VcJNPcz3ZM+ZiAYn1GwhdogUk4Eq+ns3umoorpX+Yiboy4M2nGf8Az1VGw4E/p1fyZ+Kc+JRq2DeqXac3v/EoqCDC9GHEsXa001m4YmtmiPmauzc2JphiufT2DIUlyGt8RchvTNRa1jeqbcw/YRb9q7cddBUd26NBGsQeTGVLBiV6da/AhIAzNRZ3HjLiYXEUt4Ex+THQrj89de+HTtGUr56Yz4iaRzyeJ2Kh5aDTVN7Wi/Tv9zGRa6j24YIPM0/tlobGUlet+HjOD4mrr/dKX2tNXyAZpTgw+pog2riaa7tvmfUFVlDiVPtYNNSy2WZWAFjsWW0PX7hK9E7DJi6D7mdmirkynUh22r4hE1FuyqcnzA2PE0+rOdrTWV2sNqeImktY4xPwK/uaf8eD7WjaS2vnEbzz1ZcSwemVJ8mOcn8+mPRhkR69rYlWnSpNwltxc9AcTUuWoBmmu2+lvBltRU9NPQXMFZHiD+Zq6A3qWJayGJctowZYhRsQturlRxmaddzTU6j9q9ASRiD7T2jEBZTkR73f3GLqLB8w32H5mT8z6emAW6a0f0+tXqYAR9VsO0TXXkKAvz0348TR6pt+1pr0Tt5xz0ZOMxvZG5AljftEFZMIxKgC4DeIdLQvxHqYeEnbRuGXEs0rocYiB1bxFpM7J+Jbpy3mU+kbDLU2Ng9dQdqBOiahl4n4lf8AWfT7TZnMLYhbPS7Tb+RCGQw2dwcwHHEB8xX2LKajYeo45lGm7ozmW1mttpnbcfEzMxELnAlSbE2wT35U+JZpHX2waew/ERBQMn3TOeZq/UitDMTSV5fM1VxscxBuEr8bTF8EQeJ6RGsPQS6prQpE7q0+Dmf8j/EbWhEBI8yvWIyF4llLHzPSIjq0uxu9MeoOvqhoA/dBsT28mOxJy3QDM8TS3ds5iWBxkR7ynxPxo+0/GLGtqsHMenHKw9BzPxG0bUjoQZtxCcxXK+JuJOZT9QGMWQ2ad/MI0so7bD0DpiHiMbTCtv3jI3z0rcY2P4j6M+U5i6RzCVqXYsdPmY2nMfj1CfOZ6T5m5R4jWn46aVqgc2RtSt3o8RtPYPiVaf5s4Evt7jfxNMcg1n5lFeMg+Yj4jJhfTB/Md88QrueAYmoXB6bftBz5laVmniIxqO5fErcWLmNQjRtF9odI8NLrD/MFbHxF0b/MepU46MnOT0M7fGetNe98RECjaIfdDd6sfkMt29ASPELsehEXkYMXwVMVeMQKojOBGfMxMdA7D5hLHzMQRNV/sIly+QItxEsPO7oFx01HnoDEGYjGtsiagY5HzNA/lemZdqNvAhsZ/Mq04PJlqjbxG1B2wn5n/8QALBEAAgIBAwMDAwUBAQEAAAAAAAECEQMQEiEEMUETIlEgMlAjMEBSYRQzQv/aAAgBAgEBPwE3m8vTk5LNxxrv/XJpPLQ5zx8dxzy5PtP+XI+4umivukY3ih9opp9tHcmJUic9pCe4nOhPixtscWPbR9440bX3MLHFPuPBBmbFCK4Y+3H0x7HuORaJWJRLib0bBrROiMr0yRrlF6KTQsn1uP6xll+sdTOpIzcVKJscuJMfTL+wunh/Yx4ILtqsibonDcQjtNqZLsepXYeRsb3OkbaQ0yEv/lmONMlu8Dwt92ZI4ocaNaURVnHY2sv6FBsWMjD4PT+R14KGQdPT/CSrS/kf+EZNEZWSkkbpPsS3GG6HD3bjMv1jq/vM8vZEyvdisWGHaR/yrxIj0svDMcZR7sy3XBihzYybpGKVoykcfyZPhEYUSTXBB3Ghd9J5NpWXJ/iI4YY+SUXP3rsdzYbRf4VuOY9x23wLp8g4Sj3RFxR6nwY8blyxyUeEcyKUURW5j5erGrHFr6LrsKkdyomPi1pkx7pKR1cezOpVRiSf6KJPdhRUH34Z6eRcwZDPkXE0KV6cuQ4WuSMdpL/SU7IRtlmQx9z2w7nqvwhZv7IsePe7kZ50tkTJg2pJdyeNqW0lFqXJKDjyLp//AKRGKaMcF6rrXNhX3RMOxqyeTwiML7jqKOZMftiY1p50RJryOn2GmhyF3EhUbUKLfKIbvOk47lR1UfYTj+ihf+IvdCxYn92Mx9Q/tyFFFay5QzF3K3MeOyqQmhEmYv8ACc1FWzBByfqSKud/Aucx1S4snHfGjp5NfpyJToh/6P8A3SjK1GJHC2Y1PdtR6D/sSxT8Mhl2cTROafYxrgiuTzpky+EJeZG4oyQ93AkKVcHqItz7CVFFFEoJ8MljWzaY8f6W1nSLvFlvDkHGM+4lXH1LEKKRWs8SkelPwxYf7MqjJDe6Fph5nJk1caMf2mTHzuR3MmPcLLKPE0POvB6cp8yFFIw/fLWcVJckLUqQuERkk+R9xk8bXJGqsWneZKHwO9Mbrj9iOPbNyM2FZEdPaW2X8OMNv7T9k7+RDM2WlSF7ESySl3Mhd0zrMjUqR0/UO9sjdtlSPUib7+0jGtXjRtaF+GnHdwenKP2syPIkRj5JvnSUrOknuhR1cryadM1Jm1fj+ofAnQ9enkoMzSW42MhJ45WJ3z+P6he29GbhMoobZTMTuP49q+DKpRZvHT1vXDGuz/HTlQnZ1WTmkcnfScadEorba+jBO1X4tzaYppmRWiMqJu3Y/cT4NvtMuLdyiMHtpklRCLbofTyMOFx5f4uUbGqITvhklQlybKJQvRuieSqonFPkxwS5G6F+LckjdFmyPgl/o40yWrVqjG1IyIhkok9zHPbwe6QvxLimPEekzavIx6Iom6fBl7G73UQQoLSM5Obj4/cQ9K0ZWrK+mv3m/gV+SSkxwa7jOdEOXNE+5k7G5RYoNqz0mRjQ5LImomKGyNfsMX8S9L/YfKIqhLm3pOdll6In9xk7krZ6aFJrsRbek1si3BEXa5/cf8Ov2Yxoa8sll+BvSy9Mi5s3Lux5DIrdoiuBujFk3Nll/wA6v28kr0ejQtO7KizZEklenUTpUdP+Kk+Duz0SeJo9N9x2haSmvA+FZg8sw43LI2Z+q28RJZd7MC4v8Vk7aJ2h88GONGZdieDzHRxoavGYOw8TfFkoYIdxtPsYc/tpnrPwhZl5F+Fk6Vn/AGSUiM1kjaJKjHurgVvuXRNXpOFy4MsbjZidwoUH2R6L8sz4oQMMdzIY0hInFCW18fhupxbZGDK4SJRUiEVHtr20hHlsi90CPt5FKbHGbJR8MnFx5Rj6lruLq4k+r+CPUNGLqL7/AIWcFJUzJ0rj9pgk9vP0rjTDKj1o/B65LM3rkhT+iMqMEuK/AX4+pobr6GhEYcEYQQ8kESnuFibHi29z0N6H0X+n/E/kyR2utOml/P3+7aZ+JxZkltjZDtzq9JEs9GPPfceWKIz3dkMm7YuT0aVs6ePnSb3SonLbSWjOojU2I6Z1pmy7ER7fy7OoVVNGf3KLRmW5qJOTb2REtGPL/UlNlmNckZKLpkZJ9hOxK3RDGoozfaYPt0xr3WOKu9HJLlmee+VooxTrgfUKMOSLc58/zMmPeRTaqYopKhtG+KIyTJ5FFE8rkQfJkj5LMDsz8Mwttk80oukQjtnyMzfadP2EN0Iz5JR4iRwZMnMjPiUcdISuGnc6SCuy6JZl4IScmN0Jl/x5SoqUj0kTxKuCE9iJyvWLtGdbTpTqjp4VGzNL3GdU7Iy3Rs7oxxUVwXQh47d69XkW3aYR40LA/AoShyOblpCO1CdluxxX03onf1yntPWQpJ6vIjdL4HOS7oef4Ityl7tWT7kf9Hi+CXBhn4MkNyOm4tHUKxcRJO2ZI7lRgvsSXgxpxjydvcyM1LsSzol1Ndkerlm6RlwbI7pGN0YlulozJh8oxSj3Y8sT1n4R678o9SEhcdtYysi/cTl4RFUvrzaRdEZWiWRydEYpawVTZOPlEZXpkmoo3J6QyVwSgpE4Sg7IS3ISqZkV0ZpVEw4fL1Z3HTIwS7HpxPTj8CR1k+dpVM6V86ydI2XydPBXzpRmxKrRgb3aKXNC4lRHhsxx8sc0hOybpcCyzYpL5La7MjlTRKpIs3EMu0crdkXa1h3vRwTNn+meNDNxZjz0JqSFHY+B88jRKO5mTIoLV88E8u0i9ys9pRQ3RklulZLsiEtpHKn3PUiTnu0weVrllUTHGkSe1k/7IfdSH3KkyONLWElGza5H/OLFbY8TTolGZyUyJGTiLINt9xf59GWG5E4uPcjBS8j6ZsfTSI48kOxHJ4lq+D0NzuRZuQkNHHYng5tG3Ij9Qnu8mSPkcvBEVHGvblCzLyPKhtyZjl4PuVEOfaxdqPd4NsmLGtMqk17RYnD3CyRJZP6kI7UZFVSMsvgZeqlUR8mJ8fROU1k5JRWRUycXB0RyyRHqvkXURFlixMc4ol1EfBhcp8+CrGqVaI3c1rJ0rG75MnYhjqNimLVaUVouCXDsa53DfJ7mKDYoV9G1MqtXh+CUKNpH40bEYlq2SipoxPwzrYdmUUYsO7lixqJPM12Mbe7kx9Km+RKux//EAEYQAAECAwUFBQQIBQMEAQUAAAEAAgMRIRASIjFRIDJBYXEEE4GRoTNCUrEjMEBgYnJzkhQ0UILBBdHhQ6Lw8bIVJGODwv/aAAgBAQAGPwJd5FdIfNFsKcCHyzPip5lf8r3fNe5+5Zs/ct5n7lmzzXDzW6VkdmomsNFUbL3aBNf8QUp0IKdB7RDmBkVf7NEDhopPBBWFlNSvpHF3ILBDaLcUQT0FVKC27zOam4knZ76IMZy5WQ4Y90TNsobZyUntItnc5qRErBFijoNiXetV5jgRy2yLeB6qrGqsM+aycFmfJSCcfqsKyHmsh5rdW6Vl9ZltXmkg6hXe0ZfGFMGY1sdGimQHqjG72Z4DRYmXuiqGz5riFR58lRzSqs8raFbxW+uC3AtxZlUeuBVQsNFI2vP4k06OXRpTH60V5ji0qH3gocnK+1jYjF7Ni3GLeDegX/Uct0DxXuea3J9CqwnqoI62NnlOqvMIcOSmTN3BuqdEeZucZmyibD8+qLHCyG3nZEITWa2Y4jRyVA8+Ckw10Km2bOiMiSTnaQ6oslJUsds0BK3ZKZknD6mSwlcPJcF7q4Lh5KZVK/VHu2f9qxRGsX0naIj+QoqBVKpbccfoj6WGG0/RwaeOqpRXX56rEJr6KJ4FfTNf5qbZKnoFWE7yU2+RUnYTztodjMLeHmt9a+Cl3drx+Jf3BRDyT/w1s5sqpDEz4ShFYSy9opPfM6EyWAMsyWixRWDxWEuf0UpNa22TIrx4q84knnbCvmk7D8bqCxr25hUDWoucalOiP0oArrcLdGqkJ/ksV1imMTtTsSVUApjMKdhszksbj5r3fmsLSqABaqvT6qTgAsLlr0+v0VSroN92jVN4uD4eNlVIWmC7NmXRT4q8MuPKzmEbJtwlfSNmNQsEj4rNoV1+LwX0R8CpOBBso4reP1L28ppo1congov5UxupCI1RboZIXTJ0phCHHF1/ByukdCOKox63Hrc9V7I+CxMcPDZENgm4oX3OceKa5gNx1kmvpzV55mbZWXjRg9VJjANmQTNLya855FEZt0UxlZfHiuluZtwtpqpuM1JtVMqRz27ozU5qo8VQrNYmqjpfVzMh1W9e/Kvo2AcypvcbmpUoYr8VndQsT+OjeqlOaAO8bZtMrNRxCm3dOSn5qfBS0TgiFehG4VditlzWFhKyYFdigFXm42+uzdY0uOgCm+7BH4jXyX0j4kU+QUoUCGOcpp7BIvbibY0+Cht5TUUdFF/KoXWyJ1moQ/CnM0KN+tzipRGGXAhUc3xVAFlZihjyX0cS7ycrpl4Gdn8Qc3UFkOCOGI7GBs19IJaWwxynZ9I8N6omG8O6WS42FjuKuAz4oP0oi3WwjZoKaqb69clJmL5LEaclIKWbjZiVLamSk1UVFLjops8lVbs1ihkeKzeFhe0+ixNO3NxUz5K6xpcVei43acAqUCvPMgu6gTaFcb4nVd49P7Q/3qBE7JguyOSkc1cdl8l1QOtEOaKrWavQjMfCtDot13kvZuV+GLrtNVI0KDGNLnHgFf7W/wDsafmV3fZ2A/ky81KG1jfCanEe13KSw4X/AAqLFYcdBPS287OUlL4govRQ7HdAmck12oTuZTuzxt2cgUbovBeyf4LOM3zVYr/NVe7z2GdndhcBSfFXiRPg0cU6I+rnbE9Snn4MVsP8oXdwd7i7RSE3uKN7fdmryhjg7NRSM5IQnGbXelhaeKAdwdKxx951AqOPmt8oAGavdpiNvacF9DXqsTp2SHiVdGarmrxVLMyszZNqmrzc7MdQpgzUwfJTiOkAvo2gDmvdPgsUNw6Ksp8qFTYbw2LrMblecZlXjhZqrrBIWXRjfpoq4nHIaK6M+J1UzkFJm7k1Nhj3QjzpszQiDPjZdflrZPSq6qWlE4LR2quxfByo31W63zWdxw95XWC9Ed5uWN1PhGSxUCoJLCJlNi3jebUKI5uT4d4W5Jrx7pmiRk6Shu/FY7qLIZ5oc6qfxBSJypNXIrfELC8FY2g9QqAs6KbPpB6qREjsUV9+631T8IkApld3EwS46p0CBiBzdayHDnelJx0V5xus+akxvipKXBMM5XSnN1Ekzk4W096RV556DVXneWltPRTUxRY/NUy1XdwvNTKmcgrmqvWAIIHVXVeGRs76FIqivNeQUb4E2cRxTWcAJyVaDmqCZ1VVRC8Zj1V5pAd80Wd2bw+JYnU0Fl+MP7LL73SCuwsDdeKlxU3e0OfKzuGGnvf7K8cmVsgw9XbJUuBUuCp5LVmhWE+CknDWqB1omnwVahYas00QuvJmqVu/9xRMSs1hFdVhA8VieFQgyW75K473XEIjQ7AhHgbGu48U52pmgmDmmdE12hTuqMKJvMyPJYHT6r3peaxMB6LiPBY3N68VheHDks7WAeKbBGeZVdmTt0VKkLWsYSC7NMe7PjZd/Hbeb7tApuJc4q/2h4hN9VSGYh1K/laeCk+Fd5yV/ssQPGk1IiVndsoywNGZXT1KLjmUNU0JoQqr2izqpjJ3onQjS6tW6LvYeRzGlj+bgojtHKg8baWAHddQrvGj6Vuf4gvZv8lffWJ8rLsPG/0CvPcSbO+fvHd5WSG+7LlYX/GbGj4SBZK2aC5i3QhSiCfNBzHAyV4cK2UzKBiGXIK+xpn1TPzKpVAs5SRcXlZz6rE3yTy34l9JBYeeS+iiOYfxVCLHCRFl6K66FKG3+5Pa4y4ixvkmjkm+SPgn9U2K1CKyoOYWE10WISOoUxibrs6r6N5YOSvOcXE8TtOb8Q2Gj8KhjWymQdPyV97g0c0WQZhuvEoBomSrvZoXexeL/dYu87bHdEdo1F4hiinglpJNiOhNcOIK7zsMV0J3wuNF3PboZhRfdicCi12dmaEWJvOy5BSa7CMk1qujILoEBoLDWeBUou6ccMT0K75u8yjullLCPxBRJ/GVVSGVtUANbN8gqo8Qrr4l1mjMz4rEGT/E9bsLzIQLZ9A+ao7zV9/hzRe7MqQzNEGD3RJEprtXzsYeRs8LBsBzRdHxOor/AGmLPqboUoMMH8jP8lewf+5XHC678YosLA0q6KlbxUp1ImDzUjQ6WFBls3UfKf8AcVK9eGhVINeqLnVJUw2btSu8eDLYczxXgnNXiog6InSqMMOnxRiMnTMKT681OG8FF8IYvh1W6s1U/Usfodghta3Qg0ZNEkWwzef8kXMlMqb3FxsmmiFJg0sfBNCrvd+PBMgirrHQ3hsQnIIVysxezbVy/h4ZxHe5DSyLFcd1sgOamXGaik8JKLJxkDJVToehTmaGVl1++2jhqnQ+GY6WynvIvbk+vjbVUs705Ny5lZ4B/wBym8+GqvAcpIwmGQGZ1tnUL2l4aOV1+HrVpU2/Qu5VammI3AK3hkbHc6KF+ZBMHKzwQNtKD4iu8eQZe85SgC6PiOam6886lVIC4lVoEeznSbSVPWxzHbs/Jd/AkX//ACRBEiNbJ8bP4ntQuhtQ13zKk32bcufOzC0kr2ZV6IZ8l3bchnZJvmmNG8g45cU5w4oN4OomDVyl8QknN1Ca8cEIjTQrvGbjvRTFFJ0og5rvGNLHHeH1kN7jLCqXn9FKG25z4oOaZEKT4jiNq8x0lJ7u7Pm1TIBPxMKzPkpgAH4nlSYb3yV57pm0Sq85cyi5xmTx2IrvxJztTZL4hJPlka2CI3/2mxmVLflsXHb3/lVJwprsXnzaz5ruodA0YpcOSuwqnXgFNxmUXdXKaEypSrZWvKy4dw+iw1UxQ6JkLSpUP8ws6N2Lvkr0b9irQDgpl0oY3QsryqQLLranVTKgv/EoU8iSLCNQnBuWcl9O0Ndqaeq+jjnxE1jjnwElfay87UVKrhZ8ItwSrwK9mxSJujkpPiBimYod/crsOTjwDUXPdnaHDMGagyyu3kHjMGaa4ZOThzXcO/tRY7IpzHZj64BziQMh9b7R/mq12L54K87/ANbMSJ+Y2tdoU1w0lbd91UytmDIhXY7J8x/ssERoPWS3yR+YKZLJ9bxV2FNg14q4DJvztu8nBBSbhCqpN2BWqxnJOialMkDQ2Ofe9LSmvGbTNCI0BwdUFO5izTou9PgjLIKdkMauCgj8TlceacDomu0TTrRSXEFSdmrrhQosPDZdG7QBlu6fVGCc21Cf+Y2XXH6QeqEYdD/RhBBxGmwCdfsDm6G8nM5zHRSsxLDWz8LamwsZvPosbp8hs+CICqFcaRd0K0eESN19QuSujirvE2957sKvirgyhiXjZLebohMyPOw6GyRzCbE8DbjnLkvooGLVYzTQfVNiNzCLtTOyYNUYEWjyJdVI5j+sh4/9pr4dXDd5jTZusEygP/D9Q0q4eKIdiCw0WeJvFXTT/wDkotfmplTsuQhPU8AhCh1iH/yamdjC4hSiN8QsJnY4fc0NHFZya1Z3Ynr/AMqknL2fqsZujlUqXHTiVe47ZbYLe8Gbc06P4Bd3GkJ8FOFFp+IKV+H6q92qPTTJd12KGOsqIueS5x4nbmDIrGL3NTDx0KcBlP7mOiOMg1aNGQspEd41Wbf2oue+nJXly42mXBVU25WB/givC2WqbDGQUtKKjiJaFe1f5ozmev3dHRSU5npZfYSutFPVFjjUWOCKc7w2NDqpHNdbB0+7o8Nju3IgcCsRTnTqFQKiO1eGYsB1Tfu63psZFAqnFXxk62YQbZTYMMrom/d0t02JOsqjDsqNsrnIL5pv3dB4cVNomsvVbiqJKR2JPapwnLENjKzvBVvyU/u+GRBOVJhYXW7suio4qptmDJXYgmFehHwUiJHZpumo+7l4VpW0BYW0W/LxW/NY4hCotSq7EwZKUVvipsN4WUop97PxX0t7x+tr9z2nkrzd0+lhdEORW81byuw2+aqVIZaoyU9dqYMljEj8QU826i2+0U4j7q1U2uVW7AHEURB4otOYtuhSHiVyQ5rqmo7dF8J9LC05FFp4fdXuya8FVfC7ksWWtjm61sa7wskFLirjfGxvRSY2ckGu2JfUU4iv3VmF+Ky6R4FX2bumiDtNmQpZM4G6lBllbctkqlW6Fey9VndHJddsfc+Yorr6HW2+3dPorpzGxJTdid8kGlT2pyNbS4nJFxOf3cpUaFYptREw4KeYUwjyV6VLGuXgpcW7F1qLXUIXgJWynlbNtG/EUGzvTr91sKq4L2not/0VC0qd1w5hXIwmNVhdeZ8l3YydmrrRu1FhGhRQ0dTYvAT5Ivymrt4yHCyQRbLPiqqXujeV0CQHBGXu0UmNnzU4hvHQZKQY3yTgzK2f3PmDJY2+IWEhVC4Ki+ku+KwDyQjtZhOqp5It0TjzXkhyNl1kqZ2zpu+tt7WwlAe8alF3vcF3kSdz/wCSk0SGgU3EAK5By+L7EyC1zWl9AXL2kFNdFLCHGWHYEGFKZrMr2kFNhxHsc4ieHhYyK18KTxeE17SD6r2kH1XtIPqvaQfVGPEfDLRpY2AwgOdqvaQfVe0g+q9pB9VMNZE/K5XIrHMdoRb3UMtBlOq9pB9V7WD6r2sH1VBDf0cpRoT4fUbDITc3mQmvaQV7SD6r2kH1XtIPqvaQfVNZFLTeE8P2yj3L2hXtHLi4pt5pDJ1KAV+C+45AkYh6o9U08rXHnaGjisJN4WN6IqSLnGQC72JNsIZDVYiGBShNnzKm907LsMTKLXCRH2AObQtqFDjj3xNRWe8Beb1GxE7Ufewt6KaixuBOHpZ2b9Nvy2YnUfOyD4/KyTntB5le0Z52GHFb0dxCfAiZt46iw/pnZLXtDmngUY/ZAbo3oenS3s/6g2oH5DsQoL5hr3SMl7SP5j/ZQmwnPN8Em99kusaXFDvG3Z2TFBqsWIqQFtBTUrfxK5EGEq+2oFUwc0emxPQWEWzQMd2Ae78SuwWljeQqp93EPUKsJ/kqiyJfe1p5p7xkSq/YInZXHLG2yLD4TvN6GwNbmaBQ4I9wSTgDji4Bb2b9NvyUSWoW8fNbx81vHzWZsg+PysP5G2MxHuiZObZAi8TNth/TNkUTOTePJZnzU4cd45TmF3UWTI3o6wRoYlDi8NDZ2b9QWQZE+z/yt53mt4+a3j5qpOx2b89nZ/yu+xzYwuknYL01ed4DSzC4hcCtxqbGcMTqprol0O5ql5y3PVXXQpjqnAbrswU3lVO6bDrH9di84BztSqW4wJJwbVs6WVqGiaYz3s+n2CFG4A4ulkLtQ4YHWBx3YQvf7Wd0DhgiXjb2b9NvyUQAEmYyXson7SvZRP2leyiftKk4EdRZB8bD+RtjIbBSc3HQWdnhcausP6ZsjdG/K0PaZOaZgqFH+IV6qLqzGLOz/qCyEWsccHAc17KJ+0r2UT9pXson7TaTChPfL4Qv5WN+1dnc7s8VrQ+pLbIBhQnvk0zuhfysb9qLndmitaMyW/YD3rqDhqu57PLrwHSwRI3HJqlAaJDMi2Q800CjWi6BZxUvkpxMI04q6GCSESHu/JGWelkjlmpyqE4crHdU3oqWYYhC3h5Leb5L2p8FiJPWzvu8kZXpSUwSFMmf2Fkzjh4HKLBPvBEGhFCu8IxRje8FEjO9wTRe4zc4zNvZv02/LZH6Ysg+Nl+LAhvdq5q/lIH7FdhsawaNCMSM6Wg4lPjv45DQWH9M2RejflsDk4qN+R3ys7P+oNrtH6hsj/nHy2u0/pn7DdY0uPJScJFCFek3KnFShsLlI5od5uoFrTIrccsLGt5lTixSeiw3R0qqNcVuHzUnQzJXoU5c0SBQp/RFDmp6KZo1XIYoqlZqd9wVIp8QpkXhqNjuLoyu3uScYcpDVFrhIj7D3ROGNTxsEJgp2g3v90GNoAJBQ+yg72N2x2b9NvyT40KV4SzC3of7Fvw/2Lfh/sXexiC6UqCyD42Ds8QN7kgTdxFne9kc26N8XZkc1fjRHPdqbT+mbI3Rvy2ITXZuF4+K7Q78ErOz/qCyGyCWSLZ1E1vQv2LehfsW9D/YnRH7zjM2Pa2E194zqV/LQ/3KFAPZ2APdKYdZDa2C2JfBNTJfyrP3qJBPZ2NvtlO99hBbJznDxJRe7Mpzor7rG5813HYxdb8Q/wAKQBJKvRJdFW3MvbyVQR4LIrDDcVik1ZXuq/CcinooHRXeBVwCg0W9521Nm8DyGy6HEMmurPQp727p+wh7d5pmFDjNyeJpsUjGwEAqaiRuBMm9Njs36bfkonUbUHxsP5Av4OMcQ3DqNLO8hj6B+X4Tpaf0zZG6N+VoixWygNr+exnZWmpxO6Wdn/UFkH9P/P1HZvz2dn/Kfs2EUGZU5YtTZyU7amSAYfJYW+a3peC3nKsnDmEOad0X4Qu7Zlx2M08CI4AFYnOPja57vD7NE7KfdxNsfI44mAbPZv02/JGDEndOi3o37lvRv3LejfuUWMwxbzRSZsg+Nh/I1BzTJwqCr2UVtHhOgxRNrkYL+rXaiw/pmx0aIYl46Fb0b9yvd1fP4zOyuKKd1idFiGb3GtnZ/wBQWNiRS+bRLCVvRv3LejfuW9G/coXcl+Oc7x2OzucQAH5lfzEL94UDu3tfhO6Z/Zfw8Sg1okAqbLi3OSmTNSsujxXvHxW4ECOCoaOVxhuhVmVRgWQWQVE6etoarvBEafZYcY7oMndF/MjyTBCdehsHrswIb44DmsAIX8y3yX8y3yX8y3yX8y3yUaFCjhz3CgshRYrrrBOZX8y1GJBffbdAnYIzP7m6hA/xAHgrn8S0RBVjtLO8jPuNuETX8y1fzLV/MjyWFz39Got7NDEIfEalF73FzjxNsF7jJrXgkr+Zav5lq/mWr+Zav5lqg9xED7s5/apDMq4BhYM9TxUlPanunkqOBQBMlICVoaEIbM1vT6rExVDgs1n6JxHAKtt/Wx3X7qXz7g2J7MjNb0uqMuBogdbbx3yp3XElbiqwqjSrmiBlmiA02y1QAsJ+6ja1eZ+SAXet3ofyUwSsypsivaeqN+V9ufNNwtcxwWNrmeqmx4PRUxKbmEK78Ns5tJ2MQlxTnalQ+ipvmy82Q5HisQldsJ5fdWHTIH5oKRT4Z90yUpyPBVEig/3DRy7wVumc7A9tCCnRAMmzXdv+iceByUndDbWblRgUINod5NiDioh0bYy9wbNF54q/EGHTWyq5KWv9AHa/9QiFjHbrBmVcMCLD/Eg2FGEVjheaeKcyM280MnmncpqA6NAiExWzwlG72aOHSpVO/jIb36XVGezs8UCEJmZTu7gRw+WEnW1sb/Unm87KE1d3ciwCcnJ8NkQRGtMrw4qHBbm8yUOJAH0bsJrxsf2vtUJz7r5YShBayPBe6jSSnwHGd3jqh2vtUJ78V3CVdux4M/eKab3eQn7rx9uaOoNrj8YDlIq5FExwOi1acindmdOc8PS3rC/xZJxLmqhnLYlo0KJC0xBRh+FNaOJkm9kg1f73IK9GeL3NYQ53oqQh5qZh3RrYIg3PlZQEr2b/ACW67yW75rIeaqw+CqD9nhtORcAhD91jBILvYcSE0TliKMZ74RbOWEqJ+mU7qV2S/wBqhwLrPe4p8Qf6hBeWid0cfWz/AFD9P/Bt7O12V8KKHe7Jotj9vibsFsh1Xauyv9qD3rLIkK+2HOJvOy4Jkftfa4TWNN6Q4p8Zow5Doh+r/myOH/8ASdh+1zmFM1bqLA08Si2ciQgE03rrm5FYCyIPJSiw3M6hS3mHMLvIeJnytD//AMVjIgycPJPeMgQphGBxHHWw9Amj4gQnN+ISQfLE3Lqi2HhLquf7xUyZlUYepU4hvn0VLJGvJTu3uRUgJdLaWZWVZXkjcxBScJH7JMJnaIBH8SwSezVXe4LeZyUH/ToTr1zE881E/TKf1K7D+nb2/wDT/wAG1kVubDNDt3YiHOIxw+Kk6EYTeLnJ8G+2JdMpt4qB2OLAEYuF57SeKaWdhbCnS+DknyGCJjao/wCp/sv/AKf2o1/6T+IToMUSc31TYcJhe/vJyHVS7i5zcU3/AE6A++6c4rh9qbeyt7yHu8RoihEIq3MIST3wnFrm1mqlj+oUnQIZ8VebAZC/Kc1OVOIXewfFulkaCTjyb4rxQH4go88i4BRWQ30FE5wNb002IOKhxP7VB/Mp5vO6Fe7S2/EdXov5diyhM8l7Zh/uWFwPSyivRcPLipQ2gF1JoSE3uyUy4HlJNitp/hNeWyJ0U2427GGU+am6G68Phr9lvMcWu1CuntUSVl6FEcw5TFjREiOddynwtcIcRzQ+jpcdi9Ce5h5FXX9piEdUCKEK/Fe57tTY0RYjn3cp8EYIiO7s1u8FMGoQMWI58tVchx4jG6AqTu0RSPzfbL3gRbfbuO9FTI5oS3OBRbKYKLNNi81d7C3vebYweKbD0qUXnIuLk6IfeM08cynwj+YJzRnmEx7smmaPbe0uoPZsUoTA0ampWJ7j4qqndus+JykBXibLxN6J8rGFMigYRQ8rBeoTVN81NEsFLcbgFdhmQ1H3HrunNTBpY5h4qcY/2hBrRIDhZNza6ql4eK9o5e28wpX2v/KrwXew9/iE5zwckXHMqHAYcbpg8hY/Q1TOdLIggm6zVe3Z5FVjs8ivpIzj+USU2QhPU12KKUSvMItvAzVRNuqm2C2f5VeiC6z5qQxHQKRNNFmr1T0V2ECzmpvMz9ybrqs+SmDMHZc0Z5hUcR4r2j/NVJJWVl4eWq/iIX9w2GxR7tCmH8QQgw/aRPkg0eJVYkzo1YIJPUr2TF7KGpns9xnxT2qPct/0VXE7F6HlxajFhb3EfcrRozKDWiQtvP4otBysvDdcj3h6DVYWNHgjQFXokYM5IhpmNVPNpzC72HWG70tLXZHNXX+6Z9U+MQC85T4LG/wszX0cInmclejm+fh4bEj9VeaZLvAJB2fX7kBjcygxuQU7eTQiTxVASixyk4eKkHPW45ZAdSpxI8Nik198ayRhRNx3orvDgbWQG8N46INDGyHJezZ+1exZ+1Uht/bZLZkpH6l0I+9l9wW94JXtvvTm/Log0bAbKWtlepRNlL58FhhgdSt+XRTJnb3D94bpRaaEIxDwTo8TeicTopNnEPJYbsMKsV58VvO819HEeB8RNEA9/eO+La4bNCNgOPBGXGv9fHVT0cLAxubl3egtbD1KAHBTsMuFoOiuMM71vfQxQ7w2pjMJsaGMeTghAhtLrtSAsbIktJUXsYn7V7GIsRaz1UyL552TcQANVgvP+SwsY31VYpHSiEeMSR7oJzXdw/aHj8KvOcTPWyj3ea9q/wA1NznEKep2KKGeX9dMN2Tgi33TVtjj+AGx0U+7QdVEdwnIWjYGrtgxCnONGzTgMrCYfHILcl1Kxv8AJYqnnUq60XGWTYc06O7N52Q0uxHhZngGQtaz3c3dEXGjWhOiOzcZp7xut9ba2DYd0TabuwGNRZOctnP+ptiD3ShFZW5iHSz/APVZe94ifibO9i0h8PxJ3d7vBN67A5IrnYIbcyJK63f2C5jbx0Wd3pbPSxrB7olbeiOkPmpQ8DfVT0qnu5bDonxmSl8ZkgBmaIsb+UWVrE00tc3x2CFEbpW0NaJk8FL3veKe7U/1a60TJV17S087DBd7nyT4fwlOE8mkJoORKZBbwqVXcbmu4g7goSPlY0zlKqcVP6yeTtQspjUWHU12JDFE00V6I6ZsiO8F1IsnZCb+FQofVyhvdkKoBk7oy5r4ox/7VM58bRZe52ByLTk5FqAbUlaxDmU53Kf9XDmmRC7ntLRf4f8AC+JhychEb4jVX2iUwpTtcxrpB2ezd0psdVz2SpW3i0T5IsBzXtG2XveNAi5xmTxR6WE/iXiLG2MfOTQ2vJOfwNB0VK6KWcY/9qnxtwjxVM9VRPbZIoH32eqvt9o31XePGM5crH6uw/1l0GM3vNDsSaC48lPuro/EZKsWEFXtLfBqe+HGL3NE5XbAOCnsz4OobNLXJk7Ty2IXjZF/LYRzT7IfjZKZkqCZ4L4ozvRXnVcVRXn4OuayvHmtArrMtUeRRXW2/aIYyZ89iTWlx5Kre7H4kYjopL+A2c/6PkbcjtThtk34nZK/2qJe/NQeSl2eC4jkLoVIEIdSV9JAYR+Eq/BM9QcwnPeZMAxTRu5fIKfD57RaVXeFCpHMKiKd0TTZNNZqUbH3zwoNE13wusdzbY9nionSzo6ySvOrEOQXePq42XohApSan3jfNYReWI+Fj7OeyS2ruCma87LsJhd/hTjuvnRtArsNgYOS5KYOBtG2B2DqVdZicOI4WXWrEJt1H9D0tyWSysyVLRH7QMJ3Wa9V3XZJUpf4Dor8RxedTY53AWMfPCcLuiewZkhSC5bMlMChQfwNCpqaKd0TeiCupx+ESRNg50ToZ94ItOYoUPJEIPRawzLrIo8bO8fvrvImfyRMWV78SIwOPC6LKVWLD1tJ1KFhBMlvBbwWYU1MYXahXu0GQ+FvFXIYDG8re6accT0GxJjS5XnASV5hUu7r1/oFaLCFPM7OEE9AqQInkqwInkpOaR1U1JkMv6IGPJsPSdSmwmGRi5/ltujNCGPG29q1ptrscyjqKog8UWnebRXUUQggiVe+IzQsDhwM0CONUI7cnUPVTCD/AIgrrRMqThI2RvyrvH5/JXokXwC33Lfes3lYYU/zFUkwclMkmzCJoN0tidZWY3yW+79qw9oHjRXwGv8AVYsBUxYXvMmtEynRXcfQId7ucVJjQegRIEhorhZPorsg1ulk2w3EcgpOBHVSNDt3XboCI0tfFj78qDT6ndKyWSysCDRDbLosUFnkqC5zBU4Unj1UiNiQBJU4pEMeqvRiJ/j/ANlKBAcRzwheyhjzVYUIruojbrz7rqgqfc+HBe6xvkFJsVrjyKgP5FqmuiJ0RdZVM/I3ZpVdLJrqhE8HKanY4aOsPOiazw2O7ObPknQzxRacwi3i2q6hB2hsc93FctqkJ/kqgN6qb3l3JSAkAsJnbMe/VfiOSm6ptm1xBX0gnz4qbTehlXmruIZwNzOp+oDHMvAZIAMlI8dpkT3X2F/xFRR+KwRogxe6NE2COGI7OSqVkqC3guCqbBMKYsOoR14FSOYsvRfo2epUoTZc+KMLs3DOJ/srzyXczZ0tBeZvabrk9rzumQCD25tM1OHvbzeulkgro42sgt94+ihwhxM/BajmrwtvModNVSbXDgpRPMKhzUlIowzm35KSKiDnZDZzmp6WUysD2q8z/wBKJLVAqnUINuy4q+7dHqrjclOd1o4qkWvMItdmEHRZkmslSCzyVBZeJAWDEfRVoNAhzrazopaBTOSnkFICyq5HMJ0MRCwOzkqRB4hbt7ovpSXHRqo2EzwmV7R3kva+a3YTlS8z1VMXTbYzjKY62Quk1E6rvH7jfUp0R2QRe7M12J/VtI4hSKm2o4hXhUFBd63NufSxrxk6qjPbndpaVLibYzeQKi9bJOrDOY0X8T2WRJqWj3uiIdQ6G25BYXlF8R16K7M/4CJeFmQpCybslOGKr4XDirsSjtdbbw4oRBm1BwsiBN6p5+GinqroyUmGQHG2bHEdFM2B3Fma/CMyu6h0sk000W6xFzjMlSDg4fiC9nDVGwx4KsUjpRYiT1tA0QsYnqbvKyllLKiq3SFJGGwylmdiikTeboVeZ/6WJt5AtnI2mKzfaajUWMTwMjiChflURoqSZJsMcF3LThbnzOzVSCz9FxVSPNb481hfPZuceCr52X2Ze81TBmFcRHu8CpUEPRyiQ/ibJVG7Zy2Iz+FAojtXW4DNvFpX/wBxDuu1/wCVNvanAfmCnEi951d/su77LCEukgpuMzbRfEViNk8naq68LFiZropgq65SKMM5GrUOS6hDkFP4irgVxu8fRSbZzsopJzB7wQY3eW82fVbs+hVWPVRJUszWapaOVbOd1FNKD+BbNVVFM2zIwtqVfNjjpNTnnbN/lZLirvBykmt0FsRuhVNx1QnM0Khv/tUPyUWJwYSu7hnGczpZRkhqaL6SJ+1XIbL79TWWxjM1W69UmFhf5rKfRSiB0lNufzW6twrDmrpYHO5KkNeyRvQy2eYQIdI6FSkCphOau+b7OIa8nbVaRHfM/UCyirXaquSvQv2rQ6KRz4L8QyU/NMKPkh+EKfEqtXOzXPaMaJmVedZQkKj3eaxXXdQsXZ2eC9gfNexd5qkDzKwsYzoFUzsvcXWDonBOaeKu+8yzU2hrRMlCDDrxcVKyIOqCopnOyQVUXaCakMzYGRBNrhJSzacirvxiSLfezCun36J34apw+Fyp7aKb3RXn4BzzKwsrqalTe6Suw8LfXZ/tswkqrp+CyW76rKS37q35oXjmr7YtbN1SLJq9DEuS+icU5sQAOaijCiAEGktVfbOJC10623YbS88l/EdrcLwyGn/KnkwZDbaDqpsoVI0UmiQGxqVXYm1fC7VXYv7rOTvmmHmmN5rku8P9qvOVK2ZKll47rVcbuj1Te+FOa9myXRCIwXaylZPuisUNwWSzWYtGYhjeci3SxnROU1z1WNv9wVCCt31WNzWq7CEhxcVIWhyLNqu9Er4IzpYHjgZqR3XVUjvNqmvGRV9vHEE9wycyaiOlhlLxRix4jDEPosDXP9FQiGOSznzVGnyVdi71CrX5KTK81U2z1KzKAmgsTFg9QpRYICm0eq4+aLGaozlMoq433fmiH4gOPFTjQ2AnkpiGD5lXOywJeCvxJ+Kuuz2QdeKmKtsDHVNvNTDyt5yqHHoVUub1VIvqs1wVQqr4mrDiZoqKubSvyhS9wZ81NTc5YGU1KfD93NvS2SENuZzsuxBeGvEKcKISxfSOmgdFTe4tsxQ2le8PFUiO8lWI7yW7e/MuSv6WNRVFRar2bR0XFbuzJSye1SOxffuD1XeO8FfEg4JoiCk5FSzacijCObcuivAY2eq7p2Tslf4sKidnnWVE3scCZDN6XErFKH1WK89YYTPJYi1qlDbPmVecZm2b/JaaKfunYkFdFgKB0TWaqVySkRNTE7qzkU6Oyt05aq83Ip2qkWm8Vd48UxBrcytXHigPEov0tkBVYmlat4hTFQr0PyTnOG7taKhmsTB5Kkx0KpFcOq32nwW4D0KrDeFUyV6G8ByqJE0KMqF3FXWAu6KsmD1VG3jqUXxatyCw0is3T/hS7hw6r6R7WDlVHuQSOHNTKcNK2UWMS6KbSHBcVUh3VYmELJ63XqkNyDGta1uZsulSQ1sutCqs1muNtdjQ6qURl4arDEl1XtGLjEPopxKD4bWvHFC9k4eRQnw9Qg5poUZUBxBOYd+Uij2iLPHQKUKAQqQR5qghtVYp8KLOezIgFVV16wHzW6q0UhUqZtuFNceBQLSqtV01BTmsde/whDyPzU/+k/P8Js8bGdF3pGeSlwajLNxRYNLQ7RTapjAeSnK83jJXmlH6nJcVvLeVXBcCsQCoCApHMa2ZK6PFBoyFk8iu6kRf48k6K4ZiTbGk5ZFFull9kMuapVaVik7qsiFQ23RUqR3zvWTskpAqkvratC3AqADYIcndnceYX4xuruX7py5FCJxYU2549FKE2cNlAeC+lieDV7OfVezZ5Ldb5Kt08gFhhtaPXboSFvqrjszUnhXauaqNefBYWXBqVI1J95SImEWxAv4eJ/adUUeiZeJ8FyCLuJUyuZ2LzTIqTsLrJgS+sqqUWJywi6NSp7x1NgeOKmFPJuqutGxde0OaeBV1gkNE7rZCdxLbB1KMS7jHHaiOlUZfUb23ms/q8FKix8uNUb9cJUR3Ga/4WfoqO9F7QrE4nx+x1Jos9gP94OoUJ6I9ELGBNT9otJmB9ZSzCZK/LFqq7F4tmdj/xAArEAEAAgEDAwMEAgMBAQAAAAABABEhMUFREGFxgZGhILHB8NHhMEDxUGD/2gAIAQEAAT8hWN+EGquA3ig/ozs9IpK01VyzhHsiz+OC7+xD+qdPd6ng+mdz6U5g9JVSu50YTTmHZSuHSbZd9vpwBs+8rju+SVgiyOYYsrCXid7In8xJxUzXY8MmWd8JAchzWfeZd4E1veSl7Q+eFrVuv00eF4cZcerPjLgroYJeTwS1HusnWh6FUHeMVgGSaS3gOfzvUaonOUK7hK+gan0i39BM7x1itZNKQ4ED1HhYH4EJ19FcCXBUVV3qH1AQm31MOXkjaC4dAAf42aofpENV7fVd6KSu0qI8XE/6Ttkvnel5jxO7XyoYzaAMnkgsyFg0Zc4kL3WwSuDQHQ8ENNjmAxdkFMzQeNj+RR812JkPUymuxMVoTDWJSwHhlAvLvBDIvJAOqwTWvhlPZl+h6xDT0IIpY2ufjaVZR6mLNQfEHs57zOwVB0F/xO8QDeChA2hYMxBi7FslH8zNkPuzRYlNav4jfupOGIdngz7Ei45THAqBvGsYl8Lne5MJzPvZUywAI7VbwTDJdIRmoWuYvdCezNGpxGlfELSjrYfad12fG80wMaVMMv3Wz3Y4fW1LSpl4lfI9oF6qmDdiWOvghkslMLYuH7Hc6ULv1K3gJ4mvR2I3X8pYenaUCdmawb+p0mI9Ueuhge8D/lnb9k7Xtim8r9H0gvFwuzSF7w7wCVlJTvPBnjPGUrFeKt8zKh9wuau/hShVfnLKaw2H1jmdoYU6h95AAiI6VLu6Ym+/8IrSV2lzQ28oFQxq4HnJ77BhANDgTQuWq1d8Gaop4WVrENhMFXDMJKNX3jdGm8/7UQ2Y4f7x3SVyeDenXMGT8YVqr/pBfCB8xmdhjkqOmMAfzLgcn4OIl15NPxtPDyGNIXcpYV3YVqOHAeTPsAJrQdlHuxoUO1vux6GUXSjCLFvdX0uwMWGjredvmCJ7QzGhT+YEx0LZLg1C0yy/AlrE1bKktYiot63lmf8AOaRMuHdt+Jr2pX8XEu5fl0NY31wS5VqRoMO5CIdCoo9A5jnwiAJvLX3iYhc10ei5lvhJyxgem+lEs18rKBa+Im1vKN0mjL5+lW1LPgwQik7kAtj5JmwDAbpseE60Sut/Rd2lTKwpoSzBQiKuyP5JgO5gzsWv1cSzx7SjPtl/YmPvHV+JZrcv+tI5hvUvMfR6DlMeu29+80riD3h2Ylf49IYMmzR8miZ6+IXMKR3h8vq/5lP62emgA8y/+WefpwapHHMuZX1A9Jry4fu9YD5ExtovmOJpgxFNyMxgbHN3AwbN+/E3htBomt3wM0gvLUdVbzO4/onz7QJG3W+UaCYR9oaFlrqVlumDsge6NKXUsPffraRtrNI1i41mq4J5YneNtegV2gaiB2CG2KDL2xH059wmDmClDGs+ImZpjWNRc4E8zvT/AK01lVGMnc0mvqcYJVE8NIj7kpGx+ZlpNZbug3tK6asw19pSK9zxMWrFM1cNJZyHia/byTQXRzvWQVuPj6i0AbzOxK5ZdgOVLMzcC5ijeW2Yq/Q+hM0G9asMlxFgm8+RfiahPdd5aDgJXqwahOwtMSh4mbq3HIQgz5X+IbPgckARqyTHmVTxZuNlPaEfhVjFpcN4Esnm6IX943KEPsaeJeeV2eZUGKXDrLymVVs7nsTK8YGVqfys92UqDvDc29SE4JW3hlTwqPbFMl3QSeXsTSlcNIX3wnBWDxBRZAFrUELdq7GH6rjBmSR4zKdnpMztNVbyUZr7XLj3lmW+J0UDfpJCnR0gK2bfaJavVNGrV9obqn0MyK5WMHs33ZlhtPmWZlQDc8IFwazzTVl6y+euG0AqzspLh9yXzobPM1p5wyzuJT0vps1y6QfWm+hD6LHpCGjwwIzr18dCwnRd9pRjF5m4X4nn8RxkCHG8bWhzvLfVLiqdxliYW7eXmBhHQRNmKgUhkuo3Xhps080uZfKwdYDnaVKvSHRYTsjupwbsvbjbhBzDsStrD9HMXHgxCcN38Suy9XeuXgnrU5EV6RoczkrD4IWI3Kxc2ua5yIj4YwsRxM91svdBV9otthtK/RRuPUJS1oJeVb6mDzuuU6N4g/4MOeRvBF0JDUZoQkK1mBOsuk/TaYujY16t0yougWfM9YDMcsJng+JVwwO869GagaPZB2Np+YrXhMfI/aK0fMPr/YlSrQHxP0jSVO8PxF5uzhcQCHbbC47E8JS/ATBe7x1I8qe/XSopaFFqqyjLiUWLf4gomausdAPeyxVNNT6RgxMANPxS4QRjY8O8oQ35WWRXsNDtCBXp5lcxTVEtoOkiccMvdBVwtECpmabnvE4d5ebDTDSmHvzwUzdklTuPL9MoBK74V6S5N2bdNBIehBg3x57sEF3G16/BNOXsRF5wwsKSNEu7RlSUyhsrVx6Xip/0UjdWbgdeVuS6QpuakW9CxW/rK1WeaiyWE1PYRX1FWe00gOf2krwnxqekuPdG+yDKHwnmJFpKSz5fid6E5fMSLmjh6eTCIlFbECMjzzphKVmVhLSNXPebX6Jct0D1jSDBgsjo4mCtzEDMalJD0ajW78x/buEFNPcZfFq4Kewl12rhfMnqmDrKc+HRjtr5gZ0CBzpqdp2eZZeLV+Z2Jm3x038xG/G3ZUCG7LdsYukBFx2IzHRHCZr4hfK+0CaSxZF3FhGWdazhAEP3hv8AAfaaVTwRHxPPTFRts9YoynSVjLPV7z2aLpgXs4y7sOXj2l6pwGPZAogNR6ELR8BFR21VyllzMqyj0haAEcu2KPSLkuxyuCXfSxYVwKvibWfCYandZWOeiZaaMELOVmmpO51AeWL5mqu8xil0W+aJvANYb+IGg6CDtCrKostssSFy5GWAVOz8zMVHWKZinsioirqs/wCvbDNHOrsTIXglnW7RK9wIzLzKA2Sy35Jj7k8zMLjcirQbc6zFfP8AiBC/RGV/vFW7QWz5IwoxMinIiClcW8JayXLhAKBo7drwzXbaTCmHJR4pBdBnsTS74/l/EwFV4DQjgXf3lld7h/EEQFWCt5os+ycRLl198kV4WHu26TUWgspg/aYF7zKOWNPFDotCmWXodo+dRCRWb0JeLHd6koGwh4HFO2jHBSwlUGgjM3ff3+E36tEfnAOY6oWS7zdDk1grkPdEq3WxpAZGILy8rlB0wrw/9nd0Jp0uGnC0e0o4l+7PcSwnUh3uQfiZ94fiGiTdUzT7zIa/ZG6A2DVgWj2CpZ4PRMJ3hVNVfPFQQ7aBGfNdXSJqrArAYnPFL5TWo4DjaP3o4lSulwTDD5+0NAB+JoQ8pi7UtGtER660uU6SzHFPeJnDdCXziVTxNAaP6I3ZIY9C4a+8rML0fwm7d9D2iLmLl7/zEDkYR2gPBvCxu6bwSxhI3oT00Cg2ls81Plj8tcO88sQtjATyXE1DTJUK6RT3QHVL37y/Wpr/AAmUD3hDMu7QipM2B6Yjl08pueV3ZQqYMpKyxu5qkVH5jZthJr/IRtBJeXMWG9vHog1QPLMtprKw60Ds56ZJxf2RvXeXRrZ6ECcoYjjGHcauHPrA+DBnwhlWaryd5WbiM2Yi8qNSUtTx1hcw271AkC2pUzPGZZBsMBvEWT9aN/JcPaX00t9un1PkZZCOwSm9DvALPpJus7qP0pUzs1HzebS3uSx4wf8ARL/TpJkCsyvxFvKrReUHAEyc9LHehFnHTPBB+Uy80Gx/WJjcamihXEj3CEYfUp7XjU+haZcTT2/aWg+2URaoktfqJDXD6TRcs7CNrnab7mW3y76XHaxZMvYITboqiAlYX+hGSYAEtFaf5yBgAvTD1lC/oxldo/wBwI4OB7lwNa0lheuv3jzw0/0MMqhxo95cbspBhAL+5ZVLbXc8wdgW3xAJv5ZmOSKki71HrLyFK0dz/k0jRl/lWFjVF8p/Xopam/4iytmna77sDJnicQ6KQ0uY1IBLagPeaPfSUFfATRCCKlsffF+Jh/PC+00VPiS3PTeEYaH8CopF4HKMXfwQFrFJouQWBNCKvt/KYk71l8kOZ9tC2OIMzlNpnTRl+iLFvhwq/MCp/Y8s1YzeAhirwmam2NXrGfS00amrxANl3aYwKwIu4INK2YtzujQneG8ZdQq5FM9g9IVT1PMoJycYldu1mHfskNubV29JUXot3A0jtnAJ4G3BXmSKnyJQQyfJ2A+YZBugZO5KiwcDM8eDv7TTzZfwTQVHvOCeCZlHyzT/AAKJtsCaekxVHQJxXJBoQQDd8Waf3i4gKtLnnvEuIGVaIbnED2vQdDt5lgXqVFarcLyaTePqPlMwE58usAi8BUAStJoPPmChTSi4lzRnynBPLRkGcNf9RqI7o3GFugJXGoweMRZEvmWJ/Sy4tX+UuYSIXNvMbXNbzGvTGAVC4ZXrtMVR/wAksrW3oELxJTjCXDQZv2dowAzgwr+Jum6DWMti3JsxTeEWq/iHojbZQeoJaQD3YNWX2kbwm+R6bSx7aXvizHBO58frMPFn3IHZN+YMz7KcQuGIQmCkM1o8BGznVoHgl/292vBtEbL3LlN95Zavdl6dwR1agtUxqSgGA3FxHvbxxqwDIbefMyjIpNRAPmCLeqy7cxAJ2TfY8Sttv1b+USAkBa0TQR8xwMzIdDzMw21o3ZdyiWN9hCT5XukSjh4S3NNEyooX1yklP4JmLr+rWXFuE1gHk5iO4G77SkLJk5xgRRompKVAev3grwaHvL/xVhh0IUtWUZUccREW29uLiysZ2cRdH1ZSm5s+SCBncyfxBtW4G/ErexDxJ1owdd3af3ixkiCwGVhBTRvk8EcA61bvTbpZu5PYnc5fnpT2x/IgPrhx7nTV3MJw4g35RjPIl1m4jeFjY0kaYzl/hPHEOjCEusqDA+T4zG7JNB/KWdEwqemqz9Nqlrtq5gXVDsaswavBgnZlDWGg0ljijxAirg/pKlYHbZmKEtdsqDb6zB+5vD95SHBDWfbJZbhI2vX9VMTzh1fMZrsw0Iu0F4znzDs3d5jSdiYyyeZaGbi2maVZRmxHw4jr13eO8u9InEXR+LerpBDZI1vSMoE4P7Jn0nZ+6NW2dz87SvPPjS9eZUqNlU1BYwKjd5ZTDuhq5UgbLvPhjgiL0YvVjwF4SszaLp5COB2l7uiamWMrJUmz+8yjhzfniCfjpmt00/5gu3SOD/AQmkuJkNeIAo9zEtpXduV1oO8fMVP2DYcdTpfcGn7ELwvRD2qmYgx+D/vW1HJvPMJN3J/HU27ME2nowPXzGUTbfhZb9ghhtP6SGopwvX/Eq10tDd364Tqw6resRsKd931mPR6xbYuWaKRuIaK5jIGA1i2hhaxGtbvSO6qVxKr6zBDdFQbT7EFw02AZVIORGOgUMRCwNkd1SFAdN33mfWP3l2tqxjD6/dS2xufaYv7o9ppJatuJxQIuOcrs6BrGY23LyvWKdgKZruuvP0CVBa6BLAgwX6zNbxXaU4JWYQ7zboq1atYL26WoyejP2nMGmxRNyDXj9qSwbT+v/XIMfoqV02rqGeu48p2u/oRIWU+Porl3Z1YHSnBNNPp7kIeN4+1ZHKyQqiNtlfiCrz7R/hNIll9JQqfrBBCYP2JvGhf0kpaKmVR2uhsPMExazUwguSuhdMMyGehonJGKb39yNW6NZSNTDwSlXkYYjDbLD1LQhWt/yqVBC/cbQMdi/nKmz3JZjPwsvdqaMzu5ShE1/q6s4l3sz3UjDjgaaR1vC9O0fo1GnTk4m113QKUBsTaKcVx27/MRtQp/17lzPS/rOt95n6FJSUlJcZWJWP8AALl1qcN4oIX9TeJaxE24g1e8dcsTCVh+O8KLe68uYEsuDErpej0Mkz7aGegGDosANqjNtnEqJjYxF5Gvfm8SjdDK7J2mfi4Ooz6tzR5YgYey9V5xVKWuV5+j23NpoRF6Lw2m1HJozCeas7P1uk4RawjH/AY0iqtbXV/2Lly5cuX9GIz0YL3mZntPaX0OoHS4PR+vWYVSmum33/uAcefhRoDe33mXV7IzYcUAY3LbnyQlw2JxLfl+jd7dLM2Y5HZgv156zUjkGx3EbCglPMBmmhNezH0PZZ8kJUR+uJnlGox/mVgA30Het3zM/UHUfrMKDcleVOGsqQPQgrBCpPq7wzmOvR/1L/0rly5fQefTTl9pTlnrlO8pLlz1lIHiX2h46v1sYAl+fgcSUCtxg+ZT/ElxFcAAJnPfGJvLHhPSIw+88t5WAuHJBV9/jpi2+Udlwy63C65r50QIaDB2hVtDCC7fBiJhGW3LV/6THEqaa/8AsXiHS5f13L6pDH5e8G0YmilF4lOxgU5hVOhg6uhv1lKgMXv05NqzzMBzMXe6jGZUSqYdaJzKy9MIbDiCk5/0mk1/9oqbQ0j1P8D0FFPEOkluCyE2sml7k2I4ElQ2ViURTZjFWSrRPJsxoU7se8/R/wB8joz7KHK8/wCk5Y4/9wf428Yx+kdDKVAmX8UcwhdOJa8A3BoEqsmjiBUalNmJTY01lB4Jwoc8t11htTOlpkeZknK5+b/RW8f+6Q/wbdTWPTkV/Ed+kZeZTkezMGxuaG9ZRCqdF2mrntA9MPDLHGkvdURZl21Ltp4oTNtiBdvUWeJRzrpGCPP+dai1/wC8Q/w10NY9PSF4RK+Wdj7Jqy9MzGp5E7D5hWW008dBNP7yqA7OSUBD7MaO8HwynQZlpFwmMyguEHmGMf8AYVhoFf5rl/8AvnU+t0l9HqLEymr7QGxfWoKzUpL8x+8nognGga1I7CVLAF2lOnzVKY3yixQbMtCAiXtLE/SY/wAukVdMEv8A+AJtD6Tq6dT9gojjq67MyKdzAbPUmie9EMIbGWYav5Zh2vswK+2XfWxJQ9ryOH53MkyBWrDxDuT1yE1lrRy/yMPMLf8A8CazaH0nV6s1OzAqu3y6QK16DpENl5mzXxNQXeFWZ+dCaBRrwluGAhcmqlR6NRUM5hFLSj+uTtAqVI1bVBE5+YYa1vB3P8SI8P8A4Tmauh0dYCzQb1KIHrNQq5MnUmfNWA0Wc9mCLkqGZ6wQEOWeszkiKDjoTvTOYjlD7EXQOvmZeHRaYNkaz9OYiuvvI8Qc5OmNqB19Vopf/wAMQgfTo0GqFrl8MzAd7QzCnYdGXKW7Kekqsk0/rlBAALWUJlasDOpuPtGH7SCVDVFUF7TX9GGmsFrtMjl0SyGHoxLnGV7Qd9QI4YW0iU1A3MGuug/xP/o+n+UfUYkpMjMgoGp+Y1pvKF1WsKLl3SQvd8QGviWNmmZiXNeawBqNU6DwPdXwRTFoxbKCjBBA6NNmmmBrJqSvnWGYlwSb8cxHmu/desRoy7xgw8X85vOXKaJWHTJZmY6jEHb/AOINH1mFUbkNKdrZ/U0F54d5Uu18hymWsHuRMJzMTPQFG5wSnq53TwJv1FxN8vqRCA0KYZgxYazQIFy+Eq+pmVVHE0g8+mrWXK4Jr9v/AIh/4GswyiAlF9yBQwU0woNXDycQS0HJGqG6mbszq+8qc4JT5mk4Mz52Hx9GHthbcPDQMacCQzaVrY2QemlB42P7ijqFGqg9MFmUtm5UcLFaf/iFTD6UkF1rmaQ/Bc8ktWD6z92Co9+4dpqzuE11GT8I3t1ew5j3Wr7EdemR8I+09fLz9CMASnlHqexAjTeMs0axbT+pS/4M3zHQNJqGZ12h4QKBtCNSiY87yzLlsPWVS/EQFRkFYAoa0veYxm5f7df+oWZKc4iPlPGjPzAQroQneSjeHtJn5fGiP9ppNVSivO71icux4g8qspbyKWncGMsVg1G/TSBCmFrgQ5jbrMZQgQjFWZgpFe7wMLbB5ZfMW9V/EHlLQJ5oQy9w6Hd6S5hCyqnb/M9Atguf9NiPHBvh7yutHQnYAR/s2YgQqcO/QosoJukn/Xj/ALUf96H+zh9Egjby10t1RTpxD+yh/vI/6cNOysnzGABwnrW+3fTU/wC1FvRaFX32+Zbcek+un0KgBdpbP+4z/qR/1o/68f8AehHOwez/AFSkzh9OGJ6z/iE1f0sS1B7yYO0s4mZob0aEd4HtVDK1FiU2dLp59IMJprLQ2qYNEQb7y0jlQF+Zco/ZHXglhekHEK1lZMFxP3eD6YYGXXs6e0s+fwdNH2vipp1kkzKi/wAyf2hOEmn6NOHc95Sp+REZcJU3Lu7Nfn7SrJoMxLW63hwddLCd4lOSdwlGlP6UrqLsg4Bn/PwQsRJaT4NXklNFmNmwzSXfsZOlnM7h0FvlI2MJuZNRHP8ACKdP0/fpYbzuE7hL5EV/u5PoVywWqqehQyDaI6Jwd/8AQ2mjqfcdiEC7GbubwE8imXt3tIUKQcBMdr8zZUek1UPAJvX6MRFZbU+5AdBFE4ndUxU/dHR56WywfNK29J2LUhoHARbQremGmOY5o/sQZotXa72Mz4CNVDz0aUCatoHEh4lABN8k1/5qln4xHX5r3jklVlfeDoOVuB3Zpfj5O8wffI6vtHXp+i4RlpHZ8z/qp/2U/wCyl5Sx3eqiEcB/2jXB7QmuOtxTucJ0D+4/eMH7G50GR8C4R/s0MU7dY9GMh08B8PftGWg24abvvKj/AG9+lcLsa3Q/sE/6KP8AeopkeX6Pgfs9F+tuf6BOHQFHakMRLIGsumYDgYHQRJ7fpMOp9yX/ANs3MIBoEApha6phh4CBsfWXQ0gHKKoh4B+E+U+026VBl+Pv0XzEwXtFSGI1nvpCwqaDxiatYgyyxQ01cRydweOliOheXaOwUtuRN/8AHv8ARnzQeTDBARsZWnL9B0/MqV/u186RpNXXvPX8HX9lwmhzSLdZ+pfiH7F9p+hfiWY/CHQfp46P9bmGYjhBFpvX0cFxv+0CfsOTp+g49XFkA2SAJhvHG75hY2A8h/VxZ+/5hBceNu7uJX+t8T9i/Ef2L7RSRETZ6HB8FtqP9rgp4KAGHoBtCrKydKDWG8AH+TfoQ1goAN3amquOKkFXvmZM9WjjlmFga0C9ujCBtLnhFBo/YRGZrAR4ghtrxkyuZ9ymVR1K1i4LbV+DNMNKeMdkMAsZRhQZyiMeUGHIzK8qYtwh4wu7uUYbj1gTX8mK/gM1UfZLcr3X0WzkRxeYyOeRqKZCd3/QWVy74TT4m+1g8O3zAbsUOzNPn4ATRuWnLse8vdAnK9f0XDpUqUS79jLKi/Tx0eU9VBalDfxJ48yCE1J5HgJjBX9iOmX7GTp+04x6EUDoc/fWEC6P3k0E/b89alETtP2vP+Dg/s7R/wAbsx16cQQzwALjNhajMOaaFI7xppGtaERBQwkdhY1iCgbKJyj0mgpFPSDAhjJN9SIeradCKV0KS7megHH4MqXJdcQZOw+Z8JlU4JEDey55yDzLxTGLhbgJ3KWKitggEyOgH0Zr1p17eQLGlVVniJYVSO3+jt+vZ06U6CW4/ZfrD8pg4JqNL0DT5+30fuuEbEuBsMsf135n6r+Z+w/mHgAXoxLn6vaEvUq3FvPiAAmRlDgdguEtMW7ft1/UcnT9hx6VFqGZX3k+1Qr3d7sfmYR1+/mEBMv99dcx/QfmH7D8z91/MqeVVG7Lgf0rOVip/wBf/Euhaosx46Z1gmFSdu8P7d/EGKMw2r9Jf0X9d4lxm0bxUQC6UP8AxR7Le2G00a6f6SiEsJV+u8GKfAZWFB2M7/eFmWmq7ziayuOJaO1Y16RL5aKb+zE/gplGPux4NzhYqGWAsHYnwWd5wy3tW4cQsFoWMTTB4wmpjSY5j1DLQacsRirmtZdq87QejiBgxjhqnmGte/8AotrQE7k0lj4O8H+8Ah1+0Bk0G8bNekDg+j9Vwn6XmZ6PSp+j26fu+8UMXz/sSICORm8h/Q+OlT9RydLk/SvQbiXFajVwduWVWkyHOvgaS7g/d36fud0JXR6HQ/v4eh/b3Jp/mViaOhETWJEl/tM3DddT+oA1vM03TaZr6GnRmg/ky4TzcYZa1l5R3vQje+xAK3zFK1wSK68o9rjU7y7LRwjftFhLGYkswa5iRAAz55eoS9n+0JVxLR/zX1JdnKq7Op7/AH6Vqr5XX4+g6KIua7vTifsP4n6D+J+q/iM/Xss1Ixfv46fou8as2hqMLKvUnnwytz6TjvMnp/Iun7Dk6F1mDjMFS/8AR9oPDPdPjpAEAA4i1YDA5e7wTM/pdF+zv0AFq8GLufuP4n6T+J/yn8RpXYZGkrpcsgsUoMPSx/GDaKZP8lS7PQFfQGvSmaCv4IZ7RVNqE5i1wAolR6O8IitrvNDLENBUHOY1G0Fqwaf62Y+olcAMARBJprvNY/H04AfxRd3vEeyYkopXZ1YTf4gRTRU70qgw2RGUr/Rss+4Ov8+k/wCymnjd0ta/S8P8DhCf9xP+4n/YT/uJRIiA5yRIDHJG2J/x2DWw5yX0z6GnwUYlgulWR09Ohy/hn7iNxZQ5xP8AkM/5jP8AqoG2fDfmJAH/ABdCMj217WX07G4ALh/Vs/5bP+Qz/lM/5zDO9YDSyX9Hoe3+TcZRddXT6QQFpQd4wmwHk6vxLOyom7X7QYPMoaZ+hVFt6IAtJtWYpyztMdTrq0PxDZ6deJtrxQmj6McCw9Zsj6jDWS+IoDVmWLaq1ysBdCPrlotcDxLmTd3U1eY4P+xbLeZfeX3meX6G+ety+t1LeZ6zPMuX9NstzLcy3mW8/wCijKEOrpE6BMI1tqwrnQmZ3vMtq8UvxKTNg8RNw9NelPk9o1WTiGtdykIXQX0ZY5NmXGsl1Bd/uTOegzFsz0hPQ5MJqwuWgFQwRjTiAGPeBAaqoIBQFEcTvIzXpvNWb/8AmX9F/wCoFtECj6m0JqMNt8tnbRCrOJU26zTrvlg+Tmz96OUBxBfQ9U2cwMLUL1HcuYTvxhFdObvJ6RXAHZlYEbpO+l8dfKESx3OhfAR89JDs8k1KRB2HY5lWzwuMFIjvY0YZnbpdCOvTeav+3cvrUqJ1v6n/AGjXnpf+EKpprN4pQFYhkLDh7zfOflMw75oypOGzNUHCHHMOoASNx6LJTNkc4VCPi5lAOrcnszQYdTfh3ZpsjC6Fx7aQ7QrkNneazylRcS1YBr2n9Igi0oaj9NIAFBMSI+ZmPMlfQnTV/wBtEN9ejuNePmBQuBwHmJOQIUzZKgN1Jll9LrRf3jBYKzhe28dr6GfR3mYtP8lOntANy7GDZvDocHl1nrCAxZXFyvAgWI0qb4QFosstUpDJJHaNYr7zaTiS5cSLA2OjEeC1beuInzehGjzAycredn/SMsIpo+u+n6pNfxHhxrDNJhHH4B+0HB6ENLvVPGCjZpHeK3Si3lkmeI8PaORhFA7QMZYpcniE29u7dK6eMD8yxHUeprEK5R9dEPWcgdTQOZm19j0Jck0u/Ji/ovPD01UjU5fxCMe0Fx7H5wzmlCICL3wJnbjtFc+UmhryTaH0uv8Aoa5bvCkbjRG0Xr+9pncOqDj0gN0KIrfpBX7WSfpOWbEB46g0yRXeRRfb1A1joEVtEe2Y5jVTwVf5l9NZZ27v9+Yodo8jn749YlOfWa7by0KgKNhZbM4uNsHVutMX1cfNy9u2j+X3/wBINveM1+pS4NYBrLsmkwr7EdAU0c/EUTSDxCIxQQJHeALs7w5eEDb5iNq/bMRNDUO8LKV9/OKooXFL4EiUTL2tY7qm8Qx5IUexiDKwHJxFhTuN8R9kgly77iAG1uW2xiG39wvnaP2vutrNNh4CekoMQjAAGgbQgBDLDyj29XhbCUqR4FS/0zcFx2wT5w1kXNjJcoC3wl6ew4YkaWz0ZtNv9C1CUmRga9vtfrjzBbz9ehA+t/reWD9rcn6BuwbP6qB1sDYdNOin0gHSiyg/zAd8difmUJgDMRigrweXr9okHQ8sM0FfLa/MV/p1jSemfU4/dZYQXoOTtEJB9hA9ocYCGU4lXrXvXt/oi2EdQ7zX6Ub2TUWzO0AIgj8yij+37S8tbMdnZnByjtrHJ2JZ3lVgquLzKk/Y9pSQupaMSjcweiUNZ+BItynqdBV0GDkUuQ4AeYTs4ehKG38AmiyqJZcwKFh9ZtMc9neZxOV9z8xXu2VHsOVlduWHTtmme3cpV8BCSeEJ8g6+j6koEQ7dX8Qg0tC0N5hlpLod5RD8sYWYXblCxgy4ty6f0MnpDTqGn7FOeSEfqok1S8Tf/RMH2i0yzL5VLLatvMbIZZaxGxVu4GDNF3Tt1O41C095pL6d6G1Syb6mH2iN2LE2ZjJFW21EuEggq+4Pga18mEkCWJsx8SKF3RCQznGI9etT/SaPPRWzQgUV9PiCRx7BhiawDHscpYFmKMYIFGteIokSnbEd686/iCN53GOcZc2uTmMRqW6qsxtfpt6QTNvqMxBovBNRx/fLk2+9LUP0zKPYnqksULn0h0jEWV71GH9STaKe4xfn7phF7Yr25gT391YmMQeKGg/Z0Z2IozOAHSAcqGrtcUrq37ooVYDeVdOXL1y99rl3s1Kll256DT/2tnYl1Kz/AIMlZxk+8EQKyJNPEHYDHZ2mQsd38w8mgG3SpN9BitXih+g+QY+wP15jlnuWnmFnpOd5p/Hqf3GqswrmKva2wIt4+5n3lYTS2z9Z2mleswgaRuWWX29ZtlgfhMHvRw+UoUR33zLmcF1FfJzCCkTciGCnrRJAe4lmX2wsfMpk8yDKO5rGaKPRjWBwaQJXRGtTM0bZrom/Mt952bTibypoR1/9jRNhNzD/AAMZl238IdNoEgQIJ0bQk9QhneKUNP5MfactzSffL7k91fBNTI+j3msCOWVAyvQZ2S+5Ls3BjaK5sZ5mVCq2LnvQVx4H1Zu19yB/GN8G/QrJnmVJMOjNIhtnmaO/WPJuPkbYtvjjolJe5tX5CFCGqadNiVp1w/8AXNYOhHVeIP8AAYr1/wCIO8OMGhHTG0GZlBemnSPGTl0vRz2dncgdobtQVUUb3HFMXpdMIK4zhFXNdoKq3xj9YhKLcy/HQlBNC3CYGr3YMWtE9BF0uA1L2ixTeL3REMezT/MCgFAbEHbozzDK05HR+h61BjWnmX1122uGGyDj6nL/ANfXB3hrD/B/EuHMwUD795eukNKMQWDlqIlgfVStivthBVw/DLzMaAwxWQ7WznvepjLMGqZKe+OiagsWdI3EeeYj03Dyq8IrIl2vtumLePwJfgg2s426LBs6Crm8COGD11xBQIwWZhL+BfYxFIlJh+nk/wDX1eYYu5XEt4hqwmK+03+m4CB9pDajvKOg0jxmIIt3d0A7gt7x98Vi0mab8NIv3y6XJY8YwLsL3luxErWIU33+0BGxSTbMYOWWKNR2I/Hoe8uPSC2IzRZj38I/tw7xA4a0q55IjHPOJUtCtHS2pjQj4ZXZhHS4aiJrTLx1dxdqxxHLST/3AwwF0HHEEMW7D7yuO+9+hv21E1paFvPUQa1QSFAAh6eeg6wBasOjsixXDthk1nHQJ1gIj2h5g5W5nmitio6iwq9JYxyD99lNp8gyktgwMHpLP5E/MBR8xmwOLtKWi76faKse0vdYjhUx2vbEM43vGkt+2kRt7fvB7SgMa7wfzFVTuWs1YZsl4g36IPVlOsBOo0Y5YOVqo+fpyioian+rt/4JVDYp7RgR1rtMEG7X9nCVWwLu7+oIP4A6JA2iWaXNEMBNIktiHQmti6diNZuFvGhsNEo4SyWC3q4WYb2iasztn8waycOR6QxHwGr0cUHBjMo6ntv8wYMyJWYYOyg5YsxGCvr80AIy2e4isiy8BN7GJRWC5fgQxbfbpY37ZUdhwpGM3mLIGQVh9AY2uXscyv8AuetXUnmOg9iJbf8Ao6ztkbKwsN90ymUjdiOkrYwn7SD3muw6NH+kvr1fRMfGj1ltOmcOBRMa+JrB3x1j6RI70rYm/wCL6QhPbyvg8pg6ncNTK29B2JZqg2aYJWOgGUebXPhLC/n3Su1BXHC1KEPRoLhPmaHglyWkfTq/aC3nBKMjHmd5duIYtZp+XvOTXp6Rp0eiHnE5twdXAOwN4fYLz+Cd/F+q+j5lXjotzLf+UIdoibpAodMwjs5c4bweNovWmfeEmoAvEQmVp/gnru7+0rrh3E7O3RzMgXvMC3RcwgcIS9sRqjmtoL8EKpvA6XMxitHEzI/azM8+v5cyM0FPXqHUIY/NG7Tb8HBAxiD7EaxwoaIGXdUojxUfeYU6Cfb8MpDaWqZXsWGrmaWjQG394m4rKlG3QuDhvphnsZi33lHawzwke+kVfZx4gBOABvLC1/wBH2B/CHPOfrrp6T1ESpmb5I1K/wDHSBlCbQSRvaX3Wz2mQv64e82jscCNWABuCDJTqc9XB6Ybw6Flws+qZ/MLVa3/AIzyEctvTImkZJ0YfMMzabBFdpmeP5hFJ2leWecdCr64XDPDuZbs+j0sCWlPeNgVat5qO5hKuUpY3iRDXcVgsqJ0gWXZKQ1DtxZwqWgRACj+h/mOZNrV5iAz7Rb1j9YeWhKPqareXR2XXRQczygpjmvcNkMtBycJtUcOP8zWukARwPX/AB28S+zNZU0/8kwwyailcnmMGpkXOzmBcpA03KGfe1/ERL9eTO0kgE3lxbRy07bwq0b79VgsvExPxhggGJR0c8wC6vzLYF1Fn7X8wMjDiJ2u24lsQyto0L46Klq43AttMQ25fz6A8RwX2qfmEzXQy++l4njUuWdiDEBtTUKxLrU8TGEvqekzCuSHKwHsR73m7lMTB+zLB2zldMPw7hvLLmkGsvneq9VTt/Q2xay5IaDqKqFj0vv0v/qHgxe0a8Re/R/3jMO6dktlbiDaES1D06V0uVc8wXF/aU3ru9vUx4LJL+aNCA8iCpzhh+Y/qjAqXuTPgBcIUmN1F5J+dtfLt2lbGn0YDmcmMeJS9bAb385ExwIsnaZRegBg3mWEeZp8EGs0I8GaZGY6ZSle94empckCV8qhBZdK6NJVJUoAVdAml564IFL3G3QaADtsY9L50MzrlwRDY4adPkEdI5JcGzJ01htgDAQfsGFQXMe62XLzDdNPJhA/9IdWExTY1KGWhrEbNL7c+s1ZaJmS79wCgrAYgjBC+WZn2TluZrxHxMcR/wBwSolPebVTmF8sFoMRshcGgEKOH4mvHzLF48xFkrpa5zfc9kuDbmr6A/MUbuLbKNVLE1jJdxcEanlftypWh+YXDe15mTYP00OVbzSAN+s/eLsxyEAQZGfHhr90ViHn7TC9THxdWHymEpbtZ0RKIeNLRF5MXxsxQDTU5JpgZ46eA1ANRl0qazNh+CJcy0NhKqc2BYqY/oYZrm0MtBXaVroPd7RBo46UyFiioYFfcHQnse/KS3B3j2r7SyX5TybzFYupn+MPlGwmGplKHmHy+8TMTzNGXtnbaehON1MVDuOjLR1eFMIizVeJiVn6q/1aeiN4pfe4zMPL9GEC0v5ILdSCr9FaJWvg1AlBTPWzDEC4Dbm7EyhoU2G3rOEZ3mBCZYgcEuOyUZjD/wAAQMQjfUCaMu+lF5GYFxoeihUXlI/mb/yTIuzDfII77akV+GXr0gyeqx55mE13ijTCNJX79V7/AIl4eaAE0s9YAtG3T3LmuqN4PQi8DjTNUq/hj/TRH8aav90MMu0w1gcrL5laT7CGdshg2I72oUeky4ZZj7XWBuCjQW8XinE50e5MQfLkmAII6JMSZ3AHaYlr4PYJVW9iK/Zf52WkZs4RSvKx3eY+uOo1fWM957QsgeBUwRAkOJX0srLK1zt8x2NVT1Fq1TnunrD6wvTM23sdCl/aJaqEuJstCBukxZYNAWay236iELi5xK1YE2dfoBuGgFsNOCtfbC3Cl2viC+71P5ppuduqGcV2sgDYynwWGDr7n4R+qHvRO3fckY2H31xH5URtcYjMum6K5vC9ZQgXBUdafg60O8cajKQqkF8ZPRXLYuI7VGRFS6fBKEDDAbzFmPKJQ3i53/g9ZQDtBSG3Q4li3BGkeaOzsxMGbJ33g8dvEdUd0lm8r9GXEqBrp4lDHHbmGtGJrA7dAOkXwXNVnriKeZRJcdxggSlIYoAasjz6S0QHfQucMC4zht9427qbsqVIPLxPXjDUW6rccf2lCfabf0wS9jtxMqbWX7UdFlCF6LZVanRm7UQaY13MuCLev0Ifdrt05zr9CVTy6UMsyvy8y936ah9GnYcsNv8AiaWfvA9ATdNd1DbJQcFQ6gYbl8oQzca1mJst9JSIDDitzcHWpLlWyma/FtKleepeWO7Vq3P1zFbjVS1YAjqsalaTTSZjjXPDLSQ+wCYhCCa99H2a/hKhuYzsygeR8wA1Ptm0rvM49Y9tz7QcD0PZpMTfagmCcnHT10sRyrSAydQWpP0b3gjIbyWm7UhNlhwkSw4O8UW/JD6qe4sse7F6o+kyfQXGFugSlXBxFZNZs+e0GNZubrvOAn8cy+HDh8Qtm1gtaI2zdwVXwd0yhjr3l4QirGsPVPoICdSc6PhaCG4ndt94A0B4KmTGtQ/uC2Oau1GXbPFPXqFTcSCMeX3i9nQeAiFiIBgTY1eOJ3iVFO1LHShDU4n9GJoFTu7JmeRVB5Zp2u33ke1do1AemfhGh+IXdd8JowP70mSkp46XL6VKsPtqfEonMnX7tITFlwMNClvzF+t7dWdEAtl5YisZgjawp0PpWG7zoxa3RFJ2X7kuCkCFtjEpi+8i9+MzPNgQziBeF4gbSgN9WXK8mCekzokfZ37ibTh9jpmQnBu5IHPVsd3d2lYCGoUnpHR22lQXvDWh5doEQVDCmRvQ4IpgXEKnQSo5MWw3ZgHTXhmvXo9xKDGxsjSn0hmGnicDavMTyN3Jj07mLVs5j7gDHA7mLjRWe7st7D5l5vzyeItp50haRTVVEzldVd+mVNrwj06QMCqFNbEB0RqOzajEe/c56JYDyjAWVMX8sR+SS2rHYwravKuNGsCu7O0KpmjRILo6R6HCfMuH3PsSgDQaRf2PtANauZufe4BGqOgWaIoLYArK5jEYBv2gOYF4l95sJ3hXcX88zgOTdTD4c7x5itw7S3Qrkp6Bd28fMMxXyn9zX9sJGlBNsdnuwalbmfpjqLmbWvaXyc8MTXlekG567qB0XrmwD1T8WIy0xda10voF2aGYvSuYWpqRVO1kN+5M6Qax2PvFOOXoQEanO56TBeWHnb5mT8R5jU6CjhER4wTKGfCM8F+WV/olddZBnQMOPP8AU9EE9iLPvNRDi89oPZpV/Yby5f7HS5RhjljV/wBM7Y4IAKCiE1o9OXmX3Paq2xv8pcF45JzNiIEf7KNIrbwji0TtbjE5LsE9Sq8EM98eMJFgmqDERV9uIWjO/JLF7MSnmOQNfLzMyWtbNzangwTRHa4sT1RAOUOWdlE4LSK9o10yXTPEuHh0Cbk7YsJaWMeTEeZaQNNEBGhxBUoX7RJosP8AASxfATs6RHe6d8ZS9zNUGYYTiCWCoYjF6GwSWYNCm92WW89LU7L7n9S3r8LyS9tfjZZj5X3j8E+6XnlI86EvviR/npm3TspYX6Q/LEAaatp/eAwqWmWurKviaLjUmXX86R+jxv8AMTY9FTJg8kylckyesDQWzwRm/JI6z0cwkZV0raKEDZ6g8fzAO6uCXwrS4zzOd2YI3wjzpF2izNHxKz1cp6nvLGHTSE2lp0VQ+873DXxeh9VOIY2jryEyj/A1ZlLOFdMeIDRLhtvtzGOIbQ9ZqJa3jOzu9/EwZ3VKbO1RazC2pRcsDhmHOslC5grdfkldedI5YneJ/iajq1goQcMVky1WKPaJVXVmNQvY4j7WduCHjPhMY3heYBwvXpv73wjrQ8TSxHom+SflUMzqLlmZl6zc9Olx5EfL4v8A0Udu8dYZLD7kGsevaVvuRvKOejACHau5YZgwY6J3ZDkFULZiAeXE9RzP2NxrA9ZbYWgS6bhsdDKpZ7MsT5H28zNtPcbQ6/DL3iaUD3GksG6DBX83prHr1LxukRvVzcFVREVheWsur233fxLQGvVXu9+mwpzeJp1BLCPeIkC4uB5jWbDsS7jDyVNEfdCDREy9fMP7iMAB5llq9X+MMowM1eJvogktp8zXKMv1mNOAkt7B+ZozcqBH3Y3DuuuqP8xjpwfzPedkfpFRQ6o4tq2dGetou0FPzFMHTOzVnM0X+CWJWv0W7DxFbpGKYeOUw2/DDU7b2gVxJ713YYVaGWNR42fmVtz7TQkC3YmqD7S1q9Zc8i3ljb815QMHVjTe1xySeCZfDA09IyYxKXpdLQmnd4uUOUOA8xNYSI3SVzJegnf4CYNo0eOjuD16AFpQlVt4TMg40GPPesS13eiasTs2x6Wp3DN1m7z14wcMfhnHiGn3mJiZMa/aa0xl1UyozejZKRqGqduiakL2TDdGjx3mjJAPPeaCbccDofrbzUBAmsRjLeDIiyrZ2BNZr2TEe8fvM+pb2u4Q+4S6oI9z6FqNflmpojW9ELwdz+JqKyuhIsfYIW38kQxotUxPFhdzxHuRmoWU3OktY/CWYkhNuwUxEa4dprvLMzYeUgK6v9XeHN3Vy/aexHUK17YNHwazNxxeg8Ex1sXLmiUPbpWa0aHee5luTvpNYkxCPonfoWp3hcTc+sxgAofHGFomDuYDUUP7mbePMNdGjm9xuIKL6/ETiS5u/qwYfdRSgyacEo0XmZT2jcpHTb+/+NOi5Zgysu3iyjg76Q+zGD5s1XpBSiNCqqCmhaHMuDrcanTUY5rM008cO0nkM3y8Aj15u65gdHijaY5rr8dFcibtcr2g+JTPU8wdL8CXL4qPH7opeXnMNK+gX37RcmyL3OIobBNRJbLaU4JrDwq+bxK4UbY/rXXmUW11WXl8j/uA734bPhTs3Jm7efDxKMH4L+k3mLPhhBfKM87WfJ9oRmndo+JpS90FsD2gWU9D2jZybvUSzr+7lg1QNHEIDmDh4i9SWp9oXaKDt07WNzBdFXoy+GrRN8yLaaB0W2MFA5rmJOp6RvDCWEvZhGGIL00rWCC15XeVKdaYBVtQQVQar+MDhSBY6431M3lgITZjnaYlkgBeyXXqbxxkUeeqbzQtnoOJs1u0b7B6dK4z+dyJaeXSbuYseokuZV3J6kUwzOwCjbzEaoRlbEPs5sJ9iWYFZPIQ0Sgo7wqKZDb93mZLadhHL3na0cEnflBvG35i5UV/MUvKphhZe8NPCUzeCbmGV4T7/eK+CbnJ7U/4Ma8zyhBBDLq1BcLVE+SWN7NTxMU1LUd4DVlDaexHfw4Wob4PENxTs+6O1Y+ZpD7zRVfQPEUwjQ6+8Xd/aZhrX6wJ6OqgljdBKlFGuEl2fX2go1gb35ICAy9tJW3DsZU/i39YbUp6/ZmDRwzWogCeQubb+Zb9muOkBxLLLZyty/EYG2Jcv0mq5almK66edH+5rAT9ax3X0jWz3j5fO/mKMi9VfDXk/qd2BfJAuYS/MAHBXEsqcCmZ2jF/Z5mAwbxoOvhCrye8+ylimgRu1NTzMfHmdjHzGKbN4CG5mA6OPlVy+Fm5xPfl0e0pX24wDaH4mgNZXXn9OrGL6U9YjZS+w9o5sPmN/hgVj9Mwy996sSDAJWhwFTRBCuiauCAzWhBNjDvDtpq2eqclLxbsXNQt86OzrLjzbptIiyKsLrDBHjZn9gpjuKgOM5gXCnajQG8LGOVH2lylGsZVhmJoPiFSAcxGr0S+tMzPJAg3SbVZ9GsH0meHx2daWtFusBnTI8RrYpv55g4g1V+JnmmyZUlyPDKT3SD28CdzMA+gfmaOHy1mie1mZpPCFOTwmU4DzgylXMQP0fHYwHdNcUPoWA0kr287f1ByNhnJCLMFd9iKufcPEdcQTRjOaOPJzGr5PTS6rbMzkrObVumXChwRKseQKxLI2Mx64CiHlXDs+JcZmTrW/wBOX0BcTprDPEwRpMkV/M/JfwLe45ONeemyENJipR5n4gOgfLA6j7XYNkOhPANAhGDd95SobdyXmpUS9sogRYBv6KlSppjGhMFxfQ6OVmiMqGBau8yC/SKIJqNXT/iofSHPlFKhrCAVgvMU1erPbSYF2r7VMcIHhKjA9k0UPTGNVHYCZPzfRUQroHSpRKJUolEqVKJREpgTO9aiKot8zabdADaLkIr+alfbphZVkJ8iQBsKupkUbrbR61ARtPQXDV+hjKz9Jq1Z6CQyOJT0q3ZgZi+uq8RCIHFw9T//2gAMAwEAAgADAAAAEF9mWl1pnrz91gKOL2L8tO7s1tqnCjNUj79w/RF/iBGZ/gJiBZoZmGVKJk2GIeUgfnGVAnv5sjDcg2a+1g03Du0cbmYYMVCA+wz3TiMoeD27NHofZtToH5BeD+SjwUI4tr1+AkQ0CDTBnnqkqCq34i6D80P3hledPk69em3fnUGVpIh7CmrIELMqtKLeu57bzmNwLsLBoQVR2dxksI9EqnLVmdrDQFgtt5MYgDZEuauGWhwZjGahrjT6DPYenKkUezw9vA7Omwf7N908DWHeSHv+3Ga1bdISq0y9iU2zUHbEvsVHQVSfVCzjYDwPtwaracZwZ35gDqPOnYsAybwuQ8Z5Xbo10j0ZOSv7p1mUYRdfXSQc74nCRbbAbuplD6aRgtzvsULsXeyA25vqLjWWWAktLgkuwahRbVTbSYUS/wCvMMzLVRhCeZA2lYd4VFDTqU9n5dn8n6wzwjIIbjF/sXH1FHHlT2zz0HPffv3ogMFW45xRUg8MbrLpJUbbSx59D77pK47/ALgdhTV19pBAMN8813tNBh/JKCK8AEZspNtVW32B7Yw51IqKCLCSCC6+iLCu/vBVV8tARA0/fL9VN9AKCGu7blF89kFD7aLftj/6go07TCGqCKM0jX++7XL39tctNMd94td1ph3KyC2D3x98wc71v/8AcyVbKXBPjGuQhiFN2g//AL/ufhQHHHHHGGGnHDF3sGX6NeY44LSjAtXSmXj2q6HHrG5TB2d5eIIM5f8Azh8h999p5x9Nd1tt984dF/P/AMv0nOs+/ZZK20kZhQYEQaL+cxn4g1v+wz9cAQQQQQQQQQaUUcQQdNqss9/4ksmx1ZeMHrnN/tMxoLh2e2u4l/8A8MIciUodrcyn9WVCok1AKKffP/74MMIIDvsUsILzYs/2aOhgSPAUJf8A/rDebDcskGhBOtSf6JSxAWEd2OIXPCDoCSh1NZGsZVihjrNyTak3Gr//ADww59Y6kfM5EgiFLy0HXz9mJq6RabqggAguIJi7kCaCHNIWvCTEhn5//wD/APvGci/ZEs7gH9IHD+hyxPX5dHrdHuCACbPLPTYVMLDgxer9CmmZhX//AP8A/uNxmJCZcoog0gfyMtHA+qHHBb9qpIBWYdXDIh8qo2DEX60BSSewpOMuOfoQ2gFUxJFiRUwFRBUx1zAKZcMMcVkEPcl+WdiaXqRpGX0sb7PzQffeI6sPEQ10k7FiAaNqU154fEx33wgESpsYMI4hWHB4+p4c71St8c5CWerYeMqJ/wAc9hnrjLLTS3rPgn4VF195PvDijTR+gCH6voGK60Ly1FYDYoMXqSjDH1sZVsRMRu4dohQR9sZB4BFDX/oAjHpQfKeUdlr7BnAuVEJTuAzW40LC/wDbbPfYAfXaaRffQSBOAlyPeQVi21vpiemSov1XDpJ4Y10z2qJedapyxz/r/PQWEgVFdPIcbffY/wD93ykF2YXaKbgIMmfxoyTBso/1sdlJT7t/PvPLbv2n0M/31O2Q+/3l2vzzz2ls1KZBzcnanCdZIpfBLXcMhzoARTm+ZBJAFz32VFfff/8AAy01K8N9hxtphwJc5h/dWQM99uaW46cF1I+heSHeWFFH8GN4DDNeCQiz7Tyy69RLHSavnMJKFoon8gScWyezBzTPQ0uGyVmeg1wmxzbNiL3+ACGa+Ce+Dz2PzVoP+RYjvqVFPZl7v3j4Ch1kC7kzte2yCQ7xtD07ZTXbmKw+uX6jXzxlPOI5EF4kuIQUZ4mlQwOwbswqP9lsekfDH3CN2Q3wt7ipe7uGhcBgxU8d+AROS/EkJlgY35mdbrjBOlmHUkfGmfe4SjGcWhx1Kwo4ek5Ph5YFxXej/wCVsZprLnaktmUlcNJixWo2S6YeWXeXSWKqTwAlxh75azo+d5LdTS1NguQU0WhVXD5HWYPCqhSTjMyY5pdUMMgCBOpXVhSdaTDG9Ap/OlCSzodpg3Gr9c2QdSTRed6pDEE0pPTz9Bmcomf7OP8AReEEyauMynbS+s9bJk/Ci0wQ/i6NZHFzwEVDMWg990H/xAApEQEBAQACAgEEAgMAAgMAAAABABEhMRBBUSAwYXFAsYGRodHwweHx/9oACAEDAQE/EMOHc3q25DslHq59zf5rXpsHcWweR+7EOcfc+PI7+JY7v/IHh/5F81yiXahaAY8N4tA+5W1wLCB4Zw1kj8+ELYubbKXGnt/yN3e7k5c3TFNV1jZM4fORjLLPAevgPwtkC3Fut1mLthnHRPNBCvfgRaTN4IfjKnDBayEX1MPyhHu5epR3E5jUPw3KrYLRJciTOnDOHcXxLbiF2y3xApT7epgPBjpO4XJy+we89Wn2SwO5B9kYF1Tbhg/uw7n+ks9cTLHxk6wuRyn2IXssGAOr93F8kjjDwcncGsVzN3ghljLnbg4gOkM8ofmAmXMpwhubPgsnT+4CHN+UYX8W3/RHII65iuOPj2Q++UZpc/jA7/wgatWDYRdx54uStszmzn1ltPxcFOZjPTAJY1IfB8wHD/VBm/weJEq3wN8sALg17jWQzlcLkxuzTd44LnaAz2MPfYcMw6hwO4crHUdbbcT0LdO2A5uP6hXpRakDw1nNQfnS5nX9kYJ+7hPzDr+JiHhl6H9kNwP2RmEs09wO823+zwz9l4D8kHDtjyde7Q092zEwGzwhxA6xsOnBDjF7F222nssxcYYHAuQouts3AmfmbpgXXLOHJK7IqnDETOfizkuI5jnbJp3bIC3Lt8dBOYdYviP7lc5rlzZa30+ozywEBgs1SWCefMbiH3cc+4APxLTeHT9zGf8An5uc9PiIcZ11BaePOSzzkuj82TsC52yx3xA/X/kDggZiAdv/AHuAdrCOo7/Nn3S5sp8sxo6Q3fTC9N7tgYXKBXXiPcxauDOCKj3KcByKz9wm5ifFvYxtjOQu2NkP1FwV+T3Cu7NwI5mbsSDX+fAuGnlnwEhrJzDOWh7vkWAPmgAejLOuDf8A6lKZk3sPG+TiXAjOrJ2fIeHJ8N3+az4Cdr2ic9upS082zPwnjwGxZvrYapko7LsuLP6bXpB+5DzPtnNWTA6y2uPBG1vYXLkRsjw27ZjhZL4jU3ObDj/Mtyj7cWRPaIeZtxD14B7YOiFjwqut78QsOvZZb8f2+5v0b425R6MiTlYzsQ51ae2LYGT/AMhaIC6mjEQx+c1jJbHqzDvNg3EunWZ77XAYPj22oAwdHhFo3zyUG9wxzyfVrmfw8ss8Bv0lh91l3l+SFCrdcwuce2XeJxv2x4eprH3IeGDri9BSLqz9G/QFv8jbfpB4PLCo9F8Ze5p1B2hPUnA1LejkIaMq3ifsZ/GPsbD4yPoRe668Sy77C9y+klzPqJcRIcn6ws8v1v8AFPB43yp90JnfuVT+IQbOOZ6I8HFoEJ0yY4/Vn0v8I+l+k8F68EGydYyx9NzZthm+NUrceoBr1ddXEBgiBYP9/QFnh8bPnfub9Z9OeC3POUTwuF3EK9CXWep5gsYyLC/8Iju/MIThtvlm2ePxZa/zbEdx1/O37Lr8RmnhQsE1g8vZBafFhPkc2pWMSeyW6hM8J1jDfAx143+QeSzxn182Fy5BcGYddW8uyxUVrd6iHdKHJjYFRs0BqnbqsXUtVg+vRkRqWzLCN0XSfMimCA0b4HTvAuj6JICuF+K/FG4Z52222Pq6VuDhfgsUbIx35LuHVpYz7MK2WYKMwG49WLhkh1jk67ax+vB2Ll92gvVs36ugy1XEZBnRM8Lvjq6lao68Wl6JHUJL4+FJIC5urkRlIfQfTli9PlAZ0iHCJ5ThB/ViRqu4WD3CrUTgdBPUdTQPgy41TzlpYz7He7BHuElt3wAaGxBW/wBsr1CusKDwOknJDzPshhPzcqb80ZEY98+aj0x0744+ogDcm+oj3L9sji4l7grnYM4cSxt7PBtQPh5lTNlV7Xf/AAfCAyYrp9jNhDbjj35mHVv7krH9ty5z6cWZ4v8AusQETH4nx2TVTLilspA0WRhK8L4z6C3wKJgXuY+7Id9yYRYMi4bsTDgc2ib8o9wHLdhJ5Ce5hxOc5jrHP2GJCdXQdHhxrbdxfqiC4BZcxZd8yPWllVlHXJmQz1dawWIv0xlx23Yg+Ers8FvnZh3nwmuFqRyyTFDnM2U9kdQg+WY6Uo0S3Cdusahx/a0R4C4hin2Ofp5jm68HFu+N879tcl8ZTc9+LJnUEdu4mMlTGewbCEnqTzkmQ8kCsQpylocRbs2zfh4EOfjPD9lM5ZKhNa5lgQxIDcWc4QvaXwTQcg57nJepxo7D9l5Z8fqCXSNCN+8JBgD8EARv2L3bpp1Duup1fzcj6mf+EEl6Fjdm2v3YMHYBwE4gYy/Uo7+1nRZng0hAIzlgnhlxjALbs9xfA2aHckMJzkgHu3eAg+wo6nwZr3ce+ZIDExjAi+yJ5MnYgfzF28diKdNlei7dms6JTgmek8eRuzXhuEM9Tye54mfbA4GOHSFDC2UmeAjBtQyU8wDo8yuz9lmfA47AheEgM5OrTmf6ZgRzYcjucyB9US/5Nia/Iy/L/t0S9SJaY3UcSnYP5bBYcEofY9Wvfjf5ocz5Iy3MQcDEpXDzfFsRyYKOkmMXuEX24nA9rF5NyHJsHBc2xzD5HnFmcP8ActrH2d8Z4yz72wyDgk8Bc5HFrb3IlblkfNgQ1pack3IJ0/ctgIfglNSH5jPIk8dNzDWRtYJw8VXONn4v7SYh/i5Z9WT0R1PiWghddubER1bvm/NVknOHKe7r8XHH8Cw4sZQHQQId33IUdzrAr7SE9Q/vxIGL1MfF7JLYvSIB021aib9vPuCHwgPR/tdT+GQDz0f5kPX6Pm5bllcdWEQ8N6gTmljj5s+7nXzYRduNK+okOv4FifiTn9WczAdyE8DDefUhjshry3OXhOr2wSs4gS12zwb4Ifrz6M+jLPOeGeTV2Rtv/qct5bgGYCGpPDlmBx82OHPzbCdnMmjwxnUuEr+CLgcthKPqXgyz5sG/F6Re/RPeur/UhGYaxKWdIeIQAu+7NGtzTwsV2pVm3FDDYHEEfZzzlnlbbS23w148DD/U9xn6hwtGDccbAGFkKhkch3dlzS5BcC6JikJ/7spczva0BxIwLnyXCx+5D5sPUnc4JYx42QzC5UG+TJgp9/XqDq2O95gClv35yWAsGzZ36Twusb0LjxawlnKF6X5uvt+rgeT8zDuJa435jsMlwuR2545IdzxgeXFphlJuI28/iav5gH4Wf6vcgcCPq9abFOsMPZagCEkJrzYN4W0mx28WpsRaoQ5SwDs6CfuC6yelt7IPxzNfkshuA2JLArlrLbfG22Kw8bDkyaOm7rObsmVkkW2ooNUfg3piHucR5qTk+Yfdir3WZBMQ+LArNfRIvom0Bi7+U9Du64sWGkHhe7ct2nV927bBPTHPVwRlZobndxsM13WVBw2jHWXhxTDQwwWBHRF1/d34GI4G+tugE/Eo3P5LOtH4hWrZYKhZ9huM4TdfRlQIbvgvmfvwb7Hw2XINtx6QCbwL5NmmwDsTaVgC2c7bcWcxx1cWpXOGSdkm1WfqUcJbhgQgLhJwMc4aS+DLTmr/AJKWoYP6lvUfKwV0c3OXB1Cp7uSgcm0nmHr5lcBk7LmSzDOYdio/1LTHxlBGmBNE5Mh7kYk/wLT8X5numXY/+FN+zwnSBXNww4bbc1i8gO4P2WAuzXSS992wHz1ZIOLjBxKGsnCS1ZOpdbKK57EF3iWnI/UOceARxI6cEg5gHRJPfc/5D5AS2JhMF1e2LSnH9NzkLpPTI2rbPwkdMte2ZjvxHp/VnfY/Eo9Rc4HDg/Uf68/cDDwmePJbL7SXjsSmO56iOFyPzBvcY5gOiwB1P9wtIEPTGcmXzYXRDa9RY6Y7mdsh8Os82uyTGHM8YbXxjNg/ST7TAJxbbrIWQ5h6EG3asuEW5tBhtWmLhpvSXoJOPq1MxuOFd63w0OjLxmvz7kE3NebTCeTY0p78cwWTFrjyRo4z0kH0W+DcTmc5XMOwuLMsTDlkXXbf/8QAJhEBAQEAAgICAwEBAAIDAAAAAQARITEQQSBRMGFxQIGhsVCRwf/aAAgBAgEBPxBcuHqy9Rrpufu/qGb+rHu1efV/y3v3Mi4MFvAnlrwdwyLskvjc0snFkleFwVM7CNSw0Nis9SA+ri+l2ETwu8Ldf+SPxiniGhfUmRdmH7go9N01YD3YT9LDtx7lgfeMevAA8MO9W23FgRzKf9yBT9SZY5Tiw/WN78f3Ob5WWBzYZMtLFCOZBy6s9NxMn0XdxU6hAvV/MkSC7Zdrwj2bl4zJxstSrixftY837Ftt+roITttelrNi1k4d3CWEu9Urxs50s5AZ4KJ4u1nljJ+zNJY0j1cb95Ph/PAAPtINcZfqjOzwm3gm5b9rlrkpcBa89JAzjD7uRdWkrkA8EetvZf8A2Qe//tmkMmikdx95GNz/AFfU4kCYN8dEa8ty4El6YCHe7ruXR6nwnke4TzO/q7EhyMZaztHkeWN7wHFzeDIPTMo/y/gCXD9woeyzAoO6ZmJDSWeOQ5QhhAzfSfl6k2lDj6ueMeUdvaV7YBzBgJpJ6Q9WV2MXeEG9oFjub2cSILz/AO7CZGIcF/Jd4ZQ8DMo78AvKKSSJgWisHLPTxwcYBytmmC1JXgtgWDuOOpQ6lVbDxHZa/wAX/Mjzjiec/wDUk1/5GcMY9yDBOvGQ0IbxDt9S+GZG9EHItmncjObJvsuJH6pD3vVvd1AO/Rak+mHd7mXsIngTTbiBlhlCw2+5OrmM9VsH2/218J+7J1ti22xPS3IRknk1tdBDeWxx7XCjNzQdmzgRnCxP0j7wLDkJl9nNsU456/8AyO0bGcfINVgMIB1b45Lpk+JfvaAMJBXRADDwJd6bwNoO4sMLET0nV/5AF0irCTjPqMwjyPey8we52RxQZrMlXRM6v0qHGjrr4eA+rfmAPJIWr5HxmHTYF7tzuP8AGes9zBnHgPOFvh8/qAeYvqL2TIJ9ymqehYAwdJm3RuRzEYaMviLu+3wg9zupfyS035njP9unXV+nfTLVwtnTrb4thzly3stjPUOOzx3mNMSzOvi/6CY+R8c+HELExc2znYMbkPTIWG7DdxwQAM/Dfgf5ss+R+FUD1Pc0OLvrCwPU8tlvBa9xDj+En4H5D8e/iIasWkM7JR/Ij7T+rOeYnun4T/W/iTKRAS6J1a+UsY9baUxa3Obd7hR4n2dn4D4H+LfyerBNxF/wbnFsKSsIYwlAb9gt61SMCEV4kNLPxH+U/CeDMq58CZJbc534shZxkA16tIG7OCiMHMA1kJpPl/8Agn49pPEbR1cx4Pa5cuknFkaKBzOrMMtOM+J1AMRpDDPybbbb53zttvnbbY+b8ewvaNh7sjlHWOEdQ58cYi4TqEziDysAdSkOFo9fMnh8L5A8AzyJkeTMh8B4ZkMw8/F+KZ7MsTrG5CN3C5d2YeJngzxjQ7WJBjTlvdZCuerE3v4h78MNvhhl2CY8e/A2w74YMfA/AcBCcO5zXLhsinlKeoH3DPEMDPsOLF2KyGc+H5iZhRj8zwOR5Fnhs4jw+N8MWeUj4n4Za1h3Xi9U91txhPUb7sjNmBeiWnIEA25hPONfM8JHhLm5jZ8ZElzZsGeeY3xkfE/FZll1LbJCbaynN0T3rm4uCGDgy/oYcs258z/Lvx2347ZQDBufuB2FMXUS4vgPCtDRusjHgbV3tjLYOPg6+e2/Hbfhtvnbf8BrvdksMakOMOpuKMTuTtcD+pawhOgifZllOFlh6teYZwckJp+fPOeR8P4N8550BconHiw3Bm9LifAY6GzmR1I5DEdlqQpGhHODrHhsngQZI7J8Fx9fDPgfgz8z8/WS7BwxJ9MbtwkywbXi22CPcctOO26KG58QrHCXFza9ZbW/gxzz8j5b+V+J434Y5nl5FkncjymmMuj4ZI9QDM+i4o4Ld5kE5uaPg3AtNrf96RF2+c8Nu/EaGT9N11zYfXmN45tPB47Jqh6LkvqG/MBT6i0T4ZZZZ8c/Hv4A8/c0D7t6JS9o8Lwg5YhpC8vspV6Ie7VYKwhJYOq2y7u7bLK5N4dx+/B5HbNytv4Njxlnjfx5IHPc79KH7FId17jn/WwM8IDW2YtRlNtM6wWu5E+C/cp5427zOterJ95cgdIm6i4AxLfu0HYgTyVjgz5HwI85Z+Qxw4+mb0QHRC7bvbcqWyZvmympic2hk62ZLZEhE6Q1z131i4BzDP7IYSmuEnjouyHmV7yN/Ugawvt49mmTWzub5fzPjPGTAdY7PBfbOTAX7nevgcYLdadN7xzG5h7tmEwmABOYtiFOzLHW5Wtz9eAYPMtMtXdk2Ndi7RgVwv7d7xdLOJvLaevgBctudnzKGnN1L40IHBza8k5OAeBCYEw4uMRuRs2ehuTdxcdJZizlab9+NMK7UftYCaCXsUFwJIOAcSaHLaoy+ow4hsCeyI68wDdlJw744uxB5ci2VvWcfBfJ0PGnSLY8Fm8T4EGTOdhGf3Mo+72JzeIuSC0sz6jNuW+7YLgovG8cl12OevVgxuTEp6g4J1EkTkgj3ECL4Ck+kZ6sPcpBiWUbx45CnrFsZVr2Vm2RXtId8TO3d7S02y7EgeLNsuLx7E+Br8UN6bbwwM5LJjjmV49WuJdOkTAtEsn6LIHlaxAwziHAQ6zbH3AjOrIqhyWMTuP3hIc7I8OvCBjIctwPcZyg+rikHgQBT2+C5Jv54dD9zzUwgHO2OHqKljHJdskJcc3MnVodX0AiB9PgOQ8zOUDidEwvchs34MYA66uZIw7haHNgOYTqwheyMHCTkxwDYaQ47Jx7tgFgee4eQuV7Jn1hnHNqGVN26LsnljQ33GDBe8xOVssJERc/c47g65LcY9zIPUziuIbGHmzObeLk5K1tsef5ANYTA+Zy7pWT0ldy+RPUS76hdNndmRAuCR1LSNtWRbwmWreQhT3vuLkb4N9QfdlysWS1pHA2QF2yX2XcMXPfOz2CB08YJlscskWLIYaQ7yVw8MB84c2RZneVIAnVuHkcR3BcQJnJ3KVcEAzpf//EACkQAQACAQMDBAIDAQEBAAAAAAEAESExQVFhcYEQkaGxIMHR4fDxMED/2gAIAQEAAT8QgQkrDPdkpnKUBUX+lU7svYe7ROq5XvEBZnUJarGM2XoGWn5Iawg7YRsK7YxlIhvQwHldaMDNP5cTgqdyAd6Z6ZhdDvfDPvrD3uQRqeNiWvMUJrKgZiZQD738SuiFWGqV9VDdSDaEFlnJNKnQlyxTUeoyyyZL1dDZ2SCn+zV9Tk7SnUX+NlLuL9nq/EHI7q+5mUxgdIqYSjd28sMQZ/yCCi8MeA0PmZqrN5fMMS5hiXoTd8Kmp+61hdS7DDLgKKNywewvkj0WUuCDRUD1lpQHVYkI1oizh0YNYxKUqPhZo0irx16RYg4hnLvLk0mYzCbc3QlQWw00qbVSt4mwqjfiAW1WlzXvUDrmyH/Zd1bbAFdro/csWtsNIECVkYY77QNh1GmJYIm5NKVyfqMUN0Ebpupv3K8eej6ShaXZUuITVQCW8iDCbO0JfprKzBOgV+6XxBltqovZrkZie92E3Q9wz5DoRoPekq+JUHrMcyr0th0R1nU32lWhcK6fD0h0flHaSVGzljY7RfUfUTLUTvMuUdmAxbRD9yCcN9ALU6ntL5ahsORIWgQBABydFyv8xN5BHpy26u7Dzm5C+0aQtH2KaqTt/M2x7DU9pm7itqjYD8QC1AhnH3BavvBUbRQ6NTEjG8U1SjJyloChge1Ym6z2Jt09S4Yi14VCrYbqjQgdcWJGSp36n9R0BbVqdOYDAl0xZrWj+0FoD3lD+SIx3nvR+5V7IfhM/C5UEcq15bMpBzXh7HjDrOBuFHKGE6kBYzaTWUhs1+yEatjAPuzJJXNnzohQ5OxH1G5Lv94ml1uR91BVNy/pXFQnuF8xEE0O8PMijuBcQvGRsPSXAhTt1/ByxkLCN146Gh0IuzsV4IdCqhyuhM4nXKyv6OkCM9V60YTimNotRR8MFmteNmX6hG1q2+kxAqYboIpF1azYZXtAGhJQbHEsRDUfDP3GKxWgB8sNlRgZybJGyqtM3y08RKjCMDGgB31ghdZscxi0piJOVVZDZGVFLEu4Vq2xWq6S4pAy6n9Q1/mYk3vpvA7yJaZvZjSYTrqYWvrmEa1JLFbNmQ0/EHZPYP4XMbxtr1m61Wx2xLZGw0XcwF1chgNbyclLsD2nHvsH7jXrgWoDG8DVzQWXlloIB3BuYJl4mAvTpOq+0R2faPBCYV5+8E6Cu8LArwVgt1WI4I+tgeD+ZSO+UPjzNJXlPkWOUQGotw2KDlq9jaJu5TmJagjFFvWv9XJBLEKVicywwwbG9c1o4p5g0tzapPaCTCY0zpevXeFkXKZPMzkolMILhXxP5lHXWbynvmW4LhH5hG3laHm7iVSs1gdnR+INpIYe3PiCLIvWPCwfMLROQw9pgE2M1KzLNg7xIyPcT9TBHdVO1xcrysZRJfkOSOu3iEU4Fp8/0lcWFFdo/wC5vb9QFapnZp+4LOWIYluTKCvhcuAsyMd1u+OYUUEBpd7WFfGJbyRaorsU/MetY2fcMFgaNgzKCxvtKdoOhMqAajZBnjRcexMOVKA/0eCB1dWJXbeCwcymHbSakNLh8yqcRI0t2OdAroasumEAXV5iwioG2KV0B95SJ9xigfiekPeUFlL0S3DGGXmcqzXJTAKXWxg6TRI8zY6GX6j10PAPlqJm5XHdv5S8ycBkHUGz5ltldJnJ9h4li0aAfqbqDD0g0qSzWHjqS2mEF3hA7Kng4OsGuNKcm4xS7BYyi9F1FrcacHSyECXNgxzAbelyhB0KErHiy2oCXGDB+oXAnBeHf3iFRSOYe5rGqGjZhCXWZrmdsS9lIdLENiMXgfJLAl0yfzQRKtXJ9oLrEoZrnmUbyzYe8sYqujFrEv3nVBfSuIcZ3h/QRORPQgKjqP4JeUhqrQTK2sirxjHzAhk1Lfdp2ZjRi+BAFmdaP2xhGg0ARwFvc8SwurxFA6xFq9vLHZIFXZUb3VebYylYaNbPPRiaEpMQD0Vb7P5RBtYkhCIBuixjBYPce0dNvf7xHE3vie41lpguHXzMyHoAV1OJbtAcfAP5R7rCOn+5cNrggyUMsdXFbtL1YvQYt7VKuVUyUTgWosbpellX7zPjxLnpUuqp+GUsqtL6Dt5gx3yBne+agLnsiaI8lslVNZxjuKfqFXWY2n2AkNniqZb0dnqw7Rip3BXIdemsFKbaI8/07mHX2Av2wPQVrZ9R3Sdbz9QzjbbeO8+0W5Vx5J37a7AZe0eAtD1sNwlqYG1KtDfSCA0O0eoAAVRtbmoqEFW2OA2PRJbJo7t/Q0fFv4AdWDcL0lrqurDnTXWVcKr0jnSnEFYtfBzMHHiOrD6Xiazqe9xDLsfnBfkpmAsECsJqOutxJ12XV7jM6uSziBgAVA0vmEyOcnV4hfU3zAUplcRXDT3V8Rp7q8x2NJnEtnCPLABeYmD/ADHTo2NDzKMrFY07TQQfZC4dG+8Nj7R3AONZa5Kbw2DBYsdhCzAMGzfzCq6dqsOjKJtBkXmACnyqgFEbre944RHNX/cP7KKwlmu9U6fhpGXTrNUt0hTROrLfoI0GdaAe8pyvuPlpLHaL4QYio1uWpm9dDMqDiq9rjsQ+3PZLWHCpeoHA+mWIS6Zl+NDptNx7o1oMvYxntFV8sy2rRH5j9bMtVf4JcG+R+4hYjxmiYVtzjlB2aPshGhEbB1GZj1VvqVpGwGdmATEoyLEZawLoP/CUmPQ8dx/ECI2jCeYraXhI4U5cPUtpmIOUHstzqSho4czYmWidM0EXI9omGJX/AKDyyiANQXeMweblpAOWyUt4BDqIrqY5CK/7iJ7RvoP6mm9sF3StH1FfI9kp+4brOrHEYPmH9Sp23XvNJ1nuB/mOA0sHqf3EeEV3rJ8JCmszaheV3K1lub6Lu2z0mpl5fm/mAF93Z9GGsvvUcRb4UsulkbC8lQQ8XA/sIgLs2NHcgUka0JRN3NdWvaKyhsjWzxLVVB4XB7WxBFu9OkGoMsJEIaLcsaqi3WvRjVWoXmKiCsq0VzkfmOhttEhw9hkHYzULoVJNvs5JWHfR9SndfEcQHLXSVsCGxlGiShrOiWrwcSnF/BdPn7mQYwHh/UuvGq6zn8mVAo6cTSd0HzGBPdw+HPiWeMxrE7fzG1eUIUed5XF/xBGIci6DvEKDSL/sEolm1m6Mq3QqfZBIiecv7g3XwYsCHgINvVZteCXAaJf04lmNzCXlipROFh6JMcyU5js5luy9V6PbiNcVkMkTBdD9ktFa1f8AcNbm1RIrNLYSvmdmBL9xiZA5TmWVZQTLllNahOkiXGTMwdo6nBFCqutYP29ZlpBRg6rsdWCozGGb9pQHoNKs7TUSZqrwN3pAu7fp7kPYIMG92Z5H+Jiu0PVOgdWbMtxjch0vHiJY0BU1HIEPoRc6XWa5hB1gcnaIVViJ0RJ1byxQjn7B6MFzkKTrMz07ubSz7BffU/cvO4EKvgNJZpG6Bb//AL9y1VPcXfTmFqPmk+Zo/LX8pabGxHYcPwwuoaBSPFRt900jsQ+YilADwnb3R+F2Nnq5XXM2igl53D4jFMTY/cBjpAlTY7r36kqnCsXokdQ04WA75d2BppR6QuwNLahXzGlkG1ulD6Zs9dHlIjLNI987nDMtE2D5pK10JW2Eq3SlepX0kE9YKOQo/cw5iHV3gu3Rhcg42DqLrHMKN0fqOiA5oI/bpshM5b8r9y1wq7qyw0Ag2xTqGqOIPPeXayHXehocrNDYNoGw6BiVGKqABZbRrDGFA8uU0fBCaOTWtqTyLMJkdoNpMJvjGuhMBTjY9WhB2wI2uV/xHDauTCaDnqzKHmjzBBZFjNXWOOY2Z+jI1qR1EJO8OE76MArS9SFOX30uYbx5jR+7lmstEqapg36pl7BBgPrFKVwc1zaMlKgXy7EoE0qV7DV/ExJiqKfb7xJleLUOxL2iCzVBg/z0hx2LL5XJ/ukuCOWUAgLL9zvLxraIahEIEswIWdFWmIWd0C5i9Q6i5giBot16SqmdSavpA+c7GvR3haINtEYYA5D8m/mCejW99TUhPUvOQ5hE/OA4BW70nQHbTddiUZ0e30YYq9W0eUwLjXBd1hjKIltK7n7Rbp7RqzhxFgEHLCZGzDb8rfsTfTEuDoGxHKLcoz0l176SqveavytVirBjtCQhNTJ0tOxmUPHLAdDYN5WjXpZ/g4I1AE4Axu9JZtX5Zav3+powK+ruyvcd+EEZCsGkFA2T6gb4IqK1VShFD2VJACAAJ8MqjopfBOGUtpoXPlydYIhUQzh6yw6UAdNYFv8A0SpfIXhlqcUhO5Ei2Zpo78wQZLoHudZrinIhkmQahh/xFkADHYcHw3h3LWh3+b2PmLdZ1x4t3VuEnWMDPg2lNW1dXuxiRHkH2yqmNGAm1cOj3gd73fr4KIqKW9RUAvctY7AdDaGwNIag5PaMfYO1bl14VXotP3GwYsePEwtj2fKXHF/EuwbwXUP6lhQGu7tfqV6ADwYf1HdAsZaqy74+Yro09MdD+oFlOt7LCAL2zyy+O938mJVBOyd2viaPIHSdxhhiOBJwMMoUUaq6SubQWlN56BL6oRJa3hGgS1f9rBSwHsFusaMvYkFFC2hq3RnSpuMAdYCgyhVAqh5a1Nocpd+hnbqxeJgveW/oxAI8l4N4aBacH3GrlxbWop0cEN4NAd7GOrYgrWwjCqFwzENXrA/cKQP1H7UqIz8B+9CIiUfCA/bvNcy4Wq6wND7X7l6i2Fc2d5ToCzO/3eHn/g0r6Nu8BhUm/AdOWacFuoXPVmb+eQswtvvwEBViv4h5haYD/JLyMB2tJU95L2GaLU0zKGAUvcgvKd99yIC7apty8w84Zq6nPSJEpZNE1Q3Y/Yhs7u0Zpn0XxonSUdHTgyvBxAeUlWomr1oi5juXU9iEuqOl/vEtNvahgH9yqsHW9zrADc7C9HfszRB20NAYsWvYnJrEyf8Aet2IgKcAWr0I19aXx/rvBOAUUCuxDB7RergNV7QgueLwf6dsxOW0C1Lp5YVOBlr0r9zENIeRCuU8P37TKITvS2P2jNfKw6OgXQQPlfaAHn7l73E59RlJ7CKXhGWLjTGIwXbLgw1jrrb5GHBtdZdHaJOyoXbc6kozOAi12I728eRFX0bh2gpXn/kvtLQYzLdt0Z6sNooAUZdniY1YAdRu/wC0IVdWp0PTiuIVk7gv4igKegEZcwaGkM7DS0zvM4T0Icpa9Sjus9036We4pNnMuWRrtLCW1Ph4YgbL0a0nGQF4H31ji+ErviVa4+ARCXRdgfuHowC+7BvF63Qf1AM2L32pFIaWsrR69YyPDWHhIKjvp6c3DaezBA6Xce5MKByj5FRaojCUO5+4HlXaaWHDgh0ADjSZJF9xLcWNRGsGw8W/UsbhodD1LqA5jzGoXoNPJqUg4FAFAmMGh9y4xuvTgjURJ0MVD3+pdRmzVFX8RrI4MwMYEzohl25lolNuQWkKOxd/a5bSgN14A+iGWPIxb3wdssQo9pdF3X6lAcpUA1TjIJ7nj2g4eWkR0P0ERu9HSupLAK6tq+IMPNhv3R27Q2Ndysnc2iMlUP8AcQB6J+5/P1LIAJ1mJSh93I+xARv+AuDay/USgLA/MtQUfg/4hRC5F54j0AypyGp3GV8w2unU8jMVp/bOjzwYcWDi13GvuKmjcSo0/A/3KQKCdKxfUWYDXgdA5i2cg1Sj3ishjNxJyUYDzEq3XZjgoJWS3B4QMkhpD0evzHaAxGgFb3SoYELDr0Orl9o4ANYaB8NOfqmr0Ij0DHQOA0CDGJEXqk39Xbg7yh202g15YE2bv9de0KVWptvVeZTGmBddI+bh0XZuVnYB3sX5fiWuF5ZQFLPwupi4i1TWgmPS7on1AMdCuPEFer2SCKHTCa4jhMFP8wYKyEp7keT7Ke5owZerb1dqI5jmgEGsCk5QbetxqMhLauhvEC0FpQ8LodpbE28qHnZcPSKRDnRFXAPA2sIjMGP2kUSAqEXEZlBnXX9RoJrbQ/MxzuC+GaD1oiBs+oxjStpL1sFgYa6ov4vA+Yt5G9YJw7kZAlYALuDQz2oDuuDtGe+sq29rjrAIsUKTvp7S6q88wcibXcslFZPcWv1KqaseP7RFu7PuidIvv/SZRWihqmz4uGALB/Zwm8t1FLcD/cbqk0K/g+YaoHsYep+9IVit9oBmtoll1AKgDdaluIHj7y2MLdU9Yuyra7hYtby416qEW891XXtftAuLLlztCy9fqysnB1ntR9xlmFJ5z/qIC628w0zYk4NfeD8GaQ7HL2gkCpqDcDZ89ojQqTKze7eNTYWL67x8cJI4V68vgJp+q2zmhbmYYZLwFO+s0IdkRGqFPk6TBrrhcLo0vNIFQlVeypg7NdmAWybVhsHcYYULMjQ3Gq8xk7rcOp0F17RE64Lrm/hEfnwRl+oYFHIcpfgsVfeiXVIWOLV/iOL7xpDAoLco3ACULZte7DpQgjGw9nR8TEeGDWzD5fDGrxmYer1HI9yLSopdm3aViVhXhP6gmeSI43wM9EdHxvKlOIxWf6iaXRsVK8Dl0ikPsNxbw8rK0jCyQmH6hUemb3Q9XcHi+pEMJsx9h2HmZMRqe1j+pu90v5qyC+B0lfZHNeZi7Omd/iCdhgbmgOnmWSVoaDYOhCfUQdVqGYVA81r82y2dGq9Atmpx7xeN54ZrQz7n6lGvf9wgPNK9nKpmWNLfqMA1NN8QUCsx24ictFvtM3XEt5Br4QAWFtD9v6JW0KUm/mfeMB4xaL7QxTldqFbL7xMtSrO3BnHiOi0S6Lg5j0rbbTxMB7SYDt0Fse8bLNrgajE5dphNDyfqX0F57YAX+NIkZvkreEyLDro+JnxA2N7o8OpEWfMLq81Vste47dgKg6Jg9CNUlKNDo8CUIOu33Mt5a2yujh+T5hNOO3b/ALlz3JkeE/mYnR+KYnQcHkgIAazigafuLwi3Lxp+j5hel7V2TiX56cU7aMzdTktDusxAdCm0cng9N5baFY3bHiYgJ6EdFZ1JUXLl+j63GWh2vPxDMbGu7iIe1L9xAX1pTFXZLnJi/e/aETRToBUNaK3vnb36JelbHjd77zqfx4DoaHiXesFvIlN+bbWYgDCMEm6+16wqBTW7zHaMGBMnon3A7nLqnkQ8YgoMWWjoH1NJJ5YMFRMmMxsQ605JqEt1gcdpogqELfTc4d/Lv0GW1EhxOAOy79O86FcVpGwAVOsxXt8xZBT4tcykKw7RVZYpWkFE/SO2fqWDj+YVxXnHeMYyrwiCMiiZE1IsPb6KUdiYest62W97TyaPUg0qgLTmZvYoQYAK9Gf4eYxdcegAPfA+YuObVdWLbnVlouA3YooBzHeqsvF1BX+T7TJDJvyKvHate0IDDDM6QfuapGsW3VV9kipZua3Rew6aymroPzMAWvYMxwMLhKT2lGj5+i6/Mp7MUuwb08yydPZ5W6h1F7Q/RrOgYcG0w5mYbQ2jRnf1fFw4WgPzBSuIU8v5D+koPeZSX0N3j2YwWIadZgWl2HeNAtpw83fGxMjYx5OOfjeJYiSl8I+01gvIr5cEthDtB+7DXQe0V7VqAa+N44EZP6GskSpYb13ImTdcXHVs13N3OnJDB7A/BbHQPXXvNOBGROEckADRl4uUqaCu5G0BKUAtXAbvSFAnTLGnGNtV68S+ZZrCuofAbHeUGDO0XgIRPV1CoHzOV1QXK3+oiC2Qi2HglNG/zD66ObR6/wAQX9FXAZXuwS5VDdRt5qWpsUrYAip28F4WfUuhEcOx/aGzaAt2YfXzBrzq3UmSq/wNE8lyusoBqjDDqNoJjh7O0ytWQnkIVii2E7M+819JCL8E35jZfS/XT0fVtZuRqSOcAhWXxELjdQnu/wAQ5oUaN22HrFWY53TznvP9B6KIomgdokqENN4ZdvBZ8aDNN1Gr+5BQDRQTh3Q1+VfOoGoKGVcAbdCa85MEuxr5RqB3dA4DYid/uKCUUHXYgBkKm6Zfg9gj25u2pqsAIZVOL0lMEA14KxmXLbvumNuKiYktdUw/cbyyFsYF+bmajCWttoXVf7UJdgBrybrqOfDBKiHkgyLzxEJCLE1vmKdToNRNP2kvZtzj77PSMaV3doiqX7jYvQ5do8tNiidIbHV8RGFUd0Qee/Be7B6bwg9jlipPtdsJ1bsg6MfUdwmy9dfuCLosKwg9Cgd323YA5Hh09orD2Q7xKQjqaCOaTC8vn+EBmAuhY9SAcJDV047QEOE+A+PuVMEgiXp/KJsIfe39w4dWZYy7iHzX7iqdehdxq8XWgnXt2MxMVHR6E6Sw4KGepNLfWIMdwt38aRb3ck6BlgAKtLrBP4niGI6A3YssrV2iuK7kSx8z48IgSHQYiWdTmKpgR7ku2wWd302epBJr8QRq+zGr3yATyiLctnzifqd8X44Xwep7SqYbPVdW5XfHBDZbA1E0WG6Bv0YETBVhntEjd+2HWJz4Kd+GxAg6c+xD+4wBxNDeQxXux/JW6Dt2iRZdJdaI2L5QG4CAJ88fUx7GFcjKEwW4Hb9QqpQflASiqy03eep1vmWyF4tOHuOYXFPbZ4TomYsWXL9H0v1r10ogoPASoQ/HVKSzZM9IhaY6qpXEP9by4earJ94V1t7xN94WMsYHDiM/Cgeg0E1jiaa6yujGLxd64Psgoi7LYN9JakWnS6fhYdXuq0aSugxCPdGCn06MCCGHNAf009vRI2+reld5ScEpO+Rh7lQTXpVs+H2jbv8Ait1GQY4vO6DB8QHoWYj0rB7Z6zNW2VVm63lUUYl1MzaK60v7lUMTB0czFGKdbfTxLEKzh3TCLhbdJr0huxg0cZDaXdxSvebmoiq6RI2IEBoM29o5qrHTYHiEGVhgFwAqkylnAqBqAVyQ5XWDN6Z2WD8kvf0I3G4kqk1jP7GzxCBowGtRiK8lItUm0ogPAK+ZdfRzX1fqMmW13QSraXfMWJefRns/iVBqo8lCE6LS/LZ/ypcrWbqt8QQRsJ5dSCsZGMaO0WzvRUDtGwpLEk6y/mA6YHpySyS5Z2bPkqB6baQg51AtXoQsxiUTuN1pW0aSMitHAcR1PggLcG0yXSIy2yRq8zBTUchacHBDDBvKgO7cnh+4aHT+RGJAWag8kGgTNtBNjnkh5eRXuOv9e0FVuaRfx3l/jp+Fy/UYvQs5x7Syg95gZReuOk7ori5XSXSs0t11lwRlltonECnVg+svAyl9iIX0icTvHCMTvX+ET01ijasLXU28xI4LgvMDXMQdph/VDYAJfoxIhYsS50D6g33tlkHs/ENh5g2r7reGgc8sHVYqlGbCozLrhgICg0K6LfuL9TCvCxoDQG6N4vb7lOAbpp5WIAgIFcRX7iXp5YKZ6zp4pCOCwXUd9xP3LrV+mG3L0uNqf/zI0smXrpNMt9wfhIAu1u3jzG0k0NIo7WtvSDRFjMzG0taKvufEOZv3UU37VqUYQKO/8HaUgZGqi+SC5inTIM0sK2jQ3lhSTNRkYhwtCbmydJgS+QZX6lVLhl3EUQyWeGF6rl9oJMa8bx7vVgE5hwIwUO8dXVi9XJpMoNhTjeXRIixoDi26iiVL/mjpXIxEV2YSsDgNY9oe1IPhGn039Ll+m/pX4MPWppLl+lwpCFW19o3x7wwq8zPMyDpL6Q9pi6uCSpuTH+I4ikC2Loh0SniOIgKvGsG3j1vadaD7yiYiwnoEAl1L/BJW2JL9XA9olki3C7a+A3V9TiVxiRRSuE2ZnMeTDApGoNWRVl2azczE2HJ2JZurdKd+nBoTFnSpyTA/mAPqDmOGwF/EW8zEree3DHgQCzZppjyyA2qGXjMaKkymQxxBhSyBh5rcTED1JtWa+Byvki+fx+yVuQeFL6AGhLV1o0xemYXSGcLlO3bViyCOKWU8YbHbrG6vUapbVgen/IrZt5Da7mktyPP8bFg+tFT3GsXdN/cDyM535cGSYo7TWGIYb9CPQaszoaTAdk1Afgu5UuXBzFcbCaN6Rw5Vo2ryxm819b9b/DWV66eunrcItzUOTEa6+mlVcvhKl5glzCioL0Jk/QwXPuQtoRptCpF3VjlgsZZ3l7yzozJrpMMQ60gZ1mEfTSXCufQFsAYwdYKisLGvtyYQVqrT32w+YwFs27vj+UCpf7P3A2/mQ9sHvA6GBst7L2P8TAFp+ldA6TwAI6VGLQx2U7RglXUdNn2nsbNNbL4ZWeHHMQot6dI4HWD3fD9xKCc6quV5NiBHlcWedt6MUtuyIQeW4oWYvKBxdQB/La8E2NIuLgs9aEbjaWn+22gAaelTX10+kLTKVg4Q99mEcnJbyMfMgixFsgfi6q8HE1IV02h+JzNPxv1v8+z1uXL/APC5cuXLl71l+fRjLXo+8p290b8+Kn/DTqfgiHebt47kpHCCBbCBqzQfaAT9ohdEASHaZv4OIVLlBZouquxy1C1mHZgcvVgNWGIWrulQdsqjunq2TKjL4nVcF4xGSZEDu2l3ywN6/wBIYg2DU3grXEpjpGuSaOsFWTOYpSIKW8sniLiIDFG/qafuDwSy9Ojvej9xPSgABYujeJSzQDYaEXmJ1WRd5zV2LKFVh4tmWi9aIVPVmvrtNIejKlSttuGUGhX43M8Rgo1hhesvoLtHMfS/wWHrtL/C/S/Sv/Afyt/8KlBM9JcZfSYldZXX0V5ZfWGtsBYIUA2hhmiMXcPR1hGCyWxw3hkuIVfpMbe3qq/3BhFlUw0c3bh8yplijWXVN0bpWUlqwzmmdT+PMMlVpjZh/UFuicTUrrLsHeWyX7CySpuKGOtxdJkDwX+yOdw9EoGo2PEaBZAdTrLlMDugAWBd9Yqu5J/kCmV+F+mkG2LmX6X+LMC9uI5Zl03F/JZc1mk19T0v0r1v8WM+vUjNZp6X61+VR7ypdyiYg/gS5iZoqj3RFQlTRFlwjN/QwVvMCosPaVoFB/BLg6CMXoGhGUGricpu2tqeICRUGRoxchmmAqDdexXCVeZb0qWh2nUu15faaYoafMKUBRz1lSO6zSBAKuVDpRDtVMmwpI78BfcnegPn87mkC8sqV636XO8el/2UFcRfRly/RlSpUfwr8a9K9T8KxX4X6V63+G3rcv0v1qEvMuX6lmjDHS4iaVFt9Li1H02i4m/oNxrqZQmDlLyY/UGvSYFEoQtzVPvpqPwEYcTBm0hs3mpkleUER54guYjyQcnK6svplIWsQq40yPmavQaTY8jLNvjWIRrD4MQg01hdotXpK5Fp9wD7mj2mimS/VXqSpXoy/wAbJcoxab3i+usr0xGb+j6v5VMy/wAj8r9D/wAbmsfSvwr8tZoYMTeUSiJb6hcT0HoPMS4DmLIPL+794dzIqmHSABSnaILysfyTYg73MDa6FskyJZtYLupkkTyJ0TeVG5kuY6oKb7MsTz8EMXnsXc2TO8GLw8wFqtrG0ovUhMDTSGeilH7modPd+OsPw7yvXSaDeUqHDrFPSo/jXoRj+FSvwv1uMvrK/DEfTHPqR9bly/TeVM+t+p+B6E0lqZo8Qjc2/AjpNDKg9Fi0qrF1f64QNJaGE2b0i2a8b/yRPLOo+jF7d1iVba2E+4gBTyGyOV6QrtKyl76PbX2jFgF3eDklO66LntMJLaGpCIRji46wfEdwDqxUCopiBgFGwVb06zPiVk4QC9kFn5nq+rzE5qorTP7i36n5syej6L+O3rf51+R6rD0r1JvLlzP4Ho+tfhoYOPEHMyY+m0PQgpVNkHN+gN5g+oZ0HgKGl7scQLfgabPZmeuyJcMOw1l4hd19Ipr+EgyM+aqAYFrdgBuVpnIqpkQDI1dUi45zw7DqdmaxRAqX5ErtKzMpNAlVG4iNliQQVAjwb+D8fhUCP54sqQGu4ZhpFv1v8t/S29I+rH0uMI+telSvSvVh+FSq9KuVA9E9D87jB/8AA5e0vCbIelZiQ5YGH0WUuD8TQzYM3LvtExo6xacTW6UHaAiIxpELDsRJqV2MfmWbqMH8RIZI6mWPNKW3k/hA5gXJqa5eIVXtpF3lQ/ykOv8AMMEs0DTrjJ4siI2vjR/MT/hpGhKoou1YY3G9sZ7OCVXUTFeGOup6Hrfrr6aTYC4DUHgnbnH/AJi3p+GsfWpXrX5V+L/4EdfQ9d5vKlSpXqeu0PS5fo6tD4x36BExFpnKX6boQMPUuAWgZHTQ/uEKaaNOHs7S9poZgDFa2qSrBjAAK8S6pHBVgcFJa2A5xFxUGQWeNpqjlqZHSOg6qXKvWGCKhV1dpcuH0q8UfMWB0c9oZ26469+ZjrbZ++EyuWjWeeJQ0JeGVAA1CWdxDJGK8lvg6Sk3vn0uX+FEscmkDz7y3RXWN3k/B/C/UjLlwyx0hK/9CV+D+FfhX4b/AJMfU0hH/wADNPMful+i+jAqxtH3W/LUHMVCWXRo94Zfn88k1zrEi+44Qs/afcCJEA3D9jA+Zmt+vtAOUuVczJgMETA7joHLKX3uNVy9I4ISg36sN3U/r4nUIn7YBj3fctB2c+00lJ2COo7GGkfwaT9gRS0rrs7jSd/KBfg1IQXCuRxM7yXagwfqY+tPrUqVeJTV6E1w03ik6fnX5usfU1jmVK6+hKlfhfT1r0YSvQm8qVK9NfyPxYQ9NvQ/F9XBHVHJUDqQUFxcCpc6zWyAlILZlOO5EYAplPcqXVnMDk7aMql6dz5tnoxgtNFwXq+JXnLmvmEiAPQ3MnxftGos7RwLAK5hKim83Q6Qgq1jQB+0TOl9J2H9UBYuRgF5YJCi52GdJqCsDMrR7m+N5mOgs8QfTNQeTmXgefRYuHjebQDYLpZyGeFAYmYxzKZb9YijHeCtNZSFWY4jVajBmxlfQ1j+T+asw9D0f/Df0r1r0dfQJXqmPVx+dej+D/4H8aU3NZdNpp67QiQHANRg6o9nv0dIdJMLDnqcxvIpQLs/ZKxpZ1nrOT6mwor9viAUtSzsn/ICrFg76Q6y5eHoNiQsAikZf4mQ3oOtwMiNgftHvgiipgoFA4IAnQYCFBo2QamOQnDFNA3qDEQtQPZbjnrFHlRu5Zm+h6zLx7vUdNR9Ssv9uexBlIxTT7s+0LrVWVy94MsVUbdbMbxRbUbZyvHiZViqgOmsHICuaxm34XH4hM+lQjKjD0dPVhH1SEqV616VK/DWVNv/ABI+lfhXpX5VK/C5n2IQj6EuIFKxskWCxdlJ5vd8QMhUzp93/IQa5djMfwPxNZlI+H20lnCJCgcKZWOkFNWFjRcAMfNdt1Ptikhr3bNXKOhQqyFefQcS4TVWEHgYwVaOYSq5eE1CPsEDvwRvVsNjtGCQWA3xMRBhMgXfaNZGheOJQWrqwuWWHSGcaG3cTRYwqGh+T6V6VKh+R/8AJX5hK/FPWpXoemPzr0r0NZdTj0Izb0WMeqJg9RzHjchBiP8A0MyqtZBx+pecqp03V1jTWYnJGa81vGL/AHMGs62YdVdYUaMcPWX84PQGH/dZhBqqfcolLHW2P69HSGkeCrE6AIpdVH97y4Qvk0vFVFLrVUtQVbbebHM1xLuxLWZbgGV8QeYJeTJXcltq5q4t12jLNZcS4xjGrLKZVRpKHfiJuKxLm3X89oPpXrUYTaVKnb8a9K/G/wDxfwf/ABrPpXrXpUqVN5Ur8H1xjozMuPqsADhU0CNnX7P4QX+H7hLLeofuZTzJfJUGpJm2w8xhYanU8n7MytEpy28uoggIhDQj+MEQAA23e5cqKoq2TD2S/wBRU+1PwlDVBQcdHyfMdZprLlmRWap32iqLpi3QFR2VWYBAKhVPYhFNrl+0VLIW9nXd3jgK4HiDnUBdS2A6riE7ULQOI9Stmjd8mMVJ0O9ohXLYq6Xq/EED5gCvuyvfg4ujzKheWW1KO8LNYyy7z6Dn1v8AE9bJcNPwPwxv6V6Ki1+ARreXcr0rrNZUqM10lbTv6hHn0q/SvQ9UlSpXrX/jpMQTb0IkPHhqP63lszNwp8m8F0jRvxMExJO81XozSfNsgrY1r+xmYIW6ot5dYZBTQcu9ZDcm3ApmA643OscVaH1fFR+QHsJjSj4yv1FLdk+Jk6a5uUuAHItfwS8wbXqQUGECFh683EKItu8uqrWBUC6GtA/uK3QC/iFsSW6OceSGYGJ1aHgx7w/que6u/Y1iOwDZizmu7VhvLqkCKTbVoPdjDLiyZH07wTatruuYMDllF52iIO7pBj/6WBV06Sg1zVHVJaf4/aKtYpAF1bk0gmVKl93RUOytdw7pP8TfiIHvbMlGRvt2jpWJSbdDAS6Ncw3f8HSH+0+o/wCk+psv8HSNJdEdAqzlj0mZ0rIaXmoTVf8AXERt/wCuI7H+jpAYhw32AfcFy9rquTk6lkWBcQ3AG4E43zKz/Z7R/nX8J/XP8IJSM1W/AD5h1IaLhOgteGZut5XMcR9u1gEoXpCur/8APEt2/wDHE/3n6n+I/Ux/T/BEk3YtCBu+8qpfoJzmURqrmZt6X+N/iKZGMHeFF1FfpUWJb9R/s0afMox5P6Jgqrsv0nVahbmeZFWzfiARElLANjpVEv8Aau7R0rR+I4cLbi0e5EJ9e3SVuVY3qN/TLzHVD5lXLaa9KhD+xE02vMIN0eYiWCFsXyxBgmriuuNpQytYuEPsz3TP3NdZw94pq3qchmNlU7FEudLbvAd9/AiANhAUGwaxlNcVHUGXzUzpywcdg0IFumeY0TkMgHKukb8uw3/3Era3aIlN7unQ/wDKpcc+j4xX3Fj7hCsBJ4fgCeIN9ZRtge5Z5mi6rF1ueijBMc+Gbcjvh4RVSKldA1YlEj0v0JfmJiCv8GESZQn/AEp/3p/0ohUUuGWLmA8NPdDSPa6HFDo0sHQGf9bwEsaI2MKMaagbZdnpo7wSFjBStHuezfooUS7lbSDuyj+aKIU2MpTCaDswZTN13BdUN9XHEwK9/S5WI0jrgd2f9qf9Kf8AahUkcGJKVGZhPZIgElliXjj0MJKbFBAVRG02/E9H8CBNIOSRWFjLhQAuu6OXg6sYuFbgU1yKRaswIS2rceDeUnMtPtIqiWlII7xz1tLuj6Ahh0qf2sLddaJj8asyVm1i+TftC7pyRbD+pgy6r7xx9l+GUBxG3UixlcQt8A6Lj9sRiliYPELQTxgwDNlXiWByVYqpkKcwryKjk9LNUOOdYkMyl0OLCjse8G99UTywVGN1Rek+BUtItBm6rI6c5/Uuu3UrAo+vmC5LhYX7x2Tgj/4aem9Q9MpraKt5KJ2s8pSirvZlqiv2J7Wnj06xrUYA90gGFkTgye7cS0pi1AKXYPmp0qKwcED6hkFelApHTuSx2f8AW8atX/XMX/zfMbtTZU+WKViLDDILlxomodZwZv7Kg1ftm8CXIuzWqYMEcLqbgAv5iuJfErEHGmIB2riHe5/sgB1Xf6JuPaoTW2biNW+Qb+y5ZMQCCBGh5BwDPe5htCIK9oYg2aX2Upm1z/ND/ffc0H+bvLsiYLH7i5gkoiCAXcCF7R9E/F/Ahl8SrGARb6R1XBg33gGKu2HmDVKiUkus1p0h+k3/AKoeWb1QFAluzF9p7IlvxAWfchkkFpRWjDu18kNA+gbOaNfiN203pPdlFwjgv2Jw3ryHkxhl96mkI6PROZatfcBfzHb/AO7TZNWFuJRwwt90qIOhvKjG0n1YvwRVQv0TM32mfo1A7Beh0IZgPY/iikXU6xcHW/WPbaioK8xHYI31sQDF58Sj7JJeasNw1l50PSNB5/Ucp5fV/GvTScoZlZ9EtQcjf9a33IaYFiOE5mfFTB1m9kHkgmsazK6l+m091fEMM5Ya6IJo0L8fAxZcEoU9GGt2gsQXHMuOZAxaO7TXNIQbmZ6RMRwSAWmQLyQW0tBrAbsLCBYVDwIH5v0KnLE2ZZklYzLjWgMpZYkEQDJoGCdgy37sPC5+UG5NHSFmhvAlpoGN1WGKPSywrGJGCkER4plWx0B2gqrpqbKEaIY46i7QJWX/AI2qDxdM/wCjiyotAWqvEpJUf/AgUR5qBRXOk3kfu+4WdhDdfLsRWNrmMGg3esbFbalWW3Eh2nBfmveU/O5u+ml7zEAaSj3gBg7vtGAtJ1FZTnBKj2LmIuam1EArbcZnsEwbC6fI7R3RtJbydYEU0OR7g8xYVrc5aJ5OsakGRp8SkQU01Db3qBcvfQgamNqiE6h0f7nwbESDk+1LChXN4guNTXi/3LpK71vMx/ZzRNXMoSvm/L0oiGQh4H1J1xIi+YC7zJJZzECl2vJ03g8yWKR5I1I7UVe6+rNfzr0MQSXmexLdFZnPL5p7SjsvbZy/AGPXW1AFEfIwQz0XqHD7W+ZXFXU7XyIPMdgg7lVr7suDr6aE5leD2lDY9pZse0xAqYA4IVPSJkjVeHUbQtOsBBZ/naZw9ofaIXQkF+wn61ZiAQFsDA9j3Vl1FCm3oU0RYI+y9Dix+1DGKJhn2j6gJo0iW5lK0JdsQXFPaAP9+cKue0+jH/ZlXWV8+igTz8yzL/3ytxjNp4h+SO4D5irAaINalS6eiU8ZiU7o5V42izBoVJ3j6qaKAwC1StopHOjXcdDtHeJUaiazJtWiy6w1uQgpbks2a2lhpvSkIFZuCn39TCjOndLf6hruSNvd/uNTrCodjzG/qMS4whPMu75Ccp8kS9VXrbU94TvQHmHYvW9mXM6z9n1EcoS3j/kyTFx6rg/mFpZbSVwP7i/FAlUdRwQ6fUBm9yyb3ST4YGMMstOo5IJwqATT+4OgLgGPRXNYuFkqUMowI7R+vI1P/G/U9K9KuWFKntwZH3SyGTO8qKRgsLq8KgLEJNgAPYjVNQTmQvez4SgjrFxHaTKwLSoocWTIoINmAkPr7eMLOotFTFvLHKoW3pHAhD5ou5Fs0hC+kcMBYjYxswVnUGtUbldeY8xcywcbA6AEWLDUEdI6kF3MomV0RNLhOoqkEZRp9XHDTRoFRIUriML5dlwaYoljEfcy1TTm5iMVFltG3oRNNQ0FABuNc0LvCSNmwctPQwwytVFYVwqLfwTSIqwrcz1lxl1Mvwr1bErR16TIc61NY3cXBiSBalkHuSiVG6aD47xo7LVRbtXEow/Sdxq6dWsqRr3Ap+2ZSsQKw/uOBUg0LdLaWcQNuwFW/jpKOEbL3gA93VjhWNhe7++YzSW4hBjIxspRvYhKFd1L+OLTDZ58cS11a2+nqQzerezFmcfwMYc4TvLQVK9R6PEGshQD2HPeYArwWhqJeQ2TQ3TvK9C7XmLGa6gh7srNrHYSWrasoNjiA439AZOmkW+IBgCqa2T5jH2MxKhXum0uP/kelSo2khtmE+SIzoTkMO42RRKE1q/KkIEC1aAastMlg9C+xfmOsYlxThODX9WVbtExFBUwwVwB2Y3RGpbZznM3G8q5DVfBydoBYCkSxOIllttdNZfBq9GNpdwtKkEapiAQEQuWIL/KaqNLtfArBrgBAAaFTF95NbFXu29j0MtekxjMWC98hcwjFr6quZS9k94zHyoW9oetelflorfWDdGdIIs7T6itFdIK3RmjnrDbsE3lmZNJT+b0l5uhKSy9DhKKAVpjXrNC2hbC8xlhSV3Q6zVdZgthdI+5XREvVS7Fxy0OWx2BEuUcETYXbjFSLtB1Msxx53U+YmAFh5K/c6kV07CEGsPojp9wdCipuXzKQK84YItRdHMDjxJBWs+bSYcgErDtEQK9oH8pmD0jRUdBEgRpz/6k7PQLmE3/APbmou2ULHxBKWk3fFveGNCjbttFhFVx3/swivoSoFWUz/mYV/jxZr7WDLLqbEMlcMYKExHSJkIc3H2Sc3KdCbEj8VJnSmD7h5NoclXecA7I0jyS/EtBRtjrsmzF7Rr1olWQM+oFICinYjrHOKwhEbBg936Q6zKAUB0icda4/A7vgzEosN+A4AwG00m2zGkW3qtLZlh3YF/Hj/g4VjH/ADTA4CVgqFZpMdoXpQgGsrpP9Z+4gcUEW/TiLLh6voPrtLJdYh5NCU2gQy1tLxDFQYS6lTrXGW26Dq/BbCJxgMXu3uvMcwXsX99owlnOW3XvBV8XtoEMlg09Gctjjef+XLdhkVcSgBlqxakq0XNByi7Bme71T6IJTcZc3zGWsZrmBDAKmxx+pRXtItHB/MQtXe2nsRmwvKW/M0UPGElrb4PxK12DNbfMREpTUbcRJpMfa8vDd8Q60OPpBusIHszJpMzVp9RhYqYxGl1k59H/AM6lwl1GOGE5vDhvWKciGf8Ax+JpsnxDsqeACXEv0SxlhWDIETTmIf6fiXf6fif7n9T/AFP6hFRCVhqycERYIbdqtU0gQf4/EZzSGhZYz3PeZYtqesodLXXcdmusQDkjOg41l9uU306OOgnmZt0adch7R6sAKlmhjtEC3/d0iX+v4lBdvb+GLxHQK/NCCUyhwjpqO99pY8IlfVZltGHxb7QrLNx/j6S3T/B0n+M/Uf8AbfUQf8/tEVj7xQA1I5RblQ6TETXAdiMqEI/hczxCEovbp1lwpbMBQUkuOkxzNGDbAqYjjgDaqaCOYWrqIR5xhLrtQV4I+QraDgcSlS3hRAEELV9FmsvbK11HqQnuFExQ/wD0DqvYgA2q7q8ruyjaOIY5yug3WYazJ5rz3YxdPgn5mtHq59x8qq0BNicxX+xG/czEaHJWMd0llRWN11YjVjEAoqW9JQStV4P7fqcE13ieU+yXTB6DKgumiFxYUloFnpUSV6VK9Kleux61mCm77xVh66aMeZ951HvLcoI3e8VfyQUdVgvMX/ES3e8DdVYV6FO6eZl3feADL2pqXbo3yl8ktu3Mtc92OfUjtKeZRunVe86z3nUe8W9c9/wupdy/xuMPSulx3pzBNkCLZnn1F0lEpWKuIHVCfbSOrfcyviDgUlR3d33geUWqvSHJDCLHd1Y06x9A6pLO0L0QOYSo4WmC4e7E1fmZGC2V4uyOCID2YE0QEYKjq2P5lfILW5ZoY9w/cCaM3GHssPCY6ii/Ewbre38xDAC3NkAi0F2Lt+ooBrrZmVigGsL/AIY7QoAwHSaXFXOsi/MC0T3hsdElFESkcY/HWETEdIFkzM+lx/A9D109KhBm8dYSiJUtl3D0v0I+t+qpdRhb/O45lvofgyvQG43MaQCDQgZX8Q0XcU1SBNPRn6MqAJQ8v3FErBa3zFFVE01sO5r7yhSOF/zADR4z/mbYUWo9xwwVQSGhNK7NiJKEL8oTFB7OkPETqB8VPxKQ3xd6Cs+5EAPcJfTNKhNB7w0TkB3ZP2RN5UPELRIp2vSBHJ5gYNKY7ELsBcsazNbsZv4mrGyOC8HtFZItHvlli4qgcbi/Usi3lt6xspLrVzDt5h69WmrXA9d8kwCLAa/4IWa61NcGAaRc/EBAyhXzK9K/B9omJoel+mJUdGHpfpp6sCVEZht6DMSpaL0p9pwTJLphAm8pipZVd4PvKgQ6y5m6qA1oxM1mJ0i5phkxKlety/8AyJUHOkHvZ7TZlHT87i4iGzCgrU2PS4iEBu1xCGqVVYCU/uajmf6IIpSWsfiXaJSJkNSWrQc435DTGXipjDa7iMWxB6RxgDhSkj4laQawTSc4J2Gzrs1Mh2xdHf3zH36+mbJNWo9iUBR9FhPr82OHhrAPNoKowPDKH6s8XR+5nN7QH97XjL9zDxbBttEs+PKw9bx9oIAAUUYCWgU0Hc7RvNp3ud4DhpL9mW86wxU0Saiu94i4O0eTZpg+lRMYjtURNSZZVlbyneVCX+FSj8THoQrVmeFLEFLFrOTIG2Vml3S/kaT8MEz5J0IrjqO5FnTgYQGzux4aAdFKH1BxIKxRLFlRdIwulcnulEUJo6iklfEsJsNDrnDM4I2DJ4XLby0aNeKzCf7ZppuqZXJeQLrWMyS7BWltp7lRTk6cJv8AqzGMQeMNrYuXwXKhGFKmRt0s25iLhmeHsQVoXWqjCgstnoapbsJTAkGVqDXRtY6RzdWTQMLCoF0AtC9zjxBhfTFYXgxdN4wmSJUZf5h+Vd5lwQ1GgZWGjTOsWqINTq5YfisYbhiOWgjjQZ8o1rVSlYWusTNR5lSUId6+z5S2iRNWPmFkeB99bnSBBFej7uHpAFDvprJ2dO8Syxa1mADeco9xWfeUtBsYYIJqWj4T9QXhA5Oxeu0DKQRrBqW60IO9/tPpmhh8ql+DVR2R/UB5RDlQfuCzTVjDYFts1KwCyGk+6xJGMXgPvn4jTE6q/UPqBgNTgEzMLkuyqjIXE3m37udo8q3DQjwyPaHt0mv9UeE1EbRXxDRpwx8kdFjjHL5yF0j6zUn3tIZtqXtBjPEDIxbsiUaZhrcOo0Y/hX4P5XU+IzMn4YwQMNwqDrQQuZMrGluEVmWRBYhUVYKxzHEnikqpxEwNZTrXbQrrrM/Sy0bMsvZinM0nTBKLNoiQceggcgPkIsBaDgzh3UzRXiLRg20hsAw7BbXWqIASxHW5odr9kNQKTAdR3JWLtxmWXroSn9cByhuF04F95S61mkIEbLlra5/g6Jaij+oiSDw1IHxdoUY/hn8LhGZ9K9NNJSB1ahUdILi0hj1x6CQFTQBrCfVLcPRDqn9cPEzMBqlxUezf7gQnSi7f7EBagKrTEGHgCEqwcWbJAYK26vjD5gos0UB7aH3jAwF1nUcMOdWGLTj+U1vWA70JNqI3v+klwLMa+IKZa5LQ12cyx1G2kSzzUrWOx3Oj1mMRFuKbabMwRHdDvh+pvnJnVqz5IgX92H2kIUhHIGxDo5rdISuwWS5Wjoe8ZhtqHfcVHfp1eXWJhQyFQ/bBkqUCgcBDSc9YdcFQWB27ROKJb6EDXzcAxnbE9pUasIUqpolyiYZxjBGrpa3lcTGimYgNSO25wy2FLvvfjHxFoCcew8MxZiRpjZpiXKqVKZdI/wDtmDoLAbJpDH4JrdhdM2pwiHJCqOCPqrHPiUHHLoaHhVK2Klv00hEzE1orerOkgbF9pbF58b6R8IIlyo3N+iq6e+keHFiCVvsMI60JK7hWgN5AbXSKjth9JpvsmzFZHIAkb5bCR1/YtgWqyGFOkqlawGDZO1vFTPiy2piKXMTpBoV3NuFmxMMmLDoG3RmCnyVWg256RJNcgflpt7Epb5UWvsbow2Abx11uX+OfwPSvXeUN6GYALlCjVi6mDdTZ/C6l8RkDZdH3hZOmp3xi4AYqRLBwkRBTksvUc/SYoyTLqeBI0FK9VdLDxWYBExDNHRgq1oRaCmTi4cCm9T7o+pQmWSp8Iw3bu7eBUAV0iXQBv8nrGRRzvm9H69pe1n+JqH7Nuuu1PvG1z1xkTBv7Amfpod6bC7t7jQy1s7QbwCHRuk0VBR7D3i6cpJz/AGQwxVB7iShNvlclcR43L9y5wNXOf6meum6/sxaF7GL/AHcxkE7IQ8MQpczQqucMGHRktALyw3LsZA6v/UXGQOiGVu+0EjCisJqudQrdgjWVOLpjSX62rTaLkvfPxMaHqq0OmNSWLAW1Quu7xDeglYmkcUAs3OjL+uKKhD3ippM3mZAhkuLlwkZ4/wDG/R9XSa1rHLyRA4FIFJ3C5dIJaq1escNexlZp6YIyAkqu66zHLZlxcDBKmeJg/wCTFCVyKX3hwa9A1pE7WUuSddnzFgGrCpw0I6c7XgbE63Fa+M+DQ7ZZ4kShoMZjB7Eoa5VcDKc4PaEuw1SDYjzcdDa9kboeLjVhRQFytVBQhSIv2qX4l+g/hcuEYQl/gHuVD0gGm0RG+kDuyr3bvPqRmSlUiN3pFiVurBNeyRbNPqNCkEeZUyZKGOPs7eSBxJGcJ/xm+9oxbR/VR87ycFFMU8L95u9qhtXTvNFoNsxAA2UWTJKMJoOGDBHIYt6dfuOw1cOKeI5KHZwXnzUQfFQeL4+5SOiHjP4YptsvKz4iEERN98XSROw4H0xzxqW7mDyWeY1ngaGLTFCtm3gbLRdsam7qpfGj5jhJ4dDxoQUKZ2RjxKGlLaxOjX6dY8JdAT+k6EW26sS+0jCgcjd6xeOIJxekCmPpjTzahZZsXo5PaGNCZxHendYLA9azAloPAlPiolIC1NASxFago3kNpcX32ltVDku3tH9VvBbwRStlcqwV8JVV3PeP4XCP/nXoMs9GZ/C/w3jK9CXLl+tTeX+Neh+LBSL/AJI0QCTSi5q1Wn4PoxtODIIbDqfVwMTmWEeHif44j/VrXY1e8MDqrsUd93j3gUMomB2lXpBVfhk0bCkyfkD7GZ5j/JpGWl7YA9oP1Kt2NOG0SVqjQeGITBddmo/R3iAOrFuV03ppVwfarcdvglUAGcjZPGQHmIKDXMq4hDtjPyMdmglyD+Qjdd1W/EuQFct60NmzUs3abt31DaM3VJ8QYkmpR8lfiPaUWr83geCOdq3GtyGP6mELbRTPniKkSxKR5IEUY6Dub+ICBtBpNmnIy4EiYY4G0LE7YKx6Yx4hYFl09DodYchwjQ6F0JQXsPh35YdYNTwcwHHrYJyG8Zisr1ZwBpMF4DBp0l0otd+s3dYUMfEVwF8z5v8A4WV636Po+jLl/iy6lwjN/wAb9CH5EuGp3itPLc1cmZkw0Rj+Cxcy6yV01eejkhv+yrhRXBqwFTLKNqlrDhW+SvaECfgH7lOyH+N4wFoZR9oEyQ0sNQBuk0e8NLYlM44HrwzJ/KIyt6cm/vGzZtmMtu7HsaTK5hfifD9yutVHslsyFVlH96dhiZhyuDdVdDY6St41N6d3T5lz04FvAS+1xhaNcL0bvMWVwwc/hC+4xBipIf8Ag8y6gbWsYKrFvpERbDY0w47fl9zUHWAH3jrktnr2hdNOIl1oQ6HHU2lsA6CWBv8AtJo1gUp6nX7lFmfPoXiy1GynjMdYEGj/AMalf+JKlfg+jr+b6EPw39a/E/Df00pd2I74CUUgUej6sSKoTWmdO/kfEKo+DW9292FvTdEJM8E0U57ykx2dVualpk1i1q6ox/sSB2UFmRnfftKIA2Dcq8ytWLxddILkKM7Ro9fEcFWYw5raXxoQ5E5OpLi4fC39vhxFk95YKs8wirHpGH3IYNlsTuEtDsnBsBnSg88zhI5afBiB0amt1h4WujR5Ufcp14mNOu/wOkASIAFAcBKIdYQILN/cOUWqTXp0i0S7ms0StIwoy/FFkG0HDM3W3pdn4ZaPaHoep5ic8yseYmYECDB+I9T8tJr6hEzE/wDJMQ/B/Lf8TX1r0JXpdQ3aECtSC8tcQUE6xlemno6QwBer21ldAzCHyiuFbrqsAWgK6kEhB8Eax0vdidBodjT3id2xuusoSBmkUilXHdZ2nokf55blPIw4AOgT4go1+5/uZhygeNLZyja7furjMkMAb4pmHd/cR/T8OYgS2UfJ1JgpjXaYe+8rEJqJkOUvgPllCKDaaOVMxDlO/wDxl7YpzT+IU5+gTzUATasxe0rMg0uvEYVla7QgTeXU0d0x0dmIAoaf1E0ETeOZUaKnUisN0VfMYHWW6FKquY5BsaXw55jlkIcJrKgSozU4et/+lQIEqV6L+J+G8uXD8CPo6zf8alehCHrUdM4QnAZrHT1mSrK4xv0gARYldNZXWXGqx1jFrMtVxDZgts/y57BLzVpevj2goNum/eVEJ1VOMQqAur8Oky4N5RQNjLpefqXKUuecwWLoFQLfbea9Zt+zUfSw5D2P5gWSNAPuZ+YvR9VVe7LxruuWXUyrWoGcLfMbu312j01mbJHkFq5nQ945IRYrJdq6W59ousDFYnu/1Hgv9bWWpZ6g9ioi3dH8ssWTlYff4EPeWct64DSpei7S89Y0G9RlKnmJVNraXiXuCTkugi+8VTXthi9fJUHSALCg3cVLJ21TXRqWbOsWII+2IglXMlbXcaJ1iVlM/Uq8ysyvTdK9Lly//beP4V6berCPof8AgH5HqeteiQRpJuwVRoTEa1mgUt9kA8ObNgJ/EFEuUGZOt+ewTK7QBwk1iRqusdWhX4N3wXKciLYDAT54QIClvoHaaIw6iFHNMEa7Jw1VjdgpRw9Y8UlMuFCyPH6O/DDGS+k0wVXGYmYH4qOujqYqzHSIJIBqMptuM1kMf5ySzoQF4c32PuHgTD4IUAMS8f4PEo3W4fepClt/8HHzF3nWaJ6aPe5fC0BYrTpEBwtwB1WLa3izd5c+xFdg3Cvda+IYijYH0QqFtRxd72G+ukRAFuBdGt1txrH+NaxV3YFzDhFIU7N1Fx8wiA92WIw7IXsAABZa4MEcEcJAEillgWroEUYFIjY1h9wZUqU7EXu+IfQHszUA7nokGX6v41NPSvQ3m0CV6n1P/F/869N/SvRg08xEzrGF2ezDPAsGr28NkYaOmfbMsXIDfI/3mH6g6wDYNx8QiN/VB9QMxC4A89wUMeLlLFawgDiLAEQYBu3q+CDjMqcIVV224NU7yj5JrWnQvtG3LotrXXvK6BCkSxJQMAWabMhepxxH7DK7EHzcRXRep8v4gMHMJ/EfEcrNop6u3YihKvcocibY/wBrGXRCcG15+kouMU7ViUA16xwFOdOsp/Vq6ulGkUGareWOgK4axflYaAzu8xag95RBBibDU7uDzBUWsCgWh4xGSVQOw6B2KPEtPS3UFvYN4jQW/wAZeeYoC8n7v8QoEMTVz7ghxFoS8x1NHMYKLtOAUYlPSXCInXZtuKCYJA9XHpTzNkMUdOwyjp7iA0Ud5unxMjSV6V+B6sqaHosI/lf5veVy/nUqVD8SGsSYGOI0am5ueS4EYzcsw9qfEsU5KlqFa7pX8TCwODaXVdKOriHtUYKbNa8sQAtG3A3vbr3jqoWWWIbl7RaLUO38RApVDG6mMe8G7MSkYgWwEatI6E1uUBccUwd4Zojs0gfSAcDK/MzHMpWL7+0G7fmAlAL4QAprHS+a/iNOdpYOyufqIhFXKraxAhT9ASYLwQejHaGYA4cmvu2+lSWxvpNbKcDVYx0bOPq7diImWYW86Fu+X4jOUlurj9yvlAq4MCh4mZ5VddP7Vj92g3L4KeYmyger/rjWWEOTV7X7zAAroB8VDJIEdUPPLgbSgtWm15lJHE6Is5MMSCavaWEyvS7KhUF4xXv+o0mImJQiBrFO9y8vDoRVW6Z84letXOsVtKtyU9ICqfcRtYTKpuPSPAa5jwacSs1NInpfo7RlTb1fWoH/AIJAlejoRlfhU39KhNNPTCbYdXeLa80CzkdztC+viUqOQWf6LZ7RtRSZ6vPwaiLFGOzoPmDTpY0KXKcmqWB08Rn2jmFsHPaXrv0hECaIV+FvzBalUYopbAWUd5QFjU5ouAtR4p2cxhlwwS1TsR1WltBCNN+6Lga7RLyXPObmVhjVI00JQrn+pmDViAq9sC3s3iCotApXU1I42UyogFh6N4PaF5LRlgTc85Ytu/o1Zr+grTiNAhGCrghS8n2yv6ly9Vp2u4EKV8T7WxrDbMEIpEFb5P3KvYyLQQNiLDJpEuOaRpaKa0+CJRDOQHd2YbaLWXKwAr3uniWN0YN2IqNHalbzb4ltioj43EgrOKjJMWu110feveEKuXLcy+WJoHXPlZH2+olVga1PExDTHmj6Ou8FZM08UolLNqt5z61D0q5SVWCaOiaBOwRlhb6kRo1YdYmpCBOI00bgelfi+jK/Df8A8qlSvTX0qVKlRPSvRYaC1KgHKVZl/wAB/UIZwhlX0NvtCJXdMLqfF9GDUDhSpcSgGwLXcTfpFvVXvODldcK12grap0iCFDemsQ8NS052+nzCAo1nQcvaooFaPaWsG+ZcuvYbHh595T4kp4GGMI3iBsxxyzT3Rq8RcLLco8aj6RWBdxqO03gl0wrdcQDZKNZa5DWGwfF6FN5qM0lzDHrBGGur0DPtGQKUtTuzMzSVUgSf8QgBKIMK+YcT/G4ojVtUSH9mrhCm+1R72GKZDB5cvmCqwJtQwfUVnWxlEMLm2mVSgKjY/uO7wJawPDg8kd3tDvH6IgOasaWOYKLqCd6a+pa4a2JKOeE7EuiaGoP7394YBgVU7h+z2jBusGV6cviItU7G8RkKRN7ZrsEqu0uXNJtcpYMuVKdohldLtEXXcxALVR3xEt18Mo1D7RG3E0lf+W8qVKlSpUqVKiQIsJWZWIET3iMJpPDKePVY+jSRRMiOSG7ONrbPJOdZgRFZACPMCtm/fxBdBQz7OZlua0ftAoTkZ9pEG8qBaBFbrMyCm7LI1q1qFlsLxh8S/RSYaPDLOZcA1mCcv4ZYpqnoOj50iEoOrxKIOdaj9y4lTfZ4lmiGFJjzX8CGZB7JwlSxGG6WZarxUuRjx1f+y/MGrLa5mh6YmCvoXfEJ7AMBzKwlhV7IEsTk75BlO/54bTCq6YPvP5wgdhG1Z5TSHRqEDVMH8+JjbcFWDp0PmNXt3S5RXWUAtXiDgKEM/A08xYAN3B4l2qC1cBDEJK03pOCXcl+SLWOx+YQA6Xo7wqfqNGExBa6EwB9e0dKrus/uaByDTTXWCQjTmevsY9Klp1VnfaNJmQOXyHYiXCGK7krVxm4a7S61a7wCYD2m2sVVC8IKWnUGYK+0s00RdMoit6+gMej61+FSvTf0r8MQIzaV63Lly4HQRkWlEtdXb4JtPIRNq2Jq69kmfEN1QLNoxdQtiFleY6BFpVfZ1XQ94Z1e1x6H7YRK9QPW3KaYIRX9TkwI2e4YwFnZDdTZ0Zcj3Qga/wAeZVdch3FL4rEOHVjFa5Hhw900howsNIxzCRmhIISgZcuYjLQDum/ki84YK+J/Ufo6t6xRTo34mhubxqDkA+CIRK2X7zmo07ysnNH5GXdBydWZ6BipftjUNDtvrFBXR4NfYS9pkYWrpM8yjxCYQoJ6YfslzcvuKY5yU7CX+4wYCLOgXbMHJBfA6cviMrzl2IC9bmw5d2y9MXH3hwBodiPjSuT+dlivLjAPG8qu0DU6fPUvJ1fuEJ+2NobPOZVqdN5gQxoG0RAY16xjWGFs8oZo1l+aEUtNzPN8xoWwCL8QuUwTXY1ZHo/wDpNsBR93MI3WGwo3YorYnTLPes9qlEaxl3CKkuLrr5wdofyOODfNZHiNwwIAZolOxN679dzzKTv3lp3QU5HhjRpQ95S8elzX/wAD10lx/AjDT8iJWukwHHZGnJTUV7ErCvM/xDFS0o1KujUfVFu4QzG8RAQDiKC4uwpPIRbpdFfylNZGtxaZSSQ/FPe6TfVxH8thDXjZtcscDrLH1t9njMsZAONI/GDv1r8xus8XGgg7OFU32wOpDTsVdK1sXMoFGXy/olxRoq1e/SAdmGMR9Fr91BtCA1MAwDD+nzEBYqq0Hc+pqYDk5OIxIKxlDufqYLMj8TdKyfqXapT9RaTgPJF2Idx1lXBD4nCAmx55MfJK8R1+HZ8NS4/yORqXNwO3kqOSpYb7xpiJCxZhJSedgNO99ekMTc1g75L/AIgElGgyq7R8IhR6j9nLEk0h9gBGO505i1Dd7zJOsGpTDYYzA3VBnw2Fw6Lq2XbVBjEN3VjT0veO2cPYKmM7Bp8x3dXMWbL2DmDBXM/xApytkYAhigxGAHArQlRy4q9uw+YCBjMQ5Xa8a9pgfyVg69Xq5gByQ3WZM2EFmBVDm35LHvBd11tLGUPWUaWnMWF2tcdztCwGhrXdDWyACPCTGvcgfh+o8hSrQwdCXQSvMdmvDG8XNZXoSzfT5lR09DVrPpUr03i/jfpcslm6HdhloRzWGIbTN6L2hm/53+IbTNnciWOy7GDsS8nE1j3lNaUfEuQGgn0lgJbtfuMqI3/Qm2wrL+ZyxHT2ltQtVvu0IUi1dX4mhyu0Y5aDpqiOLIdrmdAtcYIEovN3YkUsDpS6+0oW0IfUFYAthBY4L8x1Xdz1UfuaBgAxWmkxlnpMDk43hseguTFbXsRyXfI1qeSBWe0dYueXu8eRKlUrP7T9wdU+qI9pR8VKlv7Qs60KfMHQi17EXdU9ro+olspCvLNUuTCHhiF2VDccxNAfHgJh8D3UJLog7kNOzY8NZT8V0xRvceuqstwnIxFMS3D99YXqCtsU/mDNCotD/MK4r1MJTp7VZlq3AC41T5pie0KXTYx94+QetpmFFsSz8vL9jArwBfLuxEVl1mMl2BjeCyuCmsCquLcQDQG4GEdx9gzPNeFX3Ko2h+wKnI6yHg0JWPbFq177eYoya0CPZ3lwPMGe5e0G3d0O8tZep6GPAfNxQxbLDtdZqWYMTNvohAlJi23g8ShrJEM+rfrLIUNRRz/CKXc6iCCe8UHO4R7whophGhhAbtURtNGLLgyoQp8mP3eIGeZ3hqJMqAKrQG8ybPbioW5yvgiv8Ll9JZ/2JpvYXDWX2fcR1YdUjNNrawJoYgXQzBqYo8C1+4MIVLA5VyyjMM0M9qjwMwWlX1Ym2UAWdtnxESjpNA9RhgxnrFi1z7Rhb0sngjZn43Zg8xuOt+Dz/FRwIaXTwZQ4S2gM+6wGith7aMCNjW24bfo0yqx1CaGAmoo+geJxfa4uxRfiVqb6DRB9H4lQl4B13joVXR1dD5i0Snq35+ZZqrvsQUriolYK1JbcFmYy4olLeJdZJoWjIx1XA41IBi+4wVS8U6+g4oQCWzeIvUj42KLlaPiakQiJNJQZOGAqqnP3O3SdptfN6ekdxf8AYZ/QAPErTIKPGIXeBYN7nIFF3X8OJXzbTzeBqBioCbBoe8yQK18rWGaaFfOH9MF8xA10Ejh3lRJUBodF95aaNgfJgUuHEF1LAFUPWWDFBHKd4T6QHC80HzMUo012eC4UFuDP2xdtICg/3MZcR6Fn3MmnNvqagLFA7SgkpHPmujrAIiENjv2ESta1LVgAtx2NYXrBsWQ1Crc2fEJ04E/g8oE2nceKhuwUtVuMQAvWwfDv8jmOCWb9kJuUE2YQsdQFitQdyDbzxFXDNFvadOHFPxG9ebC6VRUx5iK1mLGPeVeoWm4ap7mYPGYbRVU+E+YWEA/u3KsekHGVQ6dn1bcSnJMC90oe1vn0DKn3K9c7AlAsuDRNSabpb5miwdCo6VAdHMtYBfMBbsojYXZYdU8C4w2hkXSRKgSgpIQujnrUIthBa2ZbeTE6B/GYGONuy808ku3xB+zkjltDqhAiw6bHV9paNOP5GQw9ysKdE2h/xzCMTK9itYsAC3nWEoJjkxe8AtgtCJe7CUiNI83FjWRM1BXqlX1GLLGfBtKOUpWVzdwI3X6hQQAtZApOFL7qiFCA0GdBs5jDxpxBlYIBgPk3P8+4ALEDDQA67xCVIA0st0LM3vcGw0fevaCCpdbHR1hyhaTVEBekp2ADTrGAP7IdesZWvkV/MdZWB4cAfSFZZghVa/xDqrPu/wBwC6FRMry23wP6irRP9kwDAIqLoVXm4WRqn1N6Cw9IKmyvJwS9Gll0JfTTNz1gi/EtMFyOhdV0ZdbKvzwIAGsKHKH5XOAq3S0t2Cb9OPsh+ow1FfUZ5Jg7G3aXIBaY4XHYg5ZHYVWgTMcQM+DZBGtLpsTZHhgn6YJpYKZWqmTUbF+9ocBuxD4iIpUuc1CWmRVecxI7NTryf4ialV6Hlz5iLcK9xlPw+Y5RQFWNzvHQgTewR3S37hB2DmHUDvu9CAkDoEVNB6HSEV2UU6NYtEvXuSs8Nqq8KHpLinY0f6XFwNlBvNueZV70XV7r4PMxC/YPesxuEx0z4JhMjbH8kbAIdz7qkSW60NT9w9S/LPuzFIoNUIniWDGyzDWOdmFkOd4YgjtEU98nmDWyjUdRIIZuOqqwhuFD7iXgQVMawdQ1fEeynvOrY8tEusH0L27GkJcN0F7ukKU/5aJW1poNSyJa3g7L7w8zRAsxMFTrNpSVjTEMQEtubqMIo7O0QK86g/zpAWzqzS9/+Q27VGNto+FJprm/WssIdxR95fNbg7Jp72QLjyvNpbvSy0AGxEyH2YFC2DmFSRvsmnLGq0i4rfEsM0M4RH0xDsPkzTWKKLOs+y5NztDKzaQfTc1r3lmvuYPVZIz+gXoTIQ1uPHmzQ86A7wKiNuNa+OXftCA/BchaBL/1YH5m03RcFjBCrWzo/wABAaAaBgf5gFZqhwvD06QttEafR5iC4N1oyuVOq1P5mEM1U2/tM2lcTzkGwGgduIQRVAE3snSAPj+YwTf2EwLYU6uss1hVOpofuZYtM9UuudW3wO0rIEcJ/SNdXhpOGKyIUG0895dGuu0FsPmv8r5mTWk8RwdWCtcr2XeMIsHLVxg/OFbmUUr/AMMTCyVoUAaB0gPTBFRsOsMBR5r+cHrqN/szoIBw25wa+YSyG8BKYDbQdXBAHMD7SX9A3s1DZFMvWAsiYkOwEGWhCGr1YmsA9oRKc/4TSqBqlgjFNXt8xTYtWveZsIKX0NoRGm5HoVwybjM0QtMrh0JYMlzh1i8NeYYWe+GUr44+ooXVub7bIYIFp/Clu26ih51iCwG7St99ZiWaYYKGY6wA0OS7hreK1xCaO/2IlwiYOM37Q2DIfsiwgW3aAJRQlaN7K+W4EUuIwG3b7RViX2fmWKRrjmUEHIG3eDci26PrtFowqyugECU7JJQvFeoGIVXcp9EEAt2f1A2FO3xOGNaO1hk7mpLjD0jkVa65TcIJKqNn7jyUuiRNP6xLZgAGCHPXrFC2WHGt7SmRXcwrTPPSYkHc2WbGoMUkIK6b/gILUND1NVCw32rZmcBedWbUsDpDSGujEUkcGpi7V7Fe8JwNm6DR9Q1jpUdoI1PrdHqQiSiiw7Gb3GWpjfS80Y2NDmHgzDXqggfWmfJiTTLOnQG0qpS3XEDoHqWCa/bVmOwim6NV37gkXAR+oWTTo/lCF4jpudRgJtsC+hBnSaJiNKrFXs/3LNho4wkdxun3DXWX7NT9x6T/AD/UZ9CPvFmoh12I5oV2P8Zj90N243XvEmPDvysdQFkAMXuRSGlarf8AiLQNYJqdIq/WG4I0UA2Z5lZN0L1TVzJStoyYDETksP3M04ajHxcUkr0oZkAPDB7Dvial+/NmFdYOxXqy160THvKRN5gKzfDoe87Bd4XXbh3A/uFENAleGWF6P/IUDgprPomE5svSONTnpACodDq/11mHY0Nu6Aq0W9IwMEbn+RiHhy287suzU4MrMVQNihqUqkyMa3lZkEOqL10WNZWWnO69XiIsgMMXoUaG3VjPqIdQse+IHEtJQcxRRZruNO9B7y41X1je+O8FUbjxR/nWXJC+j/CvphoMproWfNwMFkR8P3HpNrLwv5hgegBb8Bb7QbNKjf8AS+JaJ+4GaGm+Vy+CVTzmpf2e0v8AHJFjd2eglMO5TWBGhHe+zTy0fiANGzABVaqQAaoVyXBnEuHqVp7Ruhez/IlGtM2Nn0xYAsCu+fpGNEUrB5OGDUudh+5nKBlQD4uU2LXoK/Uy25aVE5o352idNMIkPlMpr2A/TFzrgKdAdHzBoI1k39McKIaAqFAqbc4YBXsi+Gsxh0Z7adDUdbNoNnAHV/iVg4AzuwKZQeYVAWrYLV4IrJCK3NWPYezGsbtR9KvEriNl0fERoB2IeQUfZKWRvJHoQ1nQl/QnF4PaGaoOMILjXLuygXZU14LoNf4TLHoDQmv1tuJeVY2GHuRCzvzCDzgOqO3MQlNBd+jHncDCbQtJT0ht7wvEFilagNdWPJQCHNMHv9S2KyuYllsrcZ2EzgHeZrpESxOqQdiKs5jClrq8woGtFUkclcird9ZsxCOuwOrF+4NnBLAts65JqQXuEMYTgQ95VV4yDAhsN8v4g62Ro+fmDybwr+ZSKlb4+5Xal3P3GAVuaqsyFzyzBEtOa6e+WDrCFDWdcSvMVUNtZ01B6rs8GYoGqasdDvhJXrFaH4JC8Q2dkfS1pliVbH7OoDbq8HWYUCjMbz2NCY41Tp1m8oEzS64siKW1R4h+4cRYS3CPh/MFegteEBIAJhfk8RSgdbbwU2l3S8BMlt7Mhx3fqUtqquVZT0VYNFiOzjDBdt9q0cuBxvDvKYB4Z+iQHjwomPcxLm2LHZr+ieYNPox0afhY3YWPoj+ExpHV6qRJzWhzcv8ArsF3bg88sKpd42Pd08VOVzLW3oarEgYyjh77O0FAKzvDVqesCtJRx0mILp32i29eeIsxTlD74gV4/IW+cTPSG2LAwDLpOyAwysYmImAEvyy5p7i9yCijuWnTrFFpxo0cJekXsGzNCr6QqrHNTs5GQnyR9Imi2P6QuUiZRfRjYKlGrzSVzMgWNXxK2zua6K4Gp1IFJG+yMadmHpNgBxzLGUSLnah/uTB5h5eJv+SwGCEMzL1Oeo+JZt9kCYSpXWVA9+Io6QogwrYuGldcfsIYK5ocA36wxdut3zKC9CbY10P5gGRNUUeOYA24A07oiZkLUqtRiXvtEESrHUgWGzLfD2dowWgQUneCHF6BjulcgiWDdkXHbocktB0Lg/xdEzwgnEvqpinQgbQHpf8AmY1SZ5TErksjuJKC9W42jPhk/Us7kCvMKvTZP3DCXRVpy9oSYgUYPV0fErTQxvHRIc7ONawt8NPma4LneGq6u0JzSzPGt2r3Lg6WdK3cS3+iA+QQjfuIUqVvXSo9CTRCfMumNIpgRRNDZXioMuWwCVpmaJ5I70duUgnIigMDr0jm5GssOr+mXhN3WU2OncgMrvUs+wYisXTSPV46EWZVncX8RzGXWWdnb+o8N+zusj7ROrLry7xdDa26ywCEacf2jNBzyzbBlUrVBUOoYHnWB9IpUg0lVjMskrAcq6+5UwCPVpYOpGLUZ4Ddg6MTeg0Nnc8MpgBToFw9z5mWjoxZfw48Tt0IAZrtWscb1C4I7oDGcy4NjtWeXLHli2+xZg6xfLJwQs3WbP1MIdtU15g1Bjo1CwS0M8GozRi0q/lhglCqcHaHr6VePaJ4lBsVvKBAiXwfzcBSTrhQIjllKZSVJbDvmO13FF+YXC6zFfMBsDou/ZGoIHAuhD4RUMN73zGSUXQpbVviAuIKd0OXfMV1VJjaddkOv9NO9xe4wPFHFotYm53lnGLLGZ/TKEXnxYk/d5MpenQHoaQodCUdmFW7qYZAk1IxWagNy1ZfKW1wa09w/cF0WtRiWGAOqf1KNOOZrpHaCQI54O8wSnYjtWkQYhyte8uEDm9fDBwLdIe8zPRAfuPLGfDF/gKjsOHJFMfAik8wkDXqykRWdVfhgqKDRwvZY6woDW46y7Rkwd4yg2WG7iUguDHBBxQ2/pLn/JlEEjT2yih5X4TVtFytNiiGaF4Nc6veUVqC0OpDgq6BrsvHRgW/KAw7ndQy00tHYGCPgBTQo3TBIDL1N05OpEecQbvIT3GYsvnQ+biFi/6KqDpJ/wBF3CF470PbT4hBQzmA4NSkGy8ufiDAuugnywjNmlm9YgMg1nY/z0iWnq690XIbjW99pnyLdm3uSzYfZw1Qjdv2lCgA4CotlLLjpL2VqbqMrSMCxOY88MM9uqRO5AaGtFm8rI26YiuSxK0nIueJ+2KTD2eLrg2jpagYpw/qI3iYurx8ay1jbW2cPRPmw43Tw47JLmxQBnV/adSGlVLTjd7H7mhQFdzE/MOKgd6AKfZb8wkkBStDN1qD/sSufJIvjftgl3N8cfsxKlxw1Xu3O/xgt2KzEiuLodTUyuSRwdA2I9JdEGFIIHAft0g3xijAhxEJb6Wm4uv69EZjeHVk5xgbr0IRDDbbHV7r+4MC4wK8MdqVaTuD8MJxxsGex1hAINGivV6y0C7J/GjE1ByXTowM10W/pCf1lzLDh1rPmZTsDuPD2jUj4IafeYQ4WTZdR3vmaINWz2djSPchFvD4iINqGf8AZhlrJmV44Etmkf4j3gVqRTo5yfMpNIR3DaBlhDi/keTSauPtXXqdYM4++o8JswHWFnZ8fxKyzaLycxDYo2hcbQ5YBdUbG7KiNPsSycjfD4hRAHBUu5HVp8kdATlwnwipOn13k2f9n4gHdcNhF9T63k3DcgPYi7P61cCG5EEoI5hHCEtZ7ysq3R/wELf6XcEwXQu9hXxVeYPyVjC2qcfBphYKkRgPdZQdMjA/R7wZOaBUDL75ehF6KpTtW0fVPGdPhT4iKF6zBnYs37m8bbzQWj1ndMPPtA4i+EoYIIsUa9j9wvLdIfNRMwPH+ZVonifbCO36JN4ArI9Wi3T3gYZqIKg0XBNbNpy0I2yJ05cxu2u/p7zI2MBWryxfHoQ9t59blw5nvSiCXcDcLpI3D9kdpOrU95dllQzAolhujADbh5leuNoR0GfDGV3D/JLLD5Cn2qMzxCrupq/ECYABKA4o0OkQAFUFFYImpJac1tmA46w3aEfGnggjcYdAUjqIy6FevBeGu57MKIdtkf8AVHNqrTYuQ7RbIUOaaPVDzK4pV9s60bWnsRQktcl62uVe80ncN+iK15RT3YOWDGAfBfzBNcuto+WAGzI6wDBMxtNgxAVAFUcchiMrlr7dogLw3jw27dUQXHoKk8MPxMQpW6ElOAWrk+xH4X1lq9ug6RCNwxK0iXiZQaxDno9cGJGsIkxvp42hhwhuDaLnWFZGKZQX+zGzWUGpderZexK55AOjW3z/ABA0iYJu79mApQ2YG5EhzmCbvDzpF7V9Z1bzFYqm8yb/AC+jrCENgWLytoO+FcFYpt1wa/EwDFhD0dL16Sq9in16UloPQMnr/CK7zpzHlNR6zRyfqtx4YxhGtpvH/OZUWPNlmKt/7Lu9ukdZVlOThmZe8hX1PqjCcB7kqcnup3sNJMA8Ls+ZYD7BRdqmzhVl7Bt3lijNVkecdJWDRshCS08uYfVZKcc3fglOYUP29WXjxDqbMTU4Y3rOGaGoaLeNam4iyHBPJp7zRdmvZlkCvYr7R0uWDyaj7VM3rKRuuA2mtC2yhylAsR6jDKVk0vcRdRvAhirChmkR7RvtDQvNcxMRx12hJRQFqdgj5FDNA7Dofcy0iraDiZHnSHa1W6C7YdkKBfKzLuvmSxipcwxa6rMT2Yl8j3IFQIxlUD0lsoHcdJcveXELdY12XswOgOimGMRd940kNRWWXkaptUGp16Q3ibZBMA7IxoEv5Ly6P3UtXtm5HI8C+zK1OFy0n5qJFxYvpzv4rrUcPLSteRxrxsQlI+F2t+oeUD/JqGAYgLifSDzUEKfcPvVSxdaIeR/Us9U5ZYBdyxxp6US6jXvoE0X2Rh6FO119QVBjTEO8QEIsTUZSJ3wyeeqHSQVUo8XuRZmOMP1FtvE713c+xCuc9ClfT9xcyZM6mo89JqKDpT3G5+pYPyp4CWzJYfDHdq10eJWjZwCutXtMKhQNCigmM1sPNxCq0Rx0lp0oU7FR1iqj6F1bg0ThNybaAs++/UerM6Jx8600XrAlsWXBSvELun1sUCsI0biwBz7Dll0LkMr52g1ctrtdjWZC/wBrI6ECluM9diUwqtdzNMJW8XueYlllYxGWeT17N/qVJLLeU5X0wZgJiagKnhgb0LigYA2I0AKM90v0Qs0rb9lF+JSrqWi3TdC7/bKBnFinDWvmZ4Yn/MAaX7ylzChpxEWmnU2uu8ClmyGp3jsOW2CCJkuAGzCbkNq2qsvuPWCmZv6LGFaSumHQIkBl6XKieiS3S/UzHEchB1F7QHLalpaH70mLNiBDIIboy+YodlOpP0VC0uDnpevduIIQ0BQfEbIX+OIWqn+dp/swzQhon6zKAolXaC0bQyrv3hQCoBY8USNIC9INtOlKG0o7RLadKFgIVjo8jUCKt+uQrSBQXCuAAl3lmKu8AShRwDrT4iZFYd1jCuUjCxTxMQGyesEpihsuKwycRSWsYZ6MIF+gDAu0sVUJv2GSedZothxAMRmpMXE0RFsSpWIFFEYqKminE13bbqx1oGd3vLL1pavmNomaXAK0lQmMWhHjMz/mrodhxADTiCiaJ//Z";
const SHOP_ROUTES = ["gift", "accessories", "shop", "glasses", "sun", "smart", "search", "saved", "bag", "checkout"];

function Product({ t, f }) {
  const { saved, toggle, tint, setTint, buy } = useContext(Picks);
  const [soon, setSoon] = useState(false);
  const fav = saved.includes(f.name);
  const key = tint[f.name] || f.colors[0];
  const label = (c) => COLORS[c][t === TEXT.es ? 2 : 1];
  return (
    <article className="product">
      <div className="shot">
        <a className="open" href={"#frame-" + f.name} aria-label={f.name} />
        {f.type === "smart" && <span className="badge">{t.smart}</span>}
        {f.imgs?.[key] ? <img src={f.imgs[key]} alt={`${f.name}, ${label(key)}`} /> : <Frame {...f} color={COLORS[key][0]} />}
        <button className="fav" aria-pressed={fav} aria-label={`${t.saved}: ${f.name}`} onClick={() => toggle("saved", f.name)}>
          <Heart size={20} fill={fav ? "currentColor" : "none"} />
        </button>
        <button className="try" onClick={() => setSoon(true)}><ScanFace size={18} /> {soon ? t.soonTry : t.tryOn}</button>
      </div>
      <div className="meta"><h2><a href={"#frame-" + f.name}>{f.name}</a></h2><b>{f.type === "glasses" ? t.from : t.ask}</b></div>
      <div className="swatches">
        {f.colors.map((c) => (
          <button key={c} style={{ background: COLORS[c][0] }} aria-label={label(c)} title={label(c)} aria-pressed={c === key} onClick={() => setTint(f.name, c)} />
        ))}
      </div>
      <button className="buy" onClick={() => buy(f.name)}>{t.addBag}</button>
    </article>
  );
}

// Product page, opened from a frame card (#frame-001)
function ProductPage({ t, f }) {
  const { saved, toggle, tint, setTint, buy } = useContext(Picks);
  const [soon, setSoon] = useState(false);
  const [copied, setCopied] = useState(false);
  const [past, setPast] = useState(false); // main buy button scrolled away
  const main = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setPast(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(main.current);
    return () => io.disconnect();
  }, []);
  const i = t === TEXT.es ? 1 : 0;
  const L = (en, es) => (i ? es : en);
  const fav = saved.includes(f.name);
  const key = tint[f.name] || f.colors[0];
  const label = (c) => COLORS[c][i + 1];
  const price = f.type === "glasses" ? t.from : t.ask;
  const picture = (c) => (f.imgs?.[c] ? <img src={f.imgs[c]} alt={`${f.name}, ${label(c)}`} /> : <Frame {...f} color={COLORS[c][0]} />);
  const similar = FRAMES.filter((x) => x.type === f.type && x.name !== f.name);
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: "VERDE+ " + f.name, url: window.location.href });
      else { await navigator.clipboard.writeText(window.location.href); setCopied(true); }
    } catch { /* closed or blocked */ }
  };
  const included = [
    f.type === "glasses" && [Eye, L("Single-vision or non-prescription lenses", "Lentes de visión sencilla o sin graduación")],
    [ShieldCheck, L("Anti-scratch coating", "Capa antirrayas")],
    [Gift, L("Free INPOSDOM shipping in the DR", "Envío gratis por INPOSDOM en RD")],
  ].filter(Boolean);
  const tryOn = <button className="pout" onClick={() => setSoon(true)}><ScanFace size={18} /> {soon ? t.soonTry : t.tryOn}</button>;
  const select = L("Select lenses and buy", "Elegir lentes y comprar");
  return (
    <div className="pdp">
      <div className="ptop">
        <div className="pmedia">
          <div className="pshot">{picture(key)}</div>
          <div className="pthumbs">
            {f.colors.map((c) => <button key={c} aria-label={label(c)} aria-pressed={c === key} onClick={() => setTint(f.name, c)}>{picture(c)}</button>)}
          </div>
          {tryOn}
        </div>
        <div className="pinfo">
          <p className="crumbs"><a href="#home">{t.home}</a> › <a href={"#" + f.type}>{t[f.type]}</a> › {f.name}</p>
          <div className="ptitle">
            <h1>{f.name}</h1>
            <button aria-label={L("Share", "Compartir")} onClick={share}><Share size={24} /></button>
            <button aria-label={t.saved} aria-pressed={fav} onClick={() => toggle("saved", f.name)}><Heart size={24} fill={fav ? "currentColor" : "none"} /></button>
          </div>
          {copied && <p className="muted" role="status">{L("Link copied", "Enlace copiado")}</p>}
          <p><b>{price}</b><br /><span className="poff">{OFF[i]}</span></p>
          <p className="pcolor"><b>{t.color}</b> {label(key)}</p>
          <div className="swatches">
            {f.colors.map((c) => <button key={c} style={{ background: COLORS[c][0] }} aria-label={label(c)} aria-pressed={c === key} onClick={() => setTint(f.name, c)} />)}
          </div>
          <button ref={main} className="pbuy" onClick={() => buy(f.name)}>{select}</button>
          <div className="pbox">
            <h2>{L("What’s included", "Qué incluye")}</h2>
            <ul>{included.map(([Icon, text]) => <li key={text}><Icon size={22} />{text}</li>)}</ul>
          </div>
        </div>
      </div>
      <details>
        <summary>{L("About the frame", "Sobre la montura")}</summary>
        <p>{t.shape}: {t[f.shape]}. {t.color}: {f.colors.map(label).join(", ")}.</p>
      </details>
      <details>
        <summary>{L("Prescription and lens types", "Recetas y tipos de lentes")}</summary>
        {["vision", "type", "material"].map((k) => (
          <ul key={k}>{LENSES[k].options.map((x) => <li key={x.id}><b>{x.name[i]}.</b> {x.desc[i]}</li>)}</ul>
        ))}
      </details>
      <details>
        <summary>{L("Need a prescription?", "¿Necesitas una receta?")}</summary>
        <p><a href="#services">{t.exams}</a> · <a href="#add">{t.add}</a></p>
      </details>
      <details>
        <summary>{t.accessories}</summary>
        <p>{ACCESSORIES.map((a) => a[i + 1]).join(", ")}. <a href="#accessories">{L("See all", "Ver todos")}</a></p>
      </details>
      {similar.length > 0 && (
        <>
          <h2 className="phead">{L("Similar to", "Parecidos a")} {f.name}</h2>
          <div className="prail">{similar.map((x) => <Product key={x.name} t={t} f={x} />)}</div>
        </>
      )}
      <h2 className="phead">{L("Customer reviews", "Opiniones de clientes")}</h2>
      <p className="muted">{L("No reviews yet.", "Todavía no hay opiniones.")}</p>
      {past && (
        <div className="pbar">
          <div><b>{f.name}</b><span>{price}</span></div>
          <button className="pbuy" onClick={() => buy(f.name)}>{select}</button>
        </div>
      )}
    </div>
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
  const gifts = lines.filter((l) => l.gift);
  const giftSum = gifts.reduce((n, l) => n + l.amount, 0);
  const rows = lines.filter((l) => !l.gift).map((l) => {
    const f = FRAMES.find((x) => x.name === l.name);
    return { l, f, q: quote(t, f, l.sel) };
  });
  const known = rows.reduce((n, r) => n + (r.q.known || 0) * r.l.qty, 0);
  const off = rxDiscount(rows);
  const more = rows.some((r) => r.q.unsure) ? " + " + t.tbc : "";
  const total = money(known + giftSum - off.total) + more;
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
        {gifts.map((l) => (
          <article className="card line giftline" key={l.id}>
            <img src={GIFT_CARD} alt="" />
            <div>
              <div className="trow"><h2>{["Digital gift card", "Tarjeta de regalo digital"][i]}</h2><b>{money(l.amount)}</b></div>
              <p className="muted">{["To", "Para"][i]}: {l.to} ({l.email})</p>
              <div className="lineacts">
                <button onClick={() => setLines(lines.filter((x) => x.id !== l.id))} aria-label={`${t.del} ${l.to}`}><Trash2 size={18} /></button>
                {WHATSAPP && <a className="primary" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(giftMessage(i === 1, l))}`} target="_blank" rel="noreferrer">{["Order on WhatsApp", "Pedir por WhatsApp"][i]}</a>}
              </div>
            </div>
          </article>
        ))}
      </section>
      <aside className="card summary">
        <p><span>{t.items}</span><span>{money(known + giftSum) + more}</span></p>
        {off.total > 0 && <p className="deal"><span>{OFF[i]}</span><span>−{money(off.total)}</span></p>}
        {rows.length > 0 && <p><span>{t.shipping}</span><span>{t.atCheckout}</span></p>}
        <p><b>{t.subtotal}</b><b>{total}</b></p>
        {rows.length > 0 && <a className="primary wide" href="#checkout">{t.next}</a>}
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
  const giftSum = lines.filter((l) => l.gift).reduce((n, l) => n + l.amount, 0);
  const quotes = lines.filter((l) => !l.gift).map((l) => ({ l, q: quote(t, FRAMES.find((x) => x.name === l.name), l.sel) }));
  const unsure = quotes.some((x) => x.q.unsure);
  const items = quotes.reduce((n, x) => n + (x.q.known || 0) * x.l.qty, 0);
  const off = rxDiscount(quotes).total;
  const ship = SHIPPING.find((s) => s.id === f.ship);
  const shipName = (s) => (Array.isArray(s.name) ? s.name[i] : s.name);
  const shipPrice = (s) => (s.price ? money(s.price) : ["Free", "Gratis"][i]);
  const more = unsure ? " + " + t.tbc : "";
  const total = money(items + giftSum - off + (ship?.price || 0)) + more;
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
  if (!quotes.length) return <a className="primary" href={lines.length ? "#bag" : "#shop"}>{lines.length ? t.back : t.shopNow}</a>;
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
        <p className="sum"><span>{t.items}</span><span>{money(items + giftSum) + more}</span></p>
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
  const [stuck, setStuck] = useState(false); // true once the big title has scrolled under the top bar
  const [grid, setGrid] = useState(false);
  const [type, setType] = useState(["sun", "smart", "accessories"].includes(view) ? view : "glasses");
  const title = useRef(null);
  useEffect(() => {
    const check = () => {
      const h = title.current, bar = h && h.closest("main")?.querySelector(".mtop");
      if (bar) setStuck(h.getBoundingClientRect().bottom <= bar.getBoundingClientRect().bottom);
    };
    check();
    window.addEventListener("scroll", check, true);
    return () => window.removeEventListener("scroll", check, true);
  }, [type]);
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
          <div className={stuck ? "mtop stuck" : "mtop"}>
            <a href="#home" aria-label={t.back}><ArrowLeft size={28} /></a>
            <b aria-hidden="true">{t[type]}</b>
            <a href="#search" aria-label={t.search}><Search size={28} /></a>
          </div>
          <div className="mhead">
            <h1 ref={title}>{t[type]}</h1>
            <p>{type === "glasses" ? t.heroS : type === "sun" ? t.sunS : type === "accessories" ? t.accS : t.smartS}</p>
            {WHATSAPP && <a className="mchat" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">{t === TEXT.es ? "Chatea con nosotros" : "Chat with us"} ›</a>}
          </div>
          <div className="mbar">
            <div className="mchips">
              <button hidden={type === "accessories"} aria-expanded={panel} onClick={() => { if (!panel) window.scrollTo({ top: 0, behavior: "smooth" }); setPanel(!panel); }}>
                <SlidersHorizontal size={17} /> {t === TEXT.es ? "Filtros" : "Filters"}
                {shapes.length + (color ? 1 : 0) > 0 && <b>{shapes.length + (color ? 1 : 0)}</b>}
              </button>
              {[["glasses", t.glasses], ["sun", t.sun], ["smart", t.smart], ["accessories", t.accessories]].map(([id, label]) => (
                <button key={id} aria-pressed={type === id} onClick={() => { setType(id); setPanel(false); }}>{label}</button>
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
      <div className={"catalog" + (picker && side && type !== "accessories" ? " with-side" : "")}>
        {picker && type !== "accessories" && (side || panel) && (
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
              <span>{type === "accessories" ? `${ACCESSORIES.length} ${t === TEXT.es ? "artículos" : "items"}` : `${shown.length} ${t.frames}`}</span>
              <select hidden={type === "accessories"} aria-label={t.sortBy} value={sort} onChange={(e) => setSort(e.target.value)}>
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
          {type !== "accessories" && <p className="muted">{shown.length ? t.sample : t.noFrames}</p>}
          {picker && type === "accessories" && <h1 className="acchead">{t.accessories}</h1>}
          <div className={"products" + (grid ? " two" : "")}>{shown.map((f) => <Product key={f.name} t={t} f={f} />)}</div>
          {picker && type === "accessories" && (
            <div className={"products" + (grid ? " two" : "")}>
              {ACCESSORIES.map(([id, en, es, Icon]) => (
                <div className="product" key={id}>
                  <div className="shot acc"><Icon size={96} strokeWidth={1.2} /></div>
                  <div className="meta"><h2>{t === TEXT.es ? es : en}</h2><b>{t.ask}</b></div>
                  {WHATSAPP && <a className="buy ask" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent((t === TEXT.es ? "Hola, me interesa: " + es : "Hi, I’m interested in: " + en))}`} target="_blank" rel="noreferrer">{t === TEXT.es ? "Preguntar por WhatsApp" : "Ask on WhatsApp"}</a>}
                </div>
              ))}
            </div>
          )}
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
  const links = [["glasses", t.glasses], ["sun", t.sun], ["smart", t.smart], ["accessories", t.accessories], ["services", t.exams], ["insurance", t.insurance]];
  return (
    <header className={"site" + (route === "home" && top && !open && !mega && !hover ? " clear" : "")} onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)} onPointerLeave={() => setHover(false)} onKeyDown={(e) => e.key === "Escape" && setMega(null)}>
      {mega && <div className="scrim" onClick={() => setMega(null)} aria-hidden="true" />}
      {mega && <MegaMenu t={t} type={mega} onPick={(pick) => { setMega(null); onPick(pick); }} />}
      <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X size={28} /> : <Menu size={28} />}</button>
      {(
        <div className={open ? "menu open" : "menu"} onClick={() => setOpen(false)}>
          {/* Phone menu: only what the dock doesn't already lead to */}
          <div className="mtitle"><span>{lang === "en" ? "Shop all categories" : "Todas las categorías"}</span><button aria-label={t.close}><X size={28} /></button></div>
          {links.slice(0, 4).map(([id, label]) => <a className="mcat" key={id} href={"#" + id}>{label}</a>)}
          <hr />
          <a className="mlink" href="#gift"><Gift size={24} />{lang === "en" ? "Digital gift cards" : "Tarjetas de regalo digitales"}</a>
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

// Preset gift amounts. Descriptions follow the prices in BASE and LENSES: update both together.
const GIFTS = [
  [2000, "A head start on a new pair.", "Un buen comienzo para un par nuevo."],
  [5000, "Single-vision or non-prescription eyeglasses with anti-scratch lenses.", "Lentes de visión sencilla o sin graduación, con capa antirrayas."],
  [6000, "Those same eyeglasses plus a year of VERDE+ Care.", "Esos mismos lentes más un año de VERDE+ Care."],
  [10000, "Enough for two pairs of single-vision eyeglasses.", "Alcanza para dos pares de lentes de visión sencilla."],
];

// Digital gift card: pick an amount, then say who it is for. It is added to the cart and
// ordered on WhatsApp from there: the app doesn't charge or issue codes.
function GiftCard({ t, onAdd }) {
  const es = t === TEXT.es;
  const L = (en, sp) => (es ? sp : en);
  const [g, setG] = useState({ amount: "", to: "", email: "", from: "", fromEmail: "", note: "" });
  const [step, setStep] = useState(""); // "" = choosing, then "preset" or "custom"
  const [error, setError] = useState("");
  const top = useRef(null);
  const go = (next, amount) => {
    setStep(next); setError(""); setG({ ...g, amount });
    requestAnimationFrame(() => top.current?.scrollIntoView({ block: "start" }));
  };
  const nextField = (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    const all = [...top.current.querySelectorAll("input, textarea")];
    all[all.indexOf(e.target) + 1]?.focus();
  };
  const field = (k, label, props) => (
    <label className="float">
      <input value={g[k]} placeholder=" " enterKeyHint="next" onKeyDown={nextField} onChange={(e) => setG({ ...g, [k]: e.target.value })} {...props} />
      <span>{label}</span>
    </label>
  );
  const add = () => {
    const mail = /^\S+@\S+\.\S+$/;
    if (!(Number(g.amount) > 0)) return setError(L("Enter an amount.", "Escribe un monto."));
    if (!g.to.trim() || !g.from.trim()) return setError(L("Enter both names.", "Escribe los dos nombres."));
    if (!mail.test(g.email) || !mail.test(g.fromEmail)) return setError(L("Check both email addresses.", "Revisa los dos correos."));
    onAdd({ ...g, id: "gift-" + Date.now(), gift: true, amount: Number(g.amount), qty: 1 });
  };
  return (
    <div className="gift" ref={top}>
      {step && <button className="gback" onClick={() => go("", "")} aria-label={t.back}><ArrowLeft size={28} /></button>}
      <img src={GIFT_CARD} alt={L("VERDE+ gift card", "Tarjeta de regalo VERDE+")} />
      {!step ? (
        <>
          <h1>{L("Select the amount", "Elige el monto")}</h1>
          <ul className="picks">
            {[...GIFTS, ["", "Give any amount you choose.", "Regala el monto que quieras."]].map(([n, en, sp]) => (
              <li key={n || "custom"}>
                <div>
                  <b>{n ? money(n) : L("Custom amount", "Otro monto")}</b>
                  <p>{L(en, sp)}</p>
                </div>
                <button onClick={() => go(n ? "preset" : "custom", String(n))} aria-label={L("Select ", "Elegir ") + (n ? money(n) : L("custom amount", "otro monto"))}>{L("Select", "Elegir")}</button>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <h1>{L("Who’s the lucky recipient?", "¿Quién recibe el regalo?")}</h1>
          {step === "preset" && <p>{money(Number(g.amount))}</p>}
          {step === "custom" && field("amount", L("Amount (RD$)", "Monto (RD$)"), { type: "number", min: 1, inputMode: "numeric", autoFocus: true })}
          {field("to", L("Recipient name", "Nombre de quien recibe"), { placeholder: L("First and Last Name", "Nombre y apellido"), autoFocus: step === "preset" })}
          {field("email", L("Recipient email", "Correo de quien recibe"), { type: "email" })}
          {field("from", L("Your name", "Tu nombre"), { autoComplete: "name" })}
          {field("fromEmail", L("Your email", "Tu correo"), { type: "email", autoComplete: "email" })}
          <label className="float note">
            <textarea rows="5" maxLength={100} value={g.note} placeholder=" " onChange={(e) => setG({ ...g, note: e.target.value })} />
            <span>{L("Add an optional note", "Agrega una nota (opcional)")}</span>
            <small>{100 - g.note.length}</small>
          </label>
          <button className="primary" onClick={add}>{t.addCart}</button>
          {error && <p className="err" role="alert">{error}</p>}
          {/* Draft terms: confirm them before publishing */}
          <p className="terms">{L(
            "Gift cards don’t expire. Lost or stolen cards can’t be replaced. They can’t be returned or exchanged for cash unless the law requires it. Discounts don’t apply to buying gift cards. If you return something paid with a gift card, the amount goes back to that card.",
            "Las tarjetas de regalo no vencen. No se reponen si se pierden o son robadas. No se devuelven ni se cambian por efectivo, salvo que la ley lo exija. Los descuentos no aplican a la compra de tarjetas. Si devuelves algo pagado con una tarjeta, el monto vuelve a esa tarjeta.")}</p>
        </>
      )}
    </div>
  );
}

const giftMessage = (es, l) => [es ? "Quiero una tarjeta de regalo digital VERDE+" : "I’d like a VERDE+ digital gift card",
  `${es ? "Monto" : "Amount"}: ${money(l.amount)}`, `${es ? "Para" : "To"}: ${l.to} (${l.email})`,
  `${es ? "De" : "From"}: ${l.from} (${l.fromEmail})`, l.note && `${es ? "Mensaje" : "Message"}: ${l.note}`].filter(Boolean).join("\n");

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

// Services launcher. Add a tool here; build its screen later.
const TOOLS = [
  ["colors", Palette, "Color plates", "Láminas de color"],
  ["terms", BookOpen, "Dictionary", "Diccionario"],
  ["providers", MapPin, "Local providers", "Proveedores locales"],
  ["dryeye", Droplet, "Dry eye check", "Test de ojo seco"],
  ["amsler", Grid3x3, "Amsler grid", "Rejilla de Amsler"],
];

function Services({ t }) {
  const [picked, setPicked] = useState("");
  return (
    <>
      <h1>{t.services}</h1>
      <ul className="apps">
        {TOOLS.map(([id, Icon, en, es]) => (
          <li key={id}>
            <button onClick={() => setPicked(id)}>
              <span><Icon size={30} /></span>{t === TEXT.es ? es : en}
            </button>
          </li>
        ))}
      </ul>
      <p className="muted" role="status">{picked && t.pending}</p>
    </>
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
  if (!["bag", "checkout", "gift"].includes(route)) back.current = route;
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
  const [lines, saveLines] = useState(() => load("vp-cart", []).filter((l) => l.gift || known(l.name)));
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
  const frame = FRAMES.find((f) => route === "frame-" + f.name);
  const tab = frame || SHOP_ROUTES.includes(route) ? "shop" : TABS.some(([id]) => id === route) ? route : route === "rx" || route === "add" ? "profile" : "home";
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
            ) : route === "gift" ? (
              <CartSheet label={t.close} onClose={() => go(back.current)}>
                <GiftCard t={t} onAdd={addLine} />
              </CartSheet>
            ) : route === "bag" ? (
              <CartSheet label={t.close} onClose={() => go(back.current)}>
                <Cart t={t} list={list} lines={lines} setLines={setLines} onEdit={editLine} />
              </CartSheet>
            ) : frame ? (
              <ProductPage key={route} t={t} f={frame} />
            ) : tab === "shop" ? (
              <Shop key={route} t={t} view={route} preset={preset} onPreset={() => setPreset(null)} lensPref={lensPref} onClearLens={() => setLensPref(null)} />
            ) : tab === "profile" ? (
              <Account key={route} t={t} first={route === "rx" ? "rx" : "home"} list={list} onDelete={(id) => update(list.filter((r) => r.id !== id))} onLang={toggleLang} onErase={() => { update([]); setLines([]); store("vp-address", {}); }} />
            ) : tab === "services" ? (
              <Services t={t} />
            ) : (
              <>
                <h1>{t[tab]}</h1>
                <p className="muted">{t.soon}</p>
              </>
            )}
          </main>
          {!isForm && route !== "checkout" && (tab === "home" || tab === "shop" || tab === "profile") && <div className={"foot" + (route === "bag" || route === "gift" ? " wide-only" : "")}><Footer t={t} lang={lang} onLang={toggleLang} chat={chat} onChat={() => setChat(!chat)} /></div>}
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
  .vp .site .tools>button{display:block;background:none;border:0;padding:10px 4px 10px 14px;color:inherit;-webkit-text-fill-color:currentColor;font-weight:600}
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
.mtop,.mhead,.mbar,.badge{display:none}
@media (max-width:899px){
  .vp:has(.mhead) .site{display:none}
  .vp main:has(.mhead){padding-top:0}
  .vp .mhead{display:block;text-align:center}
  .mtop{display:flex;justify-content:space-between;align-items:center;position:sticky;top:0;z-index:3;background:#fff;box-sizing:border-box;height:calc(52px + env(safe-area-inset-top));margin:0 -20px;padding:env(safe-area-inset-top) 20px 0}
  .mtop b{font-size:1rem;opacity:0;transform:translateY(8px);transition:opacity .2s,transform .2s}.mtop.stuck b{opacity:1;transform:none}.vp .mtop a,.vp .mchat{color:#111}
  .vp .mhead h1{font-size:1.5rem;margin-bottom:10px}.vp .mhead p{line-height:1.6;margin:0 0 10px}
  .vp .mchat{font-weight:600;text-decoration:none}
  .mbar{display:flex;align-items:center;gap:10px;position:sticky;top:calc(52px + env(safe-area-inset-top));z-index:3;background:#fff;margin:0 -20px;padding:14px 20px;border-bottom:1px solid #ddd}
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
.vp .shot.acc{justify-content:center;background:#f9f8f5}.vp .buy.ask{text-align:center;text-decoration:none;margin-top:14px}
.vp [hidden]{display:none!important}
@media (max-width:899px){.acchead{display:none}.products.two .ask{display:none}}
.gift{max-width:420px;margin:0 auto;text-align:center}.gift img{display:block;width:78%;height:auto;border-radius:18px;box-shadow:0 6px 18px #0003;margin:8px auto 36px}
.vp .gift h1{font-size:1.4rem;margin-bottom:6px}.vp .gift label{text-align:left;font-size:.85rem;margin-top:14px}
.picks{list-style:none;margin:28px 0 0;padding:0;text-align:left}.picks li{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding:14px 0}
.picks b{color:var(--green-deep);font-size:1.1rem}.picks p{margin:6px 0 0;font-size:.85rem;color:#444}
.vp .picks button{flex:none;min-width:92px;padding:11px 16px;border:1.5px solid #777;border-radius:99px;background:none;font-weight:600}
.gift{position:relative}.vp .gift .gback{position:absolute;left:0;top:0;background:none;border:0;padding:4px;color:var(--green-deep);-webkit-text-fill-color:currentColor}
.gift:has(.gback)>img{margin-top:44px;width:70%}
.vp .gift label.float{position:relative;display:block;margin-top:14px;padding:0}
.vp .gift .float input,.vp .gift .float textarea{box-sizing:border-box;width:100%;margin:0;padding:26px 18px 10px;border:1.5px solid #ddd;border-radius:14px;background:#fff;font:inherit;font-size:1rem}
.vp .gift .float input:focus,.vp .gift .float textarea:focus{border-color:#333;outline:2px solid #3333;outline-offset:1px}
.vp .gift .float span{position:absolute;left:19px;top:20px;font-size:1rem;color:#444;pointer-events:none}
.vp .gift .float :focus+span,.vp .gift .float :not(:placeholder-shown)+span{top:8px;font-size:.75rem}
.vp .gift .float input:not(:focus)::placeholder{color:transparent}
.apps{list-style:none;display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:24px 12px;margin:24px 0;padding:0}
.vp .apps button{display:flex;flex-direction:column;align-items:center;gap:8px;width:100%;padding:0;border:0;background:none;font-size:.8rem;line-height:1.3;text-align:center}
.apps button span{display:grid;place-items:center;width:68px;height:68px;border-radius:18px;background:#e6fcf7;color:var(--green-deep);-webkit-text-fill-color:currentColor}
.shot .open{position:absolute;inset:0;border-radius:16px}.vp .meta h2 a{color:inherit;text-decoration:none}
.shot svg{pointer-events:none}
.vp .pdp .crumbs a{color:inherit}
.ptop{display:grid;gap:24px;margin-bottom:32px}.pmedia{display:flex;flex-direction:column;align-items:center;gap:12px}
.pshot{box-sizing:border-box;width:100%;aspect-ratio:4/3;display:flex;align-items:center;padding:0 10%;background:#f9f8f5;border-radius:16px}.pshot img{width:100%;height:100%;object-fit:contain}
.pthumbs{display:flex;gap:10px}.vp .pthumbs button{width:72px;height:72px;padding:8px;background:#fff;border:1.5px solid #ddd;border-radius:12px}.vp .pthumbs button[aria-pressed="true"]{border-color:#222}.pthumbs img{width:100%}
.ptitle{display:flex;align-items:center;gap:8px}.ptitle h1{flex:1;margin:0}.vp .ptitle button{background:none;border:0;padding:8px;color:var(--green-deep);-webkit-text-fill-color:currentColor}
.poff{color:var(--green-deep);font-weight:600}
.vp .pbuy{width:100%;margin-top:20px;padding:16px 24px;border:0;border-radius:99px;background:var(--green-dark);color:#fff;-webkit-text-fill-color:#fff;font-weight:600}
.vp .pout{display:flex;align-items:center;gap:8px;padding:11px 22px;border:1.5px solid var(--green-deep);border-radius:99px;background:#fff;font-weight:600}
.pbox{margin-top:24px;padding:20px;background:#f7f7f5;border-radius:14px}.pbox h2{margin:0;font-size:1.1rem}.pbox ul{list-style:none;margin:0;padding:0}.pbox li{display:flex;gap:12px;align-items:center;margin-top:14px}
.pdp details{border-bottom:1px solid #ddd;padding:20px 0}.pdp summary{font-size:1.25rem;font-weight:600;cursor:pointer}.pdp details li{margin:8px 0}
.phead{margin:36px 0 16px}.prail{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(240px,31%);gap:16px;overflow-x:auto}
.pbar{position:fixed;z-index:5;left:12px;right:12px;bottom:calc(92px + env(safe-area-inset-bottom));display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;background:#fff;border-radius:18px;box-shadow:0 4px 20px #0002}.pbar span{display:block;font-size:.8rem}.vp .pbar .pbuy{width:auto;margin:0;padding:12px 18px}
@media (min-width:900px){
  .ptop{grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:40px}
  .pbar{top:130px;bottom:auto;left:24px;right:24px}
}
.gift .float small{position:absolute;right:16px;bottom:14px}
.vp .gift .primary{display:block;width:100%;margin-top:28px;padding:16px;border:0;border-radius:99px;background:var(--green-dark);color:#fff;-webkit-text-fill-color:#fff;font-weight:600}
.gift .terms{margin:22px 8px;text-align:left;font-size:.75rem;line-height:1.6;color:#444}
.giftline img{width:96px;align-self:flex-start;border-radius:8px}.vp .giftline{display:flex;gap:14px}.giftline>div{flex:1;min-width:0;overflow-wrap:anywhere}
/* iPhone browsers color unstyled buttons blue */
:where(.vp) button,:where(.vp) select{color:inherit;-webkit-text-fill-color:currentColor}
`;