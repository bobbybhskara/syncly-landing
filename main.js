/* =========================================================
   Syncly landing page
   ========================================================= */
const CONFIG = {
  PROTOTYPE_URL: "https://www.figma.com/proto/sV2Jm2nDC1ioTaYGhYzHKh/TK2-PPD?node-id=278-5096&page-id=278%3A4120&starting-point-node-id=278%3A5096", // every "Try prototype" link, opens in a new tab
  WAITLIST_ENDPOINT: "https://script.google.com/macros/s/AKfycbxr6UUL_SUMJ-Q6FwXqYPS-DFtsRUio4zXxNqrr-dL7wQkvtWHo3ib55OGDLszQ62c/exec", // Google Apps Script web app URL (…/exec)
};

/* ---------- Copy (EN / ID) ---------- */
const I18N = {
  en: {
    "a11y.skip": "Skip to content",
    "nav.features": "Features",
    "nav.how": "How it works",
    "nav.pricing": "Pricing",
    "nav.faq": "FAQ",
    "nav.proto": "Try prototype",
    "nav.join": "Join Waitlist",
    "nav.joinShort": "Join",
    "nav.openMenu": "Open menu",
    "nav.closeMenu": "Close menu",

    "hero.new": "New",
    "hero.eyebrowRest": " - make sure the baton gets there",
    "hero.title1": "Work Together,",
    "hero.title2": "Move Forward.",
    "hero.sub": "Syncly is the shared workspace for university students in Jabodetabek. Split the work, see who is waiting on whom, and track everyone’s progress, without chasing updates in the group chat.",
    "hero.cta1": "Join the Waitlist",
    "hero.cta2": "Try Prototype",
    "hero.visualAlt": "Syncly app preview: task list, group progress and a blocked task becoming ready to start",
    "stats.s1": "Students tested the prototype", "stats.s1s": "Tested",
    "stats.s2": "Core MVP features", "stats.s2s": "MVP features",
    "stats.s3": "To start, for students", "stats.s3s": "To start",

    "float.groupProgress": "Group progress",
    "float.tasksDone": "1 of 5 tasks done",
    "float.aiTitle": "AI drafted 5 tasks",
    "float.aiSub": "Review & edit before saving",
    "float.reviewTitle": "Andi sent work for review",
    "float.reviewSub": "Draft Riset Pengguna · 2h ago",
    "float.blockedTitle": "#4 · Define User Persona",
    "float.blockedSub": "Depends on #2 · Conduct User Research",

    "badge.blocked": "Blocked", "badge.ready": "Ready to start", "badge.high": "High",
    "badge.inProgress": "In Progress", "badge.draft": "Draft", "badge.ai": "AI suggested", "badge.todo": "To-do",

    "problem.pill": "The problem",
    "problem.title": "Group work breaks down in the handoffs.",
    "problem.sub": "We interviewed students at Fasilkom UI about their last group assignments. The same four problems kept coming up.",
    "problem.c1.t": "Progress is invisible",
    "problem.c1.d": "You only know where things stand by asking, again and again.",
    "problem.c1.q": "“Kita harus ngejar dia terus untuk nanyain progresnya sudah sampai mana.”",
    "problem.c1.a": "— Kalista, Fasilkom UI student",
    "problem.c2.t": "One delay blocks everyone",
    "problem.c2.d": "When a prerequisite task stalls, the people after it can’t start.",
    "problem.c2.q": "“Karena dia enggak ngerjain, otomatis anggota lain juga enggak bisa mulai.”",
    "problem.c2.a": "— Zhafira, Fasilkom UI student",
    "problem.c3.t": "Information is scattered",
    "problem.c3.d": "Tasks, files and decisions live across chats, docs and spreadsheets.",
    "problem.c3.q": "“Perlu satu source of information yang bisa diakses semua orang.”",
    "problem.c3.a": "— Salman, Fasilkom UI student",
    "problem.c4.t": "Results don’t line up",
    "problem.c4.d": "Each part is done separately, so the final work doesn’t fit together.",
    "problem.c4.q": "“Kadang ada beberapa jawaban yang enggak sejalan.”",
    "problem.c4.a": "— Chevinka, Fasilkom UI student",

    "features.pill": "Features",
    "features.title": "Everything your group needs, in one workspace.",
    "features.sub": "Syncly brings tasks, progress, dependencies and collaboration together, so every member knows what to do next.",
    "features.f1.t": "Clear tasks, visible progress",
    "features.f1.d": "Every task has an owner, a priority and a deadline. Status updates roll into one progress view, so nobody has to ask “udah sampai mana?”.",
    "features.f2.t": "See who is waiting on whom",
    "features.f2.d": "Link tasks that depend on each other. Syncly marks them Blocked or Ready to start automatically, so the next person knows exactly when to start.",
    "features.f3.tag": "Key differentiator",
    "features.f3.t": "Start from an AI draft, not from scratch",
    "features.f3.d": "Upload the assignment brief and get a suggested task plan with owners, priorities, deadlines and dependencies. Review and edit everything before you save.",
    "features.f4.t": "Team Space: Chat, Files & Links, Work Review",
    "features.f4.d": "Discuss tasks in the group chat, keep every file and link tied to its task, and send work to Work Review so the group can approve it or ask for a revision.",

    "demo.task2": "Conduct User Research",
    "demo.task3": "Analyze Competitors",
    "demo.task4": "Define User Persona",
    "demo.task5": "Develop Product Roadmap",
    "demo.memberProgress": "Member progress",
    "demo.m1": "1 of 2 done", "demo.m2": "0 of 1 done",
    "demo.waits1": "#1 is done", "demo.waits2": "Needs #2 first",
    "demo.genPlan": "Generated task plan",
    "demo.ai1": "Review Lo-fi Feedback", "demo.ai2": "Build Design System", "demo.ai3": "Design Hi-fi Screens",
    "demo.shared": "Shared a task", "demo.due": "Due 26 Oct",
    "demo.ago2h": "2h ago", "demo.ago2d": "2 days ago",

    "how.pill": "How it works",
    "how.title": "From brief to done in four steps.",
    "how.s1.t": "Create a workspace",
    "how.s1.d": "Start a workspace for your assignment and invite your group with one link.",
    "how.s2.t": "Generate & organize tasks",
    "how.s2.d": "Let AI draft the plan from your brief, or add tasks yourself. Set owners, priorities and deadlines.",
    "how.s3.t": "Track progress & dependencies",
    "how.s3.d": "Update status in one tap. See what’s done, what’s next and what’s blocked.",
    "how.s4.t": "Team Space & Work Review",
    "how.s4.d": "Chat with your group, share Files & Links and send work to Work Review before you submit.",

    "pricing.pill": "Pricing",
    "pricing.title": "Free to coordinate. Pay only for extra AI.",
    "pricing.sub": "Every core feature is free for students. AI Generate Tasks is the only add-on, with no monthly subscription.",
    "pricing.free.name": "Free", "pricing.free.unit": "forever",
    "pricing.free.desc": "Everything your group needs to coordinate.",
    "pricing.free.f1": "Workspace & task management",
    "pricing.free.f2": "Progress tracking",
    "pricing.free.f3": "Priority & dependencies",
    "pricing.free.f4": "Team Space: Chat, Files & Links, Work Review",
    "pricing.free.f5": "1 free AI Generate Tasks per account, for any workspace",
    "pricing.pass.name": "Student Pass", "pricing.pass.tag": "Best value", "pricing.pass.unit": "/ 30 generates",
    "pricing.pass.desc": "Best value for a busy semester.",
    "pricing.pass.f1": "30 uses of AI Generate Tasks, one-time payment",
    "pricing.pass.f2": "Credits don’t reset every month",
    "pricing.pass.f3": "Use credits across workspaces",
    "pricing.pass.f4": "Save 32.7% (Rp48.000) vs. pay-per-use",
    "pricing.ppu.name": "Pay-per-use", "pricing.ppu.unit": "/ generate",
    "pricing.ppu.desc": "Extra AI plans only when you need them.",
    "pricing.ppu.f1": "Pay per use of AI Generate Tasks",
    "pricing.ppu.f2": "No monthly subscription",
    "pricing.ppu.f3": "Flexible for every group",
    "pricing.note": "Prices come from our launch plan and will be validated with a willingness-to-pay survey before launch.",
    "cta.join": "Join the Waitlist",

    "faq.pill": "FAQ",
    "faq.title": "Questions, answered.",
    "faq.q1": "Is Syncly free?",
    "faq.a1": "Yes. Workspaces, tasks, progress, dependencies and collaboration are free. Only extra AI Generate Tasks uses are paid, and every account gets one free use.",
    "faq.q2": "Who is Syncly for?",
    "faq.a2": "University students working on group assignments, usually in teams of 3 to 6, plus campus communities and organizations. We’re starting with S1 students in Jabodetabek, with a pilot at UI Depok.",
    "faq.q3": "Do we have to stop using WhatsApp or Google Docs?",
    "faq.a3": "No. Keep creating your work in the tools you already use. Syncly keeps the coordination (tasks, progress, Files & Links and Work Review) in one place.",
    "faq.q4": "How does AI Generate Tasks work?",
    "faq.a4": "Upload your assignment brief. Syncly drafts tasks with suggested owners, priorities, deadlines and dependencies. Nothing is saved until your group reviews, edits and confirms it.",
    "faq.q5": "When can my group start using Syncly?",
    "faq.a5": "We tested the prototype with 12 students in two rounds this December. Public launch is planned for January 2027, at the start of the even semester. Join the waitlist and your group gets early access first.",

    "waitlist.pill": "Early access",
    "waitlist.title": "Be the first group to pass the baton with Syncly.",
    "waitlist.sub": "Join the waitlist and we’ll invite your group to early access. Free for students, no credit card needed.",
    "waitlist.name": "Name",
    "waitlist.email": "Email",
    "waitlist.proto": "Or try the prototype first",
    "waitlist.proto2": "Meanwhile, try the prototype",
    "waitlist.note": "We’ll only email you about early access.",
    "waitlist.sending": "Joining…",
    "waitlist.successTitle": "You're on the list!",
    "waitlist.successText": "We'll email you about early access.",
    "waitlist.error": "Something went wrong. Please try again in a moment.",
    "waitlist.errName": "Please enter your name.",
    "waitlist.errEmail": "Please enter a valid email address.",

    "footer.desc": "Work Together, Move Forward. The shared workspace for university group projects.",
    "footer.product": "Product",
    "footer.start": "Get started",
    "footer.join": "Join the waitlist",
    "footer.proto": "Try the prototype",
    "footer.builtBy": "Built by",
    "footer.copy": "© 2026 Syncly · Pengelolaan Produk Digital, Fasilkom UI",
  },

  id: {
    "a11y.skip": "Langsung ke konten",
    "nav.features": "Fitur",
    "nav.how": "Cara kerja",
    "nav.pricing": "Harga",
    "nav.faq": "FAQ",
    "nav.proto": "Coba prototipe",
    "nav.join": "Gabung Waitlist",
    "nav.joinShort": "Gabung",
    "nav.openMenu": "Buka menu",
    "nav.closeMenu": "Tutup menu",

    "hero.new": "Baru",
    "hero.eyebrowRest": " - pastiin tongkatnya sampai",
    "hero.title1": "Kerja Bareng,",
    "hero.title2": "Maju Bareng.",
    "hero.sub": "Syncly adalah workspace bareng buat mahasiswa di Jabodetabek. Bagi tugas, lihat siapa nunggu siapa, dan pantau progres semua anggota, tanpa harus nagih update di grup chat.",
    "hero.cta1": "Gabung Waitlist",
    "hero.cta2": "Coba Prototipe",
    "hero.visualAlt": "Pratinjau aplikasi Syncly: daftar tugas, progres kelompok, dan tugas yang tadinya terblokir jadi siap dimulai",
    "stats.s1": "Mahasiswa uji prototipe", "stats.s1s": "Uji prototipe",
    "stats.s2": "Fitur inti MVP", "stats.s2s": "Fitur MVP",
    "stats.s3": "Buat mulai, khusus mahasiswa", "stats.s3s": "Buat mulai",

    "float.groupProgress": "Progres kelompok",
    "float.tasksDone": "1 dari 5 tugas beres",
    "float.aiTitle": "AI bikin 5 draf tugas",
    "float.aiSub": "Cek & edit dulu sebelum disimpan",
    "float.reviewTitle": "Andi kirim kerjaan buat direview",
    "float.reviewSub": "Draft Riset Pengguna · 2 jam lalu",
    "float.blockedTitle": "#4 · Define User Persona",
    "float.blockedSub": "Bergantung pada #2 · Conduct User Research",

    "badge.blocked": "Terblokir", "badge.ready": "Siap dimulai", "badge.high": "Tinggi",
    "badge.inProgress": "Dikerjakan", "badge.draft": "Draf", "badge.ai": "Saran AI", "badge.todo": "To-do",

    "problem.pill": "Masalahnya",
    "problem.title": "Kerja kelompok sering macet di bagian oper-operan.",
    "problem.sub": "Kami ngobrol sama mahasiswa Fasilkom UI soal tugas kelompok terakhir mereka. Empat masalah yang sama muncul terus.",
    "problem.c1.t": "Progres nggak kelihatan",
    "problem.c1.d": "Mau tahu udah sampai mana, harus nanya. Lagi dan lagi.",
    "problem.c1.q": "“Kita harus ngejar dia terus untuk nanyain progresnya sudah sampai mana.”",
    "problem.c1.a": "— Kalista, mahasiswa Fasilkom UI",
    "problem.c2.t": "Satu telat, semua ikut nunggu",
    "problem.c2.d": "Kalau tugas prasyarat mandek, yang ngerjain setelahnya nggak bisa mulai.",
    "problem.c2.q": "“Karena dia enggak ngerjain, otomatis anggota lain juga enggak bisa mulai.”",
    "problem.c2.a": "— Zhafira, mahasiswa Fasilkom UI",
    "problem.c3.t": "Info tercecer di mana-mana",
    "problem.c3.d": "Tugas, file, dan keputusan nyebar di chat, dokumen, dan spreadsheet.",
    "problem.c3.q": "“Perlu satu source of information yang bisa diakses semua orang.”",
    "problem.c3.a": "— Salman, mahasiswa Fasilkom UI",
    "problem.c4.t": "Hasilnya nggak nyambung",
    "problem.c4.d": "Tiap bagian dikerjain sendiri-sendiri, jadi pas digabung nggak klop.",
    "problem.c4.q": "“Kadang ada beberapa jawaban yang enggak sejalan.”",
    "problem.c4.a": "— Chevinka, mahasiswa Fasilkom UI",

    "features.pill": "Fitur",
    "features.title": "Semua yang kelompokmu butuhin, dalam satu workspace.",
    "features.sub": "Syncly nyatuin tugas, progres, dependensi, dan kolaborasi, jadi tiap anggota tahu habis ini harus ngapain.",
    "features.f1.t": "Tugas jelas, progres kelihatan",
    "features.f1.d": "Tiap tugas punya penanggung jawab, prioritas, dan deadline. Update status langsung masuk ke satu tampilan progres, jadi nggak ada lagi yang nanya “udah sampai mana?”.",
    "features.f2.t": "Lihat siapa nunggu siapa",
    "features.f2.d": "Hubungkan tugas yang saling bergantung. Syncly otomatis nandain Terblokir atau Siap dimulai, jadi orang berikutnya tahu persis kapan bisa mulai.",
    "features.f3.tag": "Pembeda utama",
    "features.f3.t": "Mulai dari draf AI, bukan dari nol",
    "features.f3.d": "Upload brief tugasnya, terus dapat saran rencana kerja lengkap dengan penanggung jawab, prioritas, deadline, dan dependensi. Semuanya bisa kamu cek dan edit sebelum disimpan.",
    "features.f4.t": "Team Space: Chat, Files & Links, Work Review",
    "features.f4.d": "Diskusi tugas di grup chat, simpan tiap file dan link nempel ke tugasnya, dan kirim kerjaan ke Work Review biar kelompok bisa approve atau minta revisi.",

    "demo.task2": "Conduct User Research",
    "demo.task3": "Analyze Competitors",
    "demo.task4": "Define User Persona",
    "demo.task5": "Develop Product Roadmap",
    "demo.memberProgress": "Progres anggota",
    "demo.m1": "1 dari 2 beres", "demo.m2": "0 dari 1 beres",
    "demo.waits1": "#1 sudah beres", "demo.waits2": "Perlu #2 dulu",
    "demo.genPlan": "Rencana tugas dari AI",
    "demo.ai1": "Review Lo-fi Feedback", "demo.ai2": "Build Design System", "demo.ai3": "Design Hi-fi Screens",
    "demo.shared": "Membagikan tugas", "demo.due": "Deadline 26 Okt",
    "demo.ago2h": "2 jam lalu", "demo.ago2d": "2 hari lalu",

    "how.pill": "Cara kerja",
    "how.title": "Dari brief sampai beres, cuma empat langkah.",
    "how.s1.t": "Bikin workspace",
    "how.s1.d": "Buat workspace untuk tugasmu, lalu ajak anggota kelompok lewat satu link.",
    "how.s2.t": "Generate & atur tugas",
    "how.s2.d": "Biar AI yang bikin draf rencana dari brief, atau tambah tugas sendiri. Atur penanggung jawab, prioritas, dan deadline.",
    "how.s3.t": "Pantau progres & dependensi",
    "how.s3.d": "Update status sekali tap. Langsung kelihatan mana yang beres, mana selanjutnya, dan mana yang ketahan.",
    "how.s4.t": "Team Space & Work Review",
    "how.s4.d": "Chat bareng kelompok, bagi Files & Links, dan kirim kerjaan ke Work Review sebelum dikumpulin.",

    "pricing.pill": "Harga",
    "pricing.title": "Koordinasi gratis. Bayar cuma buat AI tambahan.",
    "pricing.sub": "Semua fitur inti gratis buat mahasiswa. AI Generate Tasks jadi satu-satunya add-on, tanpa langganan bulanan.",
    "pricing.free.name": "Gratis", "pricing.free.unit": "selamanya",
    "pricing.free.desc": "Semua yang kelompokmu butuhin buat koordinasi.",
    "pricing.free.f1": "Kelola workspace & tugas",
    "pricing.free.f2": "Pantau progres",
    "pricing.free.f3": "Prioritas & dependensi",
    "pricing.free.f4": "Team Space: Chat, Files & Links, Work Review",
    "pricing.free.f5": "1x AI Generate Tasks gratis per akun, di workspace mana pun",
    "pricing.pass.name": "Student Pass", "pricing.pass.tag": "Paling hemat", "pricing.pass.unit": "/ 30 generate",
    "pricing.pass.desc": "Paling hemat buat semester yang padat.",
    "pricing.pass.f1": "30x AI Generate Tasks, sekali bayar",
    "pricing.pass.f2": "Kredit nggak reset tiap bulan",
    "pricing.pass.f3": "Kredit bisa dipakai di semua workspace",
    "pricing.pass.f4": "Hemat 32,7% (Rp48.000) dibanding pay-per-use",
    "pricing.ppu.name": "Pay-per-use", "pricing.ppu.unit": "/ generate",
    "pricing.ppu.desc": "Tambah rencana AI cuma pas butuh.",
    "pricing.ppu.f1": "Bayar per penggunaan AI Generate Tasks",
    "pricing.ppu.f2": "Tanpa langganan bulanan",
    "pricing.ppu.f3": "Fleksibel buat kelompok mana pun",
    "pricing.note": "Harga diambil dari rencana peluncuran kami dan bakal divalidasi lewat survei willingness-to-pay sebelum launch.",
    "cta.join": "Gabung Waitlist",

    "faq.pill": "FAQ",
    "faq.title": "Pertanyaan, terjawab.",
    "faq.q1": "Syncly gratis nggak?",
    "faq.a1": "Gratis. Workspace, tugas, progres, dependensi, dan kolaborasi semuanya gratis. Yang berbayar cuma penggunaan AI Generate Tasks tambahan, dan tiap akun dapat 1x gratis.",
    "faq.q2": "Syncly buat siapa?",
    "faq.a2": "Buat mahasiswa yang lagi ngerjain tugas kelompok, biasanya 3 sampai 6 orang, juga komunitas dan organisasi kampus. Kami mulai dari mahasiswa S1 di Jabodetabek, dengan pilot di UI Depok.",
    "faq.q3": "Harus berhenti pakai WhatsApp atau Google Docs?",
    "faq.a3": "Nggak. Tetap kerjain tugasnya di tools yang biasa kamu pakai. Syncly ngumpulin koordinasinya (tugas, progres, Files & Links, dan Work Review) di satu tempat.",
    "faq.q4": "AI Generate Tasks itu kerjanya gimana?",
    "faq.a4": "Upload brief tugasmu. Syncly bikin draf tugas lengkap dengan saran penanggung jawab, prioritas, deadline, dan dependensi. Nggak ada yang tersimpan sebelum kelompokmu cek, edit, dan konfirmasi.",
    "faq.q5": "Kapan kelompokku bisa mulai pakai Syncly?",
    "faq.a5": "Prototipenya udah kami uji ke 12 mahasiswa dalam dua tahap di bulan Desember ini. Peluncuran publik direncanakan Januari 2027, di awal semester genap. Gabung waitlist, kelompokmu dapat akses duluan.",

    "waitlist.pill": "Akses awal",
    "waitlist.title": "Jadi kelompok pertama yang oper tongkat pakai Syncly.",
    "waitlist.sub": "Gabung waitlist dan kami bakal undang kelompokmu buat akses awal. Gratis buat mahasiswa, nggak perlu kartu kredit.",
    "waitlist.name": "Nama",
    "waitlist.email": "Email",
    "waitlist.proto": "Atau coba prototipenya dulu",
    "waitlist.proto2": "Sambil nunggu, coba prototipenya",
    "waitlist.note": "Kami cuma bakal email soal akses awal.",
    "waitlist.sending": "Lagi dikirim…",
    "waitlist.successTitle": "Kamu udah masuk daftar!",
    "waitlist.successText": "Nanti kami kabarin lewat email soal akses awal.",
    "waitlist.error": "Ada yang salah nih. Coba lagi sebentar lagi, ya.",
    "waitlist.errName": "Isi nama kamu dulu, ya.",
    "waitlist.errEmail": "Masukin alamat email yang valid, ya.",

    "footer.desc": "Kerja Bareng, Maju Bareng. Workspace bareng buat tugas kelompok kuliah.",
    "footer.product": "Produk",
    "footer.start": "Mulai",
    "footer.join": "Gabung waitlist",
    "footer.proto": "Coba prototipe",
    "footer.builtBy": "Dibuat oleh",
    "footer.copy": "© 2026 Syncly · Pengelolaan Produk Digital, Fasilkom UI",
  },
};

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasGsap = () => typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
let lang = "en";
const t = (key) => (I18N[lang] && I18N[lang][key]) ?? I18N.en[key] ?? "";

