/* ==========================================================
   COIE Odontologia — JavaScript do site
   ========================================================== */

/* ---------- Dados de contato da clínica (edite aqui) ---------- */
var CLINICA = {
  whatsappNumero: "5518997000000", // atualizar com o número oficial
  telefone: "(18) 99700-0000",
  instagram: "https://instagram.com/coieodontologia",
  endereco: "Rua Cussy de Almeida Júnior, 236 — Jardim Sumaré, Araçatuba – SP",
  mensagem: "Olá! Gostaria de agendar uma avaliação na COIE Odontologia.",
};

var WHATSAPP_LINK =
  "https://wa.me/" + CLINICA.whatsappNumero + "?text=" + encodeURIComponent(CLINICA.mensagem);

/* ---------- Ícones (SVG inline) ---------- */
var ICONS = {
  syringe: '<path d="m18 2 4 4M17 7l3-3M9 11l4 4M15 5l4 4-8 8H7v-4l8-8Z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',
  gem: '<path d="M6 3h12l4 6-10 12L2 9l4-6Z"/><path d="M2 9h20M12 21 8 9l4-6 4 6-4 12Z"/>',
  sparkles: '<path d="M12 3v6M9 6h6M6 12l1.5 3.5L11 17l-3.5 1.5L6 22l-1.5-3.5L1 17l3.5-1.5L6 12Z"/><path d="M18 11v4M16 13h4"/>',
  scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M3 12h18"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
  stethoscope: '<path d="M4 3v6a5 5 0 0 0 10 0V3"/><path d="M4 3H2M14 3h2M9 14v2a5 5 0 0 0 10 0v-2"/><circle cx="19" cy="11" r="2"/>',
  quote: '<path d="M9 6H5a2 2 0 0 0-2 2v4h6V6ZM3 12c0 3 1.5 5 4 6M21 6h-4a2 2 0 0 0-2 2v4h6V6Zm0 6c0 3-1.5 5-4 6"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="1.5"/><path d="m21 15-5-5L5 21"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
  instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="m8.2 13.1-1.4 7.4L12 18l5.2 2.5-1.4-7.4"/>',
  star: '<path d="m12 2 3 6.6 7 .9-5.1 4.8 1.3 7L12 18l-6.2 3.3 1.3-7L2 9.5l7-.9L12 2Z"/>',
};

function svgIcon(name, filled) {
  return (
    '<svg class="icon' + (filled ? " icon--filled" : "") + '" viewBox="0 0 24 24" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    ICONS[name] +
    "</svg>"
  );
}

/* ---------- Conteúdo ---------- */
var ESPECIALIDADES = [
  { icon: "syringe", title: "Implantes dentários", desc: "Reabilitação com planejamento individual para cada caso." },
  { icon: "layers", title: "Próteses dentárias", desc: "Fixas ou removíveis, com foco em função e naturalidade." },
  { icon: "gem", title: "Lentes de porcelana", desc: "Cerâmicas de alta resistência e brilho natural." },
  { icon: "sparkles", title: "Lentes de contato dental", desc: "Finas laminadas para refinamento estético do sorriso." },
  { icon: "scan", title: "Alinhadores invisíveis", desc: "Correção discreta com planejamento digital." },
  { icon: "activity", title: "Aparelho tradicional", desc: "Ortodontia clássica com acompanhamento contínuo." },
  { icon: "sun", title: "Clareamento dentário", desc: "Protocolos supervisionados em consultório e domiciliar." },
  { icon: "shield", title: "Tratamento de canal", desc: "Endodontia com foco em conforto e preservação do dente." },
  { icon: "smile", title: "Estética odontológica", desc: "Harmonia entre dentes, gengiva e expressão facial." },
  { icon: "stethoscope", title: "Dentística", desc: "Restaurações estéticas e devolução da forma natural." },
];

var DEPOIMENTOS = [
  { text: "Boa tarde, tudo bem? Sinceramente, foi tudo muito bom! Fiz extração de siso, restauração, coloquei a contenção… e todo o tratamento foi impecável. Desde o atendimento de vocês até o cuidado dos profissionais. O clima da clínica é muito bom e agradável. Só tenho a agradecer a você e toda a equipe, de verdade!", name: "Fernando do Vale" },
  { text: "Eu fiz dois tratamentos e gostei muito. Não tenho nada a reclamar e de ninguém, já na recepção fui muito bem atendida, todas são maravilhosas, os doutores são ótimos também. Obrigada!", name: "Paciente COIE" },
  { text: "A preocupação após os procedimentos é essencial e vocês têm essa preocupação. O atendimento é excelente, vocês são muito simpáticos.", name: "Paciente COIE" },
  { text: "Mais uma vez meu dente ficou perfeito! Agradeço muito a atenção e o trabalho perfeito de sua equipe. Já não é a primeira vez que fico satisfeita, por isso sempre volto.", name: "Paciente do Dr. Renato" },
  { text: "Estou muito satisfeito sim, vocês são todas incríveis. Estou muito feliz de estar fazendo o tratamento com vocês.", name: "Paciente COIE" },
  { text: "Depois que fiz a extração até meu ânimo de comer ficou bem melhor. Excelentes profissionais, qualidade fora de base.", name: "Paciente COIE" },
];

