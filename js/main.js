/* KennelWary · comportamiento del sitio (sin dependencias).
   La configuración editable está en js/config.js. */
(function () {
  "use strict";

  /* ---------- Configuración (con valores seguros si falta algo) ---------- */
  var NUMERO = (typeof WHATSAPP_NUMERO !== "undefined" ? String(WHATSAPP_NUMERO) : "").replace(/\D/g, "");
  var PIXEL = (typeof PIXEL_ID !== "undefined" ? String(PIXEL_ID) : "").replace(/\D/g, "");
  var IG = typeof INSTAGRAM_URL !== "undefined" ? String(INSTAGRAM_URL).trim() : "";
  var FB = typeof FACEBOOK_URL !== "undefined" ? String(FACEBOOK_URL).trim() : "";
  var MSG_GENERAL = typeof WHATSAPP_MENSAJE_GENERAL !== "undefined" ? WHATSAPP_MENSAJE_GENERAL : "Hola, les escribo desde la web de KennelWary.";

  if (/X/i.test(typeof WHATSAPP_NUMERO !== "undefined" ? WHATSAPP_NUMERO : "X")) {
    console.warn("[KennelWary] Falta cargar el número real de WhatsApp en js/config.js");
  }

  function waUrl(texto) {
    return "https://wa.me/" + NUMERO + "?text=" + encodeURIComponent(texto);
  }

  /* ---------- Píxel de Meta: solo se carga si hay PIXEL_ID ---------- */
  function track(evento, datos) {
    if (typeof window.fbq === "function") window.fbq("track", evento, datos || {});
  }
  if (PIXEL) {
    /* Código base oficial de Meta */
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", PIXEL);
    window.fbq("track", "PageView");
  }

  /* ---------- Links de WhatsApp y redes ---------- */
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = waUrl(a.getAttribute("data-wa-text") || MSG_GENERAL);
    a.target = "_blank";
    a.rel = "noopener";
    a.addEventListener("click", function () {
      track("Contact", { content_name: a.getAttribute("data-wa") || "whatsapp" });
    });
  });
  document.querySelectorAll("[data-red]").forEach(function (a) {
    var url = a.getAttribute("data-red") === "instagram" ? IG : FB;
    var item = a.closest("li") || a;
    if (url) { a.href = url; a.hidden = false; item.hidden = false; } else { item.hidden = true; }
  });
  document.querySelectorAll("[data-anio]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Menú del celular ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("menu");
  if (toggle && nav) {
    var cerrar = function () { toggle.setAttribute("aria-expanded", "false"); nav.classList.remove("abierto"); };
    toggle.addEventListener("click", function () {
      var abierto = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!abierto));
      nav.classList.toggle("abierto", !abierto);
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) cerrar(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") cerrar(); });
  }

  /* ---------- Botón flotante: se oculta mientras se ve el formulario ---------- */
  var flotante = document.querySelector(".wa-flotante");
  var seccionForm = document.getElementById("solicitud");
  if (flotante && seccionForm && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entradas) {
      flotante.classList.toggle("oculto", entradas[0].isIntersecting);
    }, { threshold: 0.15 }).observe(seccionForm);
  }

  /* ---------- Formulario de lista de espera ---------- */
  var form = document.getElementById("form-espera");
  if (!form) return;

  var aviso = document.getElementById("aviso-boyero");
  function valor(nombre) {
    var el = form.elements[nombre];
    return el ? String(el.value || "").trim() : "";
  }
  function actualizarAviso() {
    if (!aviso) return;
    aviso.hidden = !(valor("raza") === "Boyero de Berna" && valor("vivienda") === "Departamento");
  }
  form.addEventListener("change", actualizarAviso);

  var requeridos = [
    { name: "nombre", msg: "Contanos tu nombre." },
    { name: "zona", msg: "Elegí tu zona." },
    { name: "raza", msg: "Elegí una opción." },
    { name: "vivienda", msg: "Elegí una opción." },
    { name: "experiencia", msg: "Elegí una opción." },
    { name: "cuando", msg: "Elegí una opción." }
  ];

  function marcarError(nombre, msg) {
    var err = document.getElementById("error-" + nombre);
    var campo = form.querySelector('[data-campo="' + nombre + '"]');
    if (err) err.textContent = msg || "";
    if (campo) campo.classList.toggle("con-error", !!msg);
    form.querySelectorAll('[name="' + nombre + '"]').forEach(function (el) {
      if (msg) el.setAttribute("aria-invalid", "true"); else el.removeAttribute("aria-invalid");
    });
  }

  form.addEventListener("input", function (e) { if (e.target.name) marcarError(e.target.name, ""); });
  form.addEventListener("change", function (e) { if (e.target.name) marcarError(e.target.name, ""); });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var primero = null;
    requeridos.forEach(function (r) {
      if (!valor(r.name)) {
        marcarError(r.name, r.msg);
        if (!primero) primero = form.querySelector('[name="' + r.name + '"]');
      } else {
        marcarError(r.name, "");
      }
    });
    if (primero) { primero.focus(); return; }

    var lineas = [
      "Hola, Matías y Caro. Quiero sumarme a la lista de espera de KennelWary.",
      "",
      "Nombre: " + valor("nombre"),
      "Zona: " + valor("zona"),
      "Raza que me interesa: " + valor("raza"),
      "Vivienda: " + valor("vivienda"),
      "¿Tuve perros antes?: " + valor("experiencia"),
      "Lo busco: " + valor("cuando")
    ];
    var mensaje = valor("mensaje");
    if (mensaje) lineas.push("", "Mensaje: " + mensaje);

    track("Lead", { content_name: "lista de espera", content_category: valor("raza") });

    var url = waUrl(lineas.join("\n"));
    /* Se abre en una pestaña nueva para que la web siga abierta.
       Si el navegador bloquea la pestaña, se abre en la misma. */
    var ventana = window.open(url, "_blank");
    if (ventana) { try { ventana.opener = null; } catch (err) { /* nada */ } }
    else { window.location.href = url; }

    var ok = document.getElementById("form-ok");
    if (ok) {
      ok.hidden = false;
      var link = ok.querySelector("a");
      if (link) link.href = url;
    }
  });
})();