/* ---------- Prototype links ---------- */
function wirePrototypeLinks() {
  $$("[data-proto]").forEach((a) => {
    a.href = CONFIG.PROTOTYPE_URL;
    a.target = "_blank";
    a.rel = "noopener";
  });
}

/* ---------- i18n ---------- */
function applyLang(next) {
  lang = I18N[next] ? next : "en";
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach((el) => {
    const v = t(el.dataset.i18n);
    if (v) el.textContent = v;
  });
  $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  $$(".lang__btn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  // keep the burger label in sync with its state
  const burger = $(".nav__burger");
  if (burger) burger.setAttribute("aria-label", t(burger.getAttribute("aria-expanded") === "true" ? "nav.closeMenu" : "nav.openMenu"));
  // keep the hero flip badge text in sync with its state
  const fb = $("#flip-badge");
  if (fb) $(".badge__lbl", fb).textContent = t(fb.classList.contains("badge--ready") ? "badge.ready" : "badge.blocked");
  try { localStorage.setItem("syncly-lang", lang); } catch (e) { /* storage disabled */ }
}
function initLang() {
  let saved = null;
  try { saved = localStorage.getItem("syncly-lang"); } catch (e) { /* ignore */ }
  applyLang(saved === "id" ? "id" : "en");
  $$(".lang__btn").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));
}