/* ---------- Renderização ---------- */
function render() {
  // Links de WhatsApp
  var waLinks = document.querySelectorAll(".js-whatsapp");
  for (var i = 0; i < waLinks.length; i++) waLinks[i].href = WHATSAPP_LINK;

  // Dados de contato
  var addr = document.getElementById("addressText");
  if (addr) addr.textContent = CLINICA.endereco;
  var phone = document.getElementById("phoneText");
  if (phone) phone.textContent = CLINICA.telefone;
  var ig = document.getElementById("instagramLink");
  if (ig) ig.href = CLINICA.instagram;

  // Estrelas do hero
  var stars = document.getElementById("heroStars");
  if (stars) stars.insertAdjacentHTML("afterbegin", new Array(6).join(svgIcon("star", true)));

  // Ícones em elementos com data-icon
  var iconed = document.querySelectorAll("[data-icon]");
  for (var j = 0; j < iconed.length; j++) {
    iconed[j].insertAdjacentHTML("afterbegin", svgIcon(iconed[j].getAttribute("data-icon")));
  }

  // Especialidades
  var grid = document.getElementById("especialidadesGrid");
  if (grid) {
    grid.innerHTML = ESPECIALIDADES.map(function (e) {
      return (
        '<article class="card reveal">' + svgIcon(e.icon) +
        "<h3>" + e.title + "</h3><p>" + e.desc + "</p>" +
        '<a class="card__link js-whatsapp" href="' + WHATSAPP_LINK +
        '" target="_blank" rel="noopener noreferrer">Saiba mais</a></article>'
      );
    }).join("");
  }

  // Galeria (placeholders para fotos autorizadas)
  var galeria = document.getElementById("galeriaGrid");
  if (galeria) {
    var itens = "";
    for (var n = 1; n <= 6; n++) {
      itens +=
        '<div class="gallery-item reveal">' + svgIcon("image") +
        "<p>Caso " + n + " — aguardando foto autorizada</p></div>";
    }
    galeria.innerHTML = itens;
  }

  // Depoimentos
  var dep = document.getElementById("depoimentosGrid");
  if (dep) {
    dep.innerHTML = DEPOIMENTOS.map(function (d) {
      return (
        '<figure class="card testimonial reveal">' + svgIcon("quote") +
        "<blockquote>“" + d.text + "”</blockquote>" +
        "<figcaption>" + d.name + "</figcaption></figure>"
      );
    }).join("");
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
}

/* ---------- Menu mobile ---------- */
function setupMenu() {
  var toggle = document.getElementById("menuToggle");
  var menu = document.getElementById("mobileNav");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", function () {
    var open = menu.classList.toggle("is-open");
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  });

  var links = menu.querySelectorAll("a");
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function () {
      menu.classList.remove("is-open");
      toggle.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  }
}

/* ---------- Cabeçalho ao rolar + link ativo ---------- */
function setupScroll() {
  var header = document.getElementById("header");
  var navLinks = document.querySelectorAll(".nav a");
  var sections = [];
  for (var i = 0; i < navLinks.length; i++) {
    var el = document.querySelector(navLinks[i].getAttribute("href"));
    if (el) sections.push({ el: el, link: navLinks[i] });
  }

  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 40);
    var pos = window.scrollY + 140;
    var current = null;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].el.offsetTop <= pos) current = sections[i];
    }
    for (var j = 0; j < sections.length; j++) {
      sections[j].link.classList.toggle("is-active", current === sections[j]);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------- Animação de entrada ---------- */
function setupReveal() {
  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    for (var i = 0; i < items.length; i++) items[i].classList.add("is-visible");
    return;
  }
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  for (var k = 0; k < items.length; k++) observer.observe(items[k]);
}

document.addEventListener("DOMContentLoaded", function () {
  render();
  setupMenu();
  setupScroll();
  setupReveal();
});