/* ---------- Smooth scroll (Lenis) ---------- */
let lenis = null;
function navOffset() {
  return -(window.innerWidth < 768 ? 84 : 104);
}
function initSmoothScroll() {
  if (!reduceMotion && typeof window.Lenis !== "undefined") {
    lenis = new window.Lenis({ duration: 1.15, easing: (x) => 1 - Math.pow(1 - x, 3), smoothWheel: true });
    if (hasGsap()) {
      lenis.on("scroll", window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2 && id !== "#") return;
      const target = id === "#" || id === "#top" ? document.body : $(id);
      if (!target || a.hasAttribute("data-proto")) return;
      e.preventDefault();
      closeMenu();
      if (lenis) {
        lenis.scrollTo(id === "#top" ? 0 : target, { offset: navOffset() });
      } else {
        const y = id === "#top" ? 0 : target.getBoundingClientRect().top + window.scrollY + navOffset();
        window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
      }
      if (id !== "#top") history.replaceState(null, "", id);
      // move focus for keyboard / screen-reader users
      if (target !== document.body) {
        const focusTarget = target.querySelector("h2, h1") || target;
        focusTarget.setAttribute("tabindex", "-1");
        focusTarget.focus({ preventScroll: true });
      }
    });
  });
}

/* ---------- Navbar ---------- */
function initNav() {
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const burger = $(".nav__burger");
  burger.addEventListener("click", () => (burger.getAttribute("aria-expanded") === "true" ? closeMenu() : openMenu()));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") { closeMenu(); burger.focus(); }
  });
  document.addEventListener("click", (e) => {
    if (burger.getAttribute("aria-expanded") === "true" && !nav.contains(e.target)) closeMenu();
  });
  window.addEventListener("resize", () => { if (window.innerWidth > 1100) closeMenu(); });
}
function openMenu() {
  const burger = $(".nav__burger"), sheet = $("#menu-sheet");
  sheet.hidden = false;
  sheet.classList.add("is-open");
  burger.setAttribute("aria-expanded", "true");
  burger.setAttribute("aria-label", t("nav.closeMenu"));
  $("use", burger).setAttribute("href", "#i-close");
  const first = $("a, button", sheet);
  if (first) first.focus();
}
function closeMenu() {
  const burger = $(".nav__burger"), sheet = $("#menu-sheet");
  if (!burger || sheet.hidden) return;
  sheet.hidden = true;
  sheet.classList.remove("is-open");
  burger.setAttribute("aria-expanded", "false");
  burger.setAttribute("aria-label", t("nav.openMenu"));
  $("use", burger).setAttribute("href", "#i-menu");
}

/* ---------- FAQ accordion ---------- */
function initFaq() {
  $$(".faq__q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq__item");
      const panel = document.getElementById(btn.getAttribute("aria-controls"));
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      item.classList.toggle("is-open", !open);
      if (!hasGsap() || reduceMotion) { panel.hidden = open; return; }
      const gsap = window.gsap;
      gsap.killTweensOf(panel);
      if (open) {
        gsap.to(panel, { height: 0, opacity: 0, duration: 0.45, ease: "power3.out", onComplete: () => { panel.hidden = true; gsap.set(panel, { clearProps: "height,opacity" }); refresh(); } });
      } else {
        panel.hidden = false;
        gsap.fromTo(panel, { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: 0.5, ease: "power3.out", onComplete: () => { gsap.set(panel, { clearProps: "height" }); refresh(); } });
      }
    });
  });
}
function refresh() { if (hasGsap()) window.ScrollTrigger.refresh(); }

/* ---------- Hero: semi-dynamic mockups ---------- */
function initHeroLoops() {
  // Progress ring 0 → 20 %
  const ring = $("#ring-fill"), num = $("#ring-num");
  const C = 2 * Math.PI * 22;
  const target = 20;
  if (reduceMotion || !hasGsap()) {
    ring.style.strokeDashoffset = String(C * (1 - target / 100));
    num.textContent = String(target);
  } else {
    const o = { v: 0 };
    window.gsap.to(o, {
      v: target, duration: 1.8, delay: 0.6, ease: "power3.out",
      onUpdate: () => { ring.style.strokeDashoffset = String(C * (1 - o.v / 100)); num.textContent = String(Math.round(o.v)); },
    });
  }

  if (reduceMotion) return;

  // Front phone crossfade: Tasks → Progress → Chat every 4 s, paused while the tab is hidden
  const screens = $$("#phone-screens picture");
  let idx = 0, timer = null;
  const step = () => {
    screens[idx].classList.remove("is-active");
    idx = (idx + 1) % screens.length;
    screens[idx].classList.add("is-active");
  };
  const start = () => { if (!timer) timer = setInterval(step, 4000); };
  const stop = () => { clearInterval(timer); timer = null; };

  // Blocked ⇄ Ready badge
  const badge = $("#flip-badge");
  let ready = false, badgeTimer = null;
  const flip = () => {
    ready = !ready;
    badge.classList.toggle("badge--ready", ready);
    badge.classList.toggle("badge--blocked", !ready);
    $(".badge__lbl", badge).textContent = t(ready ? "badge.ready" : "badge.blocked");
  };
  const startBadge = () => { if (!badgeTimer) badgeTimer = setInterval(flip, 3200); };
  const stopBadge = () => { clearInterval(badgeTimer); badgeTimer = null; };

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { stop(); stopBadge(); } else { start(); startBadge(); }
  });
  start(); startBadge();

  // "AI drafted 5 tasks" typing reveal
  const typed = $("#ai-typed"), sub = $("#ai-sub"), title = typed.parentElement;
  const full = t("float.aiTitle");
  typed.textContent = "";
  sub.style.opacity = "0";
  title.classList.add("is-typing");
  let i = 0;
  setTimeout(function type() {
    const text = t("float.aiTitle");
    typed.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(type, 55);
    else { title.classList.remove("is-typing"); sub.style.opacity = "1"; typed.textContent = text; }
  }, 900);
  void full;
}

/* ---------- Scroll motion (GSAP + ScrollTrigger) ---------- */
function initMotion() {
  if (!hasGsap()) { document.documentElement.classList.add("no-gsap"); return; }
  const gsap = window.gsap, ST = window.ScrollTrigger;
  gsap.registerPlugin(ST);
  gsap.defaults({ ease: "power3.out" });

  if (reduceMotion) { gsap.set("[data-reveal]:not(.hero [data-reveal])", { opacity: 1, y: 0 }); return; }

  // Hero intro
  // (hero copy intro is a CSS animation, see style.css)
  gsap.from(".hero__visual .px", { opacity: 0, y: 40, duration: 1.1, stagger: 0.08, delay: 0.25 });

  // Section reveals: fade up once on enter
  $$("[data-reveal-group]").forEach((group) => {
    const items = $$("[data-reveal]", group);
    gsap.to(items, {
      opacity: 1, y: 0, duration: 0.8, stagger: 0.08,
      scrollTrigger: { trigger: group, start: "top 85%", once: true },
    });
  });
  $$("[data-reveal]").forEach((el) => {
    if (el.closest("[data-reveal-group]") || el.closest(".hero")) return;
    gsap.to(el, { opacity: 1, y: 0, duration: 0.8, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
  });

  // Hero parallax + tilt easing toward 0
  const hero = $(".hero");
  $$(".hero__visual .px").forEach((el) => {
    const speed = parseFloat(el.dataset.speed || "1");
    gsap.to(el, { y: -60 * speed, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 } });
  });
  $$(".hero .phone").forEach((ph) => {
    gsap.to(ph, { "--tilt": "0deg", ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 } });
  });

  // How-it-works connector fills with scroll
  const fill = $("#steps-fill");
  const steps = $$(".step");
  const mobile = window.matchMedia("(max-width: 767px)");
  const setupLine = () => {
    gsap.set(fill, { scaleX: mobile.matches ? 1 : 0, scaleY: mobile.matches ? 0 : 1 });
  };
  setupLine();
  ST.create({
    trigger: "#steps", start: "top 75%", end: "bottom 55%", scrub: 0.6,
    onUpdate: (self) => {
      const p = self.progress;
      if (mobile.matches) gsap.set(fill, { scaleY: p, scaleX: 1 });
      else gsap.set(fill, { scaleX: p, scaleY: 1 });
      steps.forEach((s, i) => s.classList.toggle("is-on", i === 0 || p >= i / (steps.length - 1) - 0.02));
    },
  });
  mobile.addEventListener("change", () => { setupLine(); ST.refresh(); });

  window.addEventListener("load", () => ST.refresh());
}

/* ---------- Waitlist form ---------- */
function initWaitlist() {
  const form = $("#waitlist-form");
  const name = $("#wl-name"), email = $("#wl-email");
  const btn = $("#wl-submit"), label = $(".btn__label", btn);
  const err = $("#wl-error"), success = $("#wl-success");
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const setFieldError = (input, key) => {
    const p = document.getElementById(input.getAttribute("aria-describedby"));
    if (key) { input.setAttribute("aria-invalid", "true"); p.textContent = t(key); }
    else { input.removeAttribute("aria-invalid"); p.textContent = ""; }
  };
  name.addEventListener("input", () => name.value.trim() && setFieldError(name, null));
  email.addEventListener("input", () => emailRe.test(email.value.trim()) && setFieldError(email, null));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    err.hidden = true;
    const n = name.value.trim(), m = email.value.trim();
    let ok = true;
    if (!n) { setFieldError(name, "waitlist.errName"); ok = false; } else setFieldError(name, null);
    if (!emailRe.test(m)) { setFieldError(email, "waitlist.errEmail"); ok = false; } else setFieldError(email, null);
    if (!ok) { (!n ? name : email).focus(); return; }

    btn.classList.add("is-loading");
    btn.setAttribute("aria-busy", "true");
    label.textContent = t("waitlist.sending");
    try {
      if (!CONFIG.WAITLIST_ENDPOINT) throw new Error("WAITLIST_ENDPOINT is not set");
      await fetch(CONFIG.WAITLIST_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        body: new URLSearchParams({ name: n, email: m, lang, ts: new Date().toISOString() }),
      });
      form.hidden = true;
      success.hidden = false;
      success.classList.add("is-in");
      success.focus();
    } catch (ex) {
      console.warn("[waitlist]", ex.message);
      err.hidden = false;
    } finally {
      btn.classList.remove("is-loading");
      btn.removeAttribute("aria-busy");
      label.textContent = t("cta.join");
    }
  });
}

/* ---------- Boot ---------- */
function boot() {
  wirePrototypeLinks();
  initLang();
  initNav();
  initSmoothScroll();
  initFaq();
  initMotion();
  initHeroLoops();
  initWaitlist();
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
