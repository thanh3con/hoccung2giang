(function () {
  const STORAGE_KEY = "sao-hoc-gioi-lop3-v5";
  const LEGACY_KEYS = ["sao-hoc-gioi-progress-v3", "sao-hoc-gioi-progress-v2", "sao-hoc-gioi-progress-v1"];
  const MODULE_RUN_COUNT = 20;
  const courses = window.GRADE3_COURSES;
  const funData = window.GRADE3_FUN;
  const lich = window.LichHoc, KH = window.KE_HOACH;

  const CHARACTERS = {
    cherry: {
      id: "cherry",
      name: "Cherry",
      emoji: "🍒",
      image: "./assets/cherry-mat.webp",
      mat: "./assets/cherry-mat.webp",
      dung: "./assets/cherry-dung.webp",
      greeting: "Chào bạn! Cùng Cherry mở kho báu Toán & Tiếng Việt lớp 3 nhé!",
      colorClass: "c-cherry"
    },
    berry: {
      id: "berry",
      name: "Berry",
      emoji: "🫐",
      image: "./assets/berry-mat.webp",
      mat: "./assets/berry-mat.webp",
      dung: "./assets/berry-dung.webp",
      greeting: "Sẵn sàng chưa? Berry sẽ cùng em vượt thử thách và gom thật nhiều sao!",
      colorClass: "c-berry"
    }
  };

  const EXAMS = [
    { id: "mid-hk1", title: "Giữa học kì I", icon: "🍂", tuan: [1, 8], count: 24 },
    { id: "end-hk1", title: "Cuối học kì I", icon: "🎄", tuan: [1, 18], count: 24 },
    { id: "mid-hk2", title: "Giữa học kì II", icon: "🌷", tuan: [19, 26], count: 24 },
    { id: "end-year", title: "Cuối học kì II", icon: "🏆", tuan: [19, 35], count: 24 },
    { id: "convenient", title: "Tính thuận tiện", icon: "⚡", count: 16 },
    { id: "en-mid1", title: "Tiếng Anh giữa kì I", icon: "🔤", mon: "english", tuan: [1, 9], count: 20 },
    { id: "en-end1", title: "Tiếng Anh cuối kì I", icon: "🔤", mon: "english", tuan: [1, 18], count: 20 },
    { id: "en-mid2", title: "Tiếng Anh giữa kì II", icon: "🔤", mon: "english", tuan: [19, 26], count: 20 },
    { id: "en-end2", title: "Tiếng Anh cuối kì II", icon: "🔤", mon: "english", tuan: [19, 35], count: 20 }
  ];

  // Trò chơi dùng kiến thức học kì II: tuần lớp học tới.
  const TUAN_TRO = { "clock-hero": 29, "roman-quest": 20 };
  const MINI_GAMES = [
    { id: "math-race", title: "Đua Bảng Nhân Chia", subject: "Toán 3", icon: "🚀", desc: "Trả lời nhanh các phép nhân chia bảng 2–9 trong 45 giây để lập kỉ lục!", unit: "điểm" },
    { id: "clock-hero", title: "Đồng Hồ Thần Tốc", subject: "Toán 3", icon: "⏰", desc: "Nhìn kim đồng hồ và chọn đúng giờ đúng, giờ rưỡi, giờ kém trong 10 câu!", unit: "/ 10" },
    { id: "unit-master", title: "Thợ Đổi Đơn Vị", subject: "Toán 3", icon: "📏", desc: "Đổi nhanh độ dài, khối lượng, dung tích và thời gian qua 10 thử thách!", unit: "/ 10" },
    { id: "roman-quest", title: "Giải Mã Số La Mã", subject: "Toán 3", icon: "🏛️", desc: "Chuyển đổi qua lại giữa chữ số La Mã (I–XX) và số tự nhiên trong 10 câu!", unit: "/ 10" },
    { id: "word-hunter", title: "Thợ Săn Từ Loại", subject: "Tiếng Việt 3", icon: "🏷️", desc: "Phân loại nhanh 12 từ vào nhóm Sự vật, Hoạt động hay Đặc điểm!", unit: "/ 12" },
    { id: "spelling-doc", title: "Bác Sĩ Chính Tả", subject: "Tiếng Việt 3", icon: "🩺", desc: "Chữa lỗi chính tả ch/tr, s/x, l/n, r/d/gi qua 10 câu vui nhộn!", unit: "/ 10" },
    { id: "proverb-match", title: "Ghép Tục Ngữ Việt", subject: "Tiếng Việt 3", icon: "🧩", desc: "Hoàn thành 10 câu tục ngữ, ca dao quen thuộc giàu bài học ý nghĩa!", unit: "/ 10" },
    ...window.TroChoi.ds
  ];

  const CONVERTER_UNITS = {
    length: {
      label: "📏 Độ dài",
      units: [
        { key: "km", name: "ki-lô-mét (km)", factor: 1000000 },
        { key: "hm", name: "héc-tô-mét (hm)", factor: 100000 },
        { key: "dam", name: "đề-ca-mét (dam)", factor: 10000 },
        { key: "m", name: "mét (m)", factor: 1000 },
        { key: "dm", name: "đề-xi-mét (dm)", factor: 100 },
        { key: "cm", name: "xăng-ti-mét (cm)", factor: 10 },
        { key: "mm", name: "mi-li-mét (mm)", factor: 1 }
      ],
      defaultFrom: "m", defaultFrom2: "cm", defaultTo: "cm", defaultVal: "2", defaultVal2: "35"
    },
    mass: {
      label: "⚖️ Khối lượng",
      units: [
        { key: "tấn", name: "tấn", factor: 1000000 },
        { key: "tạ", name: "tạ", factor: 100000 },
        { key: "yến", name: "yến", factor: 10000 },
        { key: "kg", name: "ki-lô-gam (kg)", factor: 1000 },
        { key: "g", name: "gam (g)", factor: 1 }
      ],
      defaultFrom: "kg", defaultFrom2: "g", defaultTo: "g", defaultVal: "1", defaultVal2: "500"
    },
    volume: {
      label: "🥛 Dung tích",
      units: [
        { key: "lít", name: "lít (l)", factor: 1000 },
        { key: "ml", name: "mi-li-lít (ml)", factor: 1 }
      ],
      defaultFrom: "lít", defaultFrom2: "ml", defaultTo: "ml", defaultVal: "1", defaultVal2: "250"
    },
    time: {
      label: "⏱️ Thời gian",
      units: [
        { key: "ngày", name: "ngày", factor: 86400 },
        { key: "giờ", name: "giờ", factor: 3600 },
        { key: "phút", name: "phút", factor: 60 },
        { key: "giây", name: "giây", factor: 1 }
      ],
      defaultFrom: "giờ", defaultFrom2: "phút", defaultTo: "phút", defaultVal: "2", defaultVal2: "15"
    }
  };

  function totalQuestionBankCount() {
    let sum = Array.isArray(window.CONVENIENT_MATH) ? window.CONVENIENT_MATH.length : 0;
    Object.values(courses).forEach((c) => c.modules.forEach((m) => { sum += m.questions.length; }));
    return sum;
  }

  function formatNumberVi(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function emptyProfile() {
    return {
      stars: 0,
      completedModules: [],
      moduleRewards: [],
      examRewards: [],
      bestScores: {},
      examScores: {},
      gameBestScores: {},
      moduleSeen: {},
      examSeen: {},
      dailySeen: [],
      dailyCompletedDate: "",
      dailyStreak: 0,
      dailyBestScore: 0,
      dailySession: null,
      ngayHoc: [],
      daGap: [],
      writingDrafts: {},
      cauSai: {},
      loiVan: {},
      soTu: [],
      truyenAnh: {},
      viet: {},
      kheoTay: {},
      nangCao: {},
      phieuLuu: {},
      vuon: {},
      nhatKy: {},
      capNhat: 0,
      totalAnswered: 0,
      totalCorrect: 0,
      history: []
    };
  }

  const doiTuong = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});

  // Bản cũ chưa có sổ ghi hằng ngày: dựng lại từ lịch sử 40 lượt gần nhất để báo cáo tuần đầu tiên đã có số liệu.
  function soTuLichSu(ls) {
    const n = {}, ds = Array.isArray(ls) ? ls.slice(0, 40) : [];
    ds.forEach((h) => {
      const at = new Date((h && h.at) || NaN); if (Number.isNaN(at.getTime())) return;
      const o = n[lich.so(at)] ||= {}, tong = Number(h.total), dung = Number(h.score);
      if (h.type === "game") { const v = o.v ||= {}; v.choi = (v.choi || 0) + 1; }
      else if (tong > 0 && dung >= 0 && dung <= tong) { const id = h.type === "module" ? h.refId : "khac", x = (o.c ||= {})[id] ||= [0, 0]; x[0] += tong; x[1] += dung; }
    });
    // Đủ 40 lượt nghĩa là ngày xa nhất có thể bị cắt mất vài lượt, nên bỏ ngày đó.
    if (ds.length >= 40) delete n[Math.min(...Object.keys(n).map(Number))];
    return window.BaoCao.sach({ n });
  }

  function sanitizeProfile(raw) {
    const base = emptyProfile();
    if (!raw || typeof raw !== "object") return base;
    return {
      stars: Number.isFinite(raw.stars) ? Math.max(0, raw.stars) : 0,
      completedModules: Array.isArray(raw.completedModules) ? raw.completedModules : [],
      moduleRewards: Array.isArray(raw.moduleRewards) ? raw.moduleRewards : [],
      examRewards: Array.isArray(raw.examRewards) ? raw.examRewards : [],
      bestScores: raw.bestScores && typeof raw.bestScores === "object" ? raw.bestScores : {},
      examScores: raw.examScores && typeof raw.examScores === "object" ? raw.examScores : {},
      gameBestScores: raw.gameBestScores && typeof raw.gameBestScores === "object" ? raw.gameBestScores : {},
      moduleSeen: raw.moduleSeen && typeof raw.moduleSeen === "object" ? raw.moduleSeen : {},
      examSeen: raw.examSeen && typeof raw.examSeen === "object" ? raw.examSeen : {},
      dailySeen: Array.isArray(raw.dailySeen) ? raw.dailySeen : [],
      dailyCompletedDate: typeof raw.dailyCompletedDate === "string" ? raw.dailyCompletedDate : "",
      dailyStreak: Number.isFinite(raw.dailyStreak) ? Math.max(0, raw.dailyStreak) : 0,
      dailyBestScore: Number.isFinite(raw.dailyBestScore) ? Math.max(0, raw.dailyBestScore) : 0,
      dailySession: raw.dailySession && typeof raw.dailySession === "object" ? raw.dailySession : null,
      ngayHoc: Array.isArray(raw.ngayHoc) ? raw.ngayHoc.filter((d) => typeof d === "string").slice(-400) : lich.ngayTuChuoi(raw.dailyStreak, raw.dailyCompletedDate),
      daGap: Array.isArray(raw.daGap) ? raw.daGap.slice(-600) : [],
      writingDrafts: raw.writingDrafts && typeof raw.writingDrafts === "object" ? raw.writingDrafts : {},
      cauSai: doiTuong(raw.cauSai),
      loiVan: doiTuong(raw.loiVan),
      soTu: Array.isArray(raw.soTu) ? raw.soTu.slice(0, 500) : [],
      truyenAnh: doiTuong(raw.truyenAnh),
      viet: doiTuong(raw.viet),
      kheoTay: doiTuong(raw.kheoTay),
      nangCao: doiTuong(raw.nangCao),
      phieuLuu: doiTuong(raw.phieuLuu),
      vuon: doiTuong(raw.vuon),
      nhatKy: raw.nhatKy ? window.BaoCao.sach(raw.nhatKy) : soTuLichSu(raw.history),
      capNhat: Number.isFinite(raw.capNhat) ? raw.capNhat : 0,
      totalAnswered: Number.isFinite(raw.totalAnswered) ? Math.max(0, raw.totalAnswered) : 0,
      totalCorrect: Number.isFinite(raw.totalCorrect) ? Math.max(0, raw.totalCorrect) : 0,
      history: Array.isArray(raw.history) ? raw.history.slice(0, 40) : []
    };
  }

  function readState() {
    const fresh = {
      activeCharacter: "cherry",
      soundEnabled: true,
      profiles: {
        cherry: emptyProfile(),
        berry: emptyProfile()
      }
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          return {
            activeCharacter: CHARACTERS[parsed.activeCharacter] ? parsed.activeCharacter : "cherry",
            soundEnabled: parsed.soundEnabled !== false,
            profiles: {
              cherry: sanitizeProfile(parsed.profiles && parsed.profiles.cherry),
              berry: sanitizeProfile(parsed.profiles && parsed.profiles.berry)
            }
          };
        }
      }
      const legacyRaw = LEGACY_KEYS.map((k) => localStorage.getItem(k)).find(Boolean);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        if (legacy && typeof legacy === "object") {
          const target = CHARACTERS[legacy.character] ? legacy.character : "cherry";
          fresh.activeCharacter = target;
          fresh.soundEnabled = legacy.soundEnabled !== false;
          fresh.profiles[target] = sanitizeProfile(legacy);
        }
      }
    } catch (_err) { /* ignore storage errors in restricted contexts */ }
    return fresh;
  }

  const store = readState();
  document.getElementById("mainNav").innerHTML = [["home", "Vườn học", "vuon"], ["baihoc", "Bài học", "baihoc"], ["sodo", "Sơ đồ tư duy", "sodo"], ["loivan", "Toán lời văn", "loivan"], ["vietvan", "Viết văn", "vietvan"], ["causai", "Câu sai", "causai"], ["tips", "Mẹo hay", "meohay"], ["stories", "Truyện đọc", "truyen"], ["fun", "Vui học", "vuihoc"], ["chung", "Công viên", "congvien"]].flatMap((x) => (x[0] === "causai" ? [["tienganh", "Tiếng Anh", "tienganh"], x] : [x])).map(([k, t, i]) => `<button class="nav-pill" type="button" data-nav="${k}">${window.BieuTuong.ve(i)}<span>${t}</span></button>`).join("");
  const appView = document.getElementById("appView");
  const starCountEl = document.getElementById("starCount");
  const headerAvatarEl = document.getElementById("headerAvatar");
  const headerPlayerNameEl = document.getElementById("headerPlayerName");
  const headerPlayerSwitch = document.getElementById("headerPlayerSwitch");
  const brandHomeBtn = document.getElementById("brandHomeBtn");
  const soundToggle = document.getElementById("soundToggle");
  const soundToggleIcon = document.getElementById("soundToggleIcon");
  const installButton = document.getElementById("installButton");
  const installModal = document.getElementById("installModal");
  const installClose = document.getElementById("installClose");
  const confirmModal = document.getElementById("confirmModal");
  const confirmTitleEl = document.getElementById("confirmTitle");
  const confirmBodyEl = document.getElementById("confirmBody");
  const confirmCancelBtn = document.getElementById("confirmCancel");
  const confirmOkBtn = document.getElementById("confirmOk");
  const toastEl = document.getElementById("toast");

  // Câu "Tính thuận tiện" trước đây không có mã nên phần chọn câu mới không chạy đúng.
  (window.CONVENIENT_MATH || []).forEach((q, i) => { if (!q.id) q.id = "ct-" + i; });
  const traCau = new Map();
  Object.values(courses).forEach((c) => c.modules.forEach((m) => m.questions.forEach((q) => traCau.set(q.id, { q, m, c }))));
  const tinhNhanh = new Set((window.CONVENIENT_MATH || []).map((q) => q.id));
  (window.CONVENIENT_MATH || []).forEach((q) => traCau.set(q.id, { q, m: courses.math.modules[0], c: courses.math }));
  const TEN_NGAN = { "m-numbers-1000": "Số đến 1 000", "m-tables": "Nhân, chia", "m-shapes": "Hình học", "m-shapes@2": "Chu vi, diện tích", "m-multiply-divide": "Xưởng nhân chia", "m-measure": "Đo lường", "m-10000": "Số đến 10 000", "m-100000": "Số đến 100 000", "m-time-data": "Đồng hồ, tiền", "v-experiences": "Trải nghiệm", "v-school": "Cổng trường", "v-family": "Mái nhà", "v-community": "Cộng đồng", "v-nature": "Thiên nhiên", "v-life-lessons": "Bài học hay", "v-country": "Đất nước", "v-earth": "Trái Đất" };
  /* Chặng theo học kì. Chặng Toán nào lẫn câu của kì khác thì bỏ các câu đó ra;
     riêng chu vi, diện tích (học kì II) tách từ chặng Hình học thành chặng "m-shapes@2". */
  const changMap = new Map();
  Object.values(courses).forEach((c) => c.modules.forEach((m) => {
    const ky = lich.kyCua(KH.tuanChang(m.id));
    changMap.set(m.id, { ...m, ky, mon: c.id, goc: m.id, questions: m.questions.filter((q) => lich.kyCua(KH.tuanCau(q, m)) === ky) });
    if (m.id === "m-shapes") changMap.set("m-shapes@2", {
      ...m, id: "m-shapes@2", ky: 2, mon: c.id, goc: m.id, writing: null, title: "Chu vi, diện tích", goal: "Tính chu vi, diện tích hình chữ nhật và hình vuông.",
      remember: "Chu vi hình chữ nhật bằng (dài + rộng) × 2, chu vi hình vuông bằng cạnh × 4. Diện tích hình chữ nhật bằng dài × rộng, diện tích hình vuông bằng cạnh × cạnh.",
      questions: m.questions.filter((q) => lich.kyCua(KH.tuanCau(q, m)) === 2)
    });
  }));
  const cacChang = (mon, ky) => [...changMap.values()].filter((m) => m.mon === mon && (!ky || m.ky === ky)).sort((a, b) => KH.tuanChang(a.id) - KH.tuanChang(b.id));
  // Nhạc nền khi bé suy nghĩ (như app lớp 7); lựa chọn bật tắt lưu riêng trên máy này.
  let batNhac = true;
  if (window.CapNhat && window.CapNhat.nhe) batNhac = false; else try { batNhac = localStorage.getItem("sao-hoc-gioi-lop3-nhac") !== "tat"; } catch { /* không lưu được thì mặc định bật */ }
  const nhac = window.NhacNen.create({
    isOn: () => batNhac && store.soundEnabled,
    toggle: () => {
      batNhac = !(batNhac && store.soundEnabled);
      if (batNhac && !store.soundEnabled) soundToggle.click();
      try { localStorage.setItem("sao-hoc-gioi-lop3-nhac", batNhac ? "bat" : "tat"); } catch { /* bỏ qua */ }
    }
  });
  let monHome = "math", changHome = null, nhomAnh = null, kyHome = 0; // kyHome = 0: học kì đang học
  let saiRun = { questions: [], index: 0, selected: -1, checked: false, score: 0, hint: false, showKnowledge: false, finished: false };
  let thiHen = null;

  let screen = "home"; // home | lesson | exam | daily | knowledge | tips | stories | compare | fun | game
  let selectedCourse = null; // null = gọn 2 môn, bấm môn nào mới bung ra
  let selectedStage = (() => { const t = lich.luc(); return t.ky === 1 ? (t.tuan <= 9 ? "mid-hk1" : "end-hk1") : t.tuan <= 27 ? "mid-hk2" : "end-year"; })();
  let tipsTab = "all"; // all | units | clock | geometry | tips
  let storiesFilter = "all"; // all | cotich | trangquynh
  let activeStoryId = null;
  let converterState = { cat: "mass", val: "1", from: "kg", val2: "500", from2: "g", to: "g" };
  let compareFilter = "all"; // all | math | vietnamese | exams | games
  let funTab = "games"; // games | fables | folk | stories | riddles
  let fableFilter = "all"; // all | aesop | vn
  let storyFilter = "all"; // all | math | vietnamese
  const riddleDecks = {
    folk: { order: null, idx: 0, input: "", showHint: false, results: {} },
    riddles: { order: null, idx: 0, input: "", showHint: false, results: {} }
  };

  function normVn(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function extractCoreAnswers(r) {
    const list = [];
    if (Array.isArray(r.accept)) {
      r.accept.forEach((a) => {
        const n = normVn(a);
        if (n) list.push(n);
      });
    }
    const raw = String(r.a || "");
    const head = raw.split(/[!(—\-]/)[0].trim();
    if (head) {
      const nh = normVn(head);
      if (nh) list.push(nh);
      // Also strip common Vietnamese prefixes like "con ", "cai ", "qua ", "cay ", "chiec ", "cu ", "hoa ", "doi ", "vien ", "bap "
      const stripped = nh.replace(/^(con|cai|qua|trai|cay|chiec|cu|hoa|doi|vien|bap|hat|dam|ngon|quyen|to|xe|bo|can|so|chu|tu|trang|vi tri thu|ngay thu|vẫn chi can|van chi mat|van hon|con lai|chi can lay|ca)\s+/g, "").trim();
      if (stripped && stripped.length >= 2) list.push(stripped);
      // Extract leading number if present
      const numMatch = head.match(/\b(\d+)\b/);
      if (numMatch) list.push(numMatch[1]);
    }
    return Array.from(new Set(list));
  }

  function matchRiddleAnswer(userInput, r) {
    const u = normVn(userInput);
    if (!u) return false;
    const uStripped = u.replace(/^(la|dap an la|dap an|con|cai|qua|trai|cay|chiec|cu|hoa|doi|vien|bap|hat|dam|ngon|quyen|to|xe|chu|tu)\s+/g, "").trim();
    const targets = extractCoreAnswers(r);
    return targets.some((t) => {
      if (!t) return false;
      if (u === t || uStripped === t) return true;
      if (t.length >= 3 && (u.includes(t) || (uStripped.length >= 3 && t.includes(uStripped)))) return true;
      return false;
    });
  }

  function getDeck(kind) {
    const list = kind === "folk" ? funData.folkRiddles : funData.riddles;
    const deck = riddleDecks[kind];
    if (!Array.isArray(deck.order) || deck.order.length !== list.length) {
      deck.order = list.map((_, i) => i);
      deck.idx = 0;
    }
    return { deck, list };
  }

  function shuffleDeck(kind) {
    const { deck, list } = getDeck(kind);
    deck.order = shuffled(list.map((_, i) => i));
    deck.idx = 0;
    deck.input = "";
    deck.showHint = false;
  }

  function resetDeck(kind) {
    const { deck, list } = getDeck(kind);
    deck.order = list.map((_, i) => i);
    deck.idx = 0;
    deck.input = "";
    deck.showHint = false;
    deck.results = {};
  }
  let openedRiddles = new Set();

  let quiz = freshQuiz();
  let examRun = freshExamRun();
  let dailyRun = freshDailyRun();
  let gameState = null;
  let gameTimerId = null;
  let pendingConfirmAction = null;
  let deferredInstallPrompt = null;
  let audioContext = null;

  // Audio players using the user's attached voice clips (correct.mp3 / wrong.mp3)
  function getAudioSrc(kind) {
    if (window.EMBEDDED_AUDIO && window.EMBEDDED_AUDIO[kind]) {
      return window.EMBEDDED_AUDIO[kind];
    }
    return kind === "correct" ? "./assets/correct.mp3" : "./assets/wrong.mp3";
  }
  // Tạo trình phát khi cần lần đầu, để lúc mở app máy nhẹ.
  const tiengTra = {};
  const layTieng = (k) => { if (!tiengTra[k]) { tiengTra[k] = new Audio(getAudioSrc(k)); tiengTra[k].preload = "auto"; } return tiengTra[k]; };

  // Sang câu mới hoặc bấm nghe đọc thì ngừng tiếng đúng sai còn đang phát.
  function tatTieng() { Object.values(tiengTra).forEach((a) => { if (!a.paused) a.pause(); }); }

  function playVoice(kind) {
    if (!store.soundEnabled) return;
    if (kind === "correct" || kind === "wrong") {
      try {
        const clip = layTieng(kind);
        const other = tiengTra[kind === "correct" ? "wrong" : "correct"];
        if (other) { other.pause(); other.currentTime = 0; }
        clip.currentTime = 0;
        const p = clip.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => playSynth(kind));
        }
      } catch (_err) {
        playSynth(kind);
      }
      return;
    }
    playSynth(kind);
  }

  function playSynth(kind) {
    if (!store.soundEnabled) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      if (!audioContext) audioContext = new AudioCtx();
      const run = () => {
        const tunes = {
          correct: [587.33, 880],
          wrong: [330, 261.63],
          reward: [523.25, 659.25, 783.99, 1046.5]
        };
        const notes = tunes[kind] || tunes.reward;
        const now = audioContext.currentTime;
        notes.forEach((freq, idx) => {
          const osc = audioContext.createOscillator();
          const gain = audioContext.createGain();
          const t = now + idx * 0.1;
          osc.type = kind === "reward" ? "triangle" : "sine";
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.exponentialRampToValueAtTime(0.09, t + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
          osc.connect(gain);
          gain.connect(audioContext.destination);
          osc.start(t);
          osc.stop(t + 0.24);
        });
      };
      if (audioContext.state === "suspended") audioContext.resume().then(run).catch(() => {});
      else run();
    } catch (_err) {}
  }

  function launchConfetti() {
    // Tấm vẽ pháo giấy chỉ tạo khi cần và bỏ ngay sau đó, bản nhẹ thì không bắn.
    if (window.MUC_NHE || document.getElementById("confettiCanvas")) return;
    const canvas = document.createElement("canvas"); canvas.id = "confettiCanvas"; canvas.className = "confetti-canvas"; canvas.setAttribute("aria-hidden", "true"); document.body.append(canvas);
    const ctx = canvas.getContext("2d");
    canvas.style.display = "block";
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#ff5c8d", "#6c63ff", "#facc15", "#10b981", "#0ea5e9", "#f97316"];
    const pieces = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 120,
      w: 8 + Math.random() * 6,
      h: 6 + Math.random() * 6,
      vy: 3 + Math.random() * 4,
      vx: (Math.random() - 0.5) * 4,
      rot: Math.random() * 360,
      vrot: (Math.random() - 0.5) * 10,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frame += 1;
      if (frame < 95) requestAnimationFrame(tick);
      else { canvas.width = canvas.height = 1; canvas.remove(); } // trả bộ nhớ cho máy
    }
    requestAnimationFrame(tick);
  }

  function freshQuiz() {
    return { moduleId: "", questions: [], index: 0, selected: -1, checked: false, score: 0, hint: false, showKnowledge: false, rewardStars: 0, finished: false };
  }
  function freshExamRun() {
    return { examId: "", questions: [], index: 0, selected: -1, checked: false, score: 0, hint: false, showKnowledge: false, finished: false, stars: 0 };
  }
  function freshDailyRun() {
    return { questions: [], index: 0, selected: -1, checked: false, score: 0, hint: false, showKnowledge: false, finished: false, stars: 0 };
  }

  function currentCharId() { return store.activeCharacter; }
  function otherCharId() { return store.activeCharacter === "cherry" ? "berry" : "cherry"; }
  function currentChar() { return CHARACTERS[store.activeCharacter]; }
  function otherChar() { return CHARACTERS[otherCharId()]; }
  function currentProfile() { return store.profiles[store.activeCharacter]; }
  function otherProfile() { return store.profiles[otherCharId()]; }

  // Dấu để biết hồ sơ có đổi thật không. Bỏ qua ô trống: mở vườn, mở truyện chỉ thêm ô trống thì không được tính là tiến độ mới,
  // kẻo hồ sơ trống ở máy vừa mở ghi đè lên tiến độ thật trong kho chung.
  const gonHoSo = (v) => {
    if (Array.isArray(v)) return v.length ? v : undefined;
    if (!v || typeof v !== "object") return v || undefined;
    const o = {}; Object.keys(v).forEach((k) => { const x = gonHoSo(v[k]); if (x !== undefined) o[k] = x; });
    return Object.keys(o).length ? o : undefined;
  };
  const dauCua = (p) => JSON.stringify(gonHoSo({ ...p, capNhat: 0 })) || "";
  const dauHoSo = {}, saoCu = {};
  ["cherry", "berry"].forEach((id) => { dauHoSo[id] = dauCua(store.profiles[id]); saoCu[id] = store.profiles[id].stars; });
  function saveState() {
    ["cherry", "berry"].forEach((id) => {
      const p = store.profiles[id];
      // Mọi chỗ cộng sao đều lưu qua đây, nên ghi số sao mới vào sổ hằng ngày tại một chỗ này.
      window.BaoCao.sao(p.nhatKy, p.stars - saoCu[id]); saoCu[id] = p.stars;
      const dau = dauCua(p);
      if (dauHoSo[id] !== undefined && dauHoSo[id] !== dau) { p.capNhat = Date.now(); if (window.DongBo) window.DongBo.luu(id); }
      dauHoSo[id] = dau;
    });
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (_err) {}
    syncHeader();
  }

  function syncHeader() {
    const ch = currentChar();
    const prof = currentProfile();
    document.body.classList.toggle("theme-cherry", ch.id === "cherry");
    document.body.classList.toggle("theme-berry", ch.id === "berry");
    headerAvatarEl.src = ch.image;
    headerPlayerNameEl.textContent = ch.name;
    starCountEl.textContent = String(prof.stars);
    soundToggle.setAttribute("aria-pressed", String(store.soundEnabled));
    soundToggle.setAttribute("aria-label", store.soundEnabled ? "Tắt âm thanh" : "Bật âm thanh");
    soundToggle.classList.toggle("tat", !store.soundEnabled);

    document.querySelectorAll(".nav-pill").forEach((btn) => {
      const target = btn.dataset.nav;
      const isActive = (target === "home" && ["home", "lesson", "exam", "daily"].includes(screen)) ||
                       (target === "baihoc" && ["baihoc", "knowledge"].includes(screen)) ||
                       (target === "causai" && ["causai", "sai"].includes(screen)) ||
                       (target === "chung" && screen === "compare") ||
                       (target === "fun" && ["fun", "game", "kheotay", "bangnhan"].includes(screen)) ||
                       target === screen;
      btn.classList.toggle("active", isActive);
    });
  }

  function esc(val) {
    return String(val ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }

  function formatBoldLead(text) {
    const raw = String(text ?? "").trim();
    if (!raw) return "";
    const colonIdx = raw.indexOf(":");
    if (colonIdx > 0 && colonIdx <= 58) {
      return '<strong class="lead-bold">' + esc(raw.slice(0, colonIdx + 1)) + '</strong>' + esc(raw.slice(colonIdx + 1));
    }
    const commaIdx = raw.indexOf(",");
    if (commaIdx > 0 && commaIdx <= 44) {
      return '<strong class="lead-bold">' + esc(raw.slice(0, commaIdx + 1)) + '</strong>' + esc(raw.slice(commaIdx + 1));
    }
    const words = raw.split(/\s+/);
    if (words.length <= 4) return '<strong class="lead-bold">' + esc(raw) + '</strong>';
    const lead = words.slice(0, 4).join(" ");
    const rest = raw.slice(lead.length);
    return '<strong class="lead-bold">' + esc(lead) + '</strong>' + esc(rest);
  }

  function localDateKey(d = new Date()) {
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  }

  function formatTimeShort(iso) {
    try {
      const d = new Date(iso);
      return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")} • ${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
    } catch (_e) { return ""; }
  }

  function shuffled(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Xáo trộn đáp án A/B/C/D để mỗi lượt làm bài đều mới mẻ
  function shuffleQuestionOptions(q) {
    if (!q || !Array.isArray(q.options) || q.options.length < 2) return { ...q };
    const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answer }));
    const mixed = shuffled(indexed);
    return {
      ...q,
      options: mixed.map((item) => item.text),
      answer: mixed.findIndex((item) => item.isCorrect)
    };
  }

  // Chọn bộ câu hỏi ưu tiên câu chưa làm trước để mỗi lượt đều đa dạng & mới mẻ
  function pickFreshQuestions(pool, count, seenMap, bucketKey) {
    // Câu nghe chỉ dùng khi máy có giọng đọc tiếng Anh.
    if (!window.DocTo.coAnh()) pool = pool.filter((q) => !q.nghe);
    const prevSeen = Array.isArray(seenMap[bucketKey]) ? seenMap[bucketKey] : [];
    const seenSet = new Set(prevSeen);
    const unseen = pool.filter((q) => !seenSet.has(q.id));
    let picked = [];
    if (unseen.length >= count) {
      picked = shuffled(unseen).slice(0, count);
      seenMap[bucketKey] = [...prevSeen, ...picked.map((q) => q.id)];
    } else {
      const firstPart = shuffled(unseen);
      const pickedIds = new Set(firstPart.map((q) => q.id));
      const rest = shuffled(pool.filter((q) => !pickedIds.has(q.id))).slice(0, Math.max(0, count - firstPart.length));
      picked = [...firstPart, ...rest];
      // Đã đi hết 1 vòng kho câu hỏi → bắt đầu vòng mới từ các câu vừa chọn
      seenMap[bucketKey] = picked.map((q) => q.id);
    }
    return chiaDeu(picked.map(shuffleQuestionOptions));
  }

  // Đáp án đúng được chia đều giữa A, B, C, D trong mỗi lượt.
  function chiaDeu(list, rnd = Math.random) {
    let cho = [];
    return list.map((q) => {
      if (q.kieu || !Array.isArray(q.options) || q.options.length !== 4) return q;
      if (!cho.length) { cho = [0, 1, 2, 3]; for (let i = 3; i > 0; i -= 1) { const j = Math.floor(rnd() * (i + 1)); [cho[i], cho[j]] = [cho[j], cho[i]]; } }
      const dich = cho.pop(), options = [...q.options];
      [options[dich], options[q.answer]] = [options[q.answer], options[dich]];
      return { ...q, options, answer: dich };
    });
  }
  // Bộ số cố định theo ngày để lượt "10 câu hôm nay" mở lại vẫn giữ nguyên thứ tự đáp án.
  function soTheoNgay(chuoi) { let h = 7; for (const c of chuoi) h = (h * 31 + c.charCodeAt(0)) >>> 0; return () => { h = (h * 1664525 + 1013904223) >>> 0; return h / 4294967296; }; }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("visible");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove("visible"), 2400);
  }

  function openConfirm(title, body, onOk, dongY = "Vẫn rời đi", quayLai = "Làm tiếp") {
    confirmOkBtn.textContent = dongY;
    confirmCancelBtn.textContent = quayLai;
    confirmTitleEl.textContent = title;
    confirmBodyEl.textContent = body;
    pendingConfirmAction = onOk;
    confirmModal.classList.remove("hidden");
  }
  function closeConfirm() {
    confirmModal.classList.add("hidden");
    pendingConfirmAction = null;
  }

  function isActivityInProgress() {
    if (screen === "lesson" && !quiz.finished && quiz.index > 0) return true;
    if (screen === "exam" && !examRun.finished && (examRun.index > 0 || examRun.mock)) return true;
    if (screen === "sai" && !saiRun.finished && saiRun.index > 0) return true;
    if (screen === "game" && gameState && !gameState.finished) return true;
    return false;
  }

  function navigateSafely(fn) {
    if (isActivityInProgress()) {
      openConfirm(
        "Em muốn rời thử thách đang làm?",
        "Nếu rời bây giờ, lượt đang làm dở sẽ chưa được lưu cho " + currentChar().name + ".",
        () => {
          clearGameTimer();
          fn();
        }
      );
      return;
    }
    clearGameTimer();
    fn();
  }

  function clearGameTimer() {
    if (gameTimerId) {
      clearInterval(gameTimerId);
      gameTimerId = null;
    }
  }

  function logHistory(type, refId, label, score, total, starsEarned) {
    const prof = currentProfile();
    prof.history.unshift({
      charId: currentCharId(),
      type,
      refId,
      label,
      score,
      total,
      starsEarned,
      at: new Date().toISOString()
    });
    if (prof.history.length > 40) prof.history.length = 40;
  }

  function findCourseId(moduleId) {
    return changMap.get(moduleId)?.mon || "math";
  }

  function findModuleById(moduleId) {
    return changMap.get(moduleId) || null;
  }

  function currentModule() {
    return findModuleById(quiz.moduleId);
  }

  function accuracyOf(prof) {
    if (!prof.totalAnswered) return 0;
    return Math.round((prof.totalCorrect / prof.totalAnswered) * 100);
  }

  function switchCharacter(newId) {
    if (!CHARACTERS[newId] || store.activeCharacter === newId) return;
    store.activeCharacter = newId;
    saveState();
    showToast("Giờ là lượt của " + CHARACTERS[newId].name + ".");
    render();
  }

  // ==================== RELATED KNOWLEDGE RESOLVER FOR EVERY QUESTION ====================
  const MODULE_KNOWLEDGE_MAP = {
    "m-numbers-1000": { stageId: "mid-hk1", subj: "math", idx: 0 },
    "m-tables": { stageId: "mid-hk1", subj: "math", idx: 2 },
    "m-shapes@2": { stageId: "mid-hk2", subj: "math", idx: 2 },
    "m-shapes": { stageId: "end-hk1", subj: "math", idx: 2, extra: "Xem thêm Ký hiệu & Cách vẽ Hình học ở mục 💡 Mẹo hay." },
    "m-multiply-divide": { stageId: "end-hk1", subj: "math", idx: 0 },
    "m-measure": { stageId: "end-hk1", subj: "math", idx: 4, extra: "Xem bảng đổi đầy đủ ở mục 💡 Mẹo hay → 📏 Bảng đổi đơn vị." },
    "m-10000": { stageId: "mid-hk2", subj: "math", idx: 0 },
    "m-100000": { stageId: "end-year", subj: "math", idx: 0 },
    "m-time-data": { stageId: "end-year", subj: "math", idx: 2, extra: "Xem hướng dẫn chi tiết ở mục 💡 Mẹo hay → ⏰ Xem đồng hồ." },
    "v-experiences": { stageId: "mid-hk1", subj: "vietnamese", idx: 0 },
    "v-school": { stageId: "mid-hk1", subj: "vietnamese", idx: 1 },
    "v-family": { stageId: "end-hk1", subj: "vietnamese", idx: 0 },
    "v-community": { stageId: "end-hk1", subj: "vietnamese", idx: 2 },
    "v-nature": { stageId: "mid-hk2", subj: "vietnamese", idx: 0 },
    "v-life-lessons": { stageId: "mid-hk2", subj: "vietnamese", idx: 2 },
    "v-country": { stageId: "end-year", subj: "vietnamese", idx: 0 },
    "v-earth": { stageId: "end-year", subj: "vietnamese", idx: 1 }
  };

  function getStageItem(stageId, subj, idx) {
    const st = funData.knowledgeStages.find((s) => s.id === stageId) || funData.knowledgeStages[0];
    const list = st[subj] || [];
    return { stage: st, item: list[idx] || list[0] };
  }

  const TOPIC_KNOWLEDGE_BANK = {
    // ===== TOÁN 3 (KẾT NỐI TRI THỨC VỚI CUỘC SỐNG) =====
    math_convenient: {
      title: "Tính thuận tiện (Ghép tròn chục, tròn trăm)",
      stage: "Toán 3 • Tính nhanh & Biểu thức",
      text: "Áp dụng tính chất giao hoán và kết hợp của phép cộng, phép nhân để nhóm hai số tạo thành số tròn chục, tròn trăm (như 25 × 4 = 100, 50 × 2 = 100, 125 + 75 = 200) hoặc đặt thừa số chung a × c + b × c = (a + b) × c.",
      example: "125 + 439 + 75 = (125 + 75) + 439 = 200 + 439 = 639; 14 × 7 + 10 × 7 = (14 + 10) × 7 = 24 × 7 = 168."
    },
    math_find_x: {
      title: "Tìm thành phần chưa biết trong phép tính (Điền số vào ô trống □)",
      stage: "Toán 3 • Tập 1 (Tìm thành phần chưa biết)",
      text: "Muốn tìm số hạng chưa biết, ta lấy TỔNG trừ đi số hạng đã biết (a + □ = c → □ = c - a). Muốn tìm thừa số chưa biết, ta lấy TÍCH chia cho thừa số đã biết (□ × b = c → □ = c : b). Tương tự: Số bị trừ = Hiệu + Số trừ; Số trừ = Số bị trừ - Hiệu; Số bị chia = Thương × Số chia.",
      example: "366 + □ = 531 → □ = 531 - 366 = 165.  □ × 6 = 42 → □ = 42 : 6 = 7."
    },
    math_roman: {
      title: "Chữ số La Mã (I đến XX)",
      stage: "Toán 3 • Tập 2 (Số đến 10 000)",
      text: "Ghi nhớ 3 kí hiệu cơ bản: I = 1, V = 5, X = 10. Chữ số viết bên phải thì cộng thêm (VI = 6, XI = 11), viết bên trái thì trừ bớt (IV = 4, IX = 9, XIV = 14, XIX = 19).",
      example: "IV = 4; VII = 7; IX = 9; XIV = 14; XIX = 19; XX = 20."
    },
    math_round: {
      title: "Làm tròn số đến hàng chục, trăm, nghìn",
      stage: "Toán 3 • Tập 2 (Làm tròn số)",
      text: "Xem chữ số ngay sau hàng cần làm tròn: nếu là 0, 1, 2, 3, 4 thì làm tròn xuống (giữ nguyên hàng đó); nếu là 5, 6, 7, 8, 9 thì làm tròn lên (tăng thêm 1 đơn vị ở hàng đó), các hàng sau đổi thành 0.",
      example: "Làm tròn đến hàng nghìn: 3 420 → 3 000 (vì hàng trăm là 4 < 5); 5 610 → 6 000 (vì hàng trăm là 6 ≥ 5)."
    },
    math_area: {
      title: "Diện tích hình chữ nhật & hình vuông (cm²)",
      stage: "Toán 3 • Tập 2 (Diện tích)",
      text: "Diện tích hình chữ nhật bằng chiều dài nhân với chiều rộng (cùng đơn vị đo): S = a × b. Diện tích hình vuông bằng độ dài một cạnh nhân với chính nó: S = a × a. Đơn vị đo thường gặp là cm².",
      example: "HCN dài 8 cm, rộng 3 cm → S = 8 × 3 = 24 cm². Hình vuông cạnh 6 cm → S = 6 × 6 = 36 cm².",
      extraTip: "Xem thêm ký hiệu S, P và cách vẽ hình ở mục 💡 Mẹo hay → 📐 Hình học."
    },
    math_perimeter: {
      title: "Chu vi hình tam giác, tứ giác, HCN & hình vuông",
      stage: "Toán 3 • Tập 1 & 2 (Chu vi hình phẳng)",
      text: "Chu vi là tổng độ dài các cạnh bao quanh hình (quãng đường đi một vòng quanh sân, hàng rào quây quanh vườn). Chu vi hình chữ nhật: P = (dài + rộng) × 2 (cùng đơn vị). Chu vi hình vuông: P = cạnh × 4; biết chu vi suy ra cạnh = P : 4.",
      example: "HCN dài 10 cm, rộng 6 cm → P = (10 + 6) × 2 = 32 cm. Hình vuông chu vi 48 dm → cạnh = 48 : 4 = 12 dm.",
      extraTip: "Xem thêm bảng ký hiệu hình học ở mục 💡 Mẹo hay → 📐 Hình học."
    },
    math_circle_geom: {
      title: "Hình tròn (tâm O, bán kính r, đường kính d), Góc & Khối hình",
      stage: "Toán 3 • Hình phẳng & Hình khối",
      text: "Trong một hình tròn, đường kính đi qua tâm và luôn gấp 2 lần bán kính (d = r × 2, r = d : 2). Dùng ê-ke nhận biết góc vuông (góc nhỏ hơn là góc nhọn, lớn hơn là góc tù). Khối hộp chữ nhật và khối lập phương đều có 6 mặt, 8 đỉnh, 12 cạnh.",
      example: "Bán kính r = 6 cm → đường kính d = 6 × 2 = 12 cm. Hình vuông và hình chữ nhật đều có 4 góc vuông.",
      extraTip: "Xem cách vẽ đường tròn bằng compa và góc vuông bằng ê-ke ở mục 💡 Mẹo hay → 📐 Hình học."
    },
    math_expr: {
      title: "Thứ tự thực hiện phép tính trong biểu thức",
      stage: "Toán 3 • Tập 1 (Biểu thức số)",
      text: "Nếu biểu thức có dấu ngoặc ( ) thì tính trong ngoặc trước. Nếu không có ngoặc: thực hiện NHÂN, CHIA trước; CỘNG, TRỪ sau. Nếu chỉ có cộng/trừ hoặc chỉ có nhân/chia thì tính lần lượt từ trái sang phải.",
      example: "6 × 4 + 15 = 24 + 15 = 39; 42 : 7 + 10 = 6 + 10 = 16; (12 + 8) × 3 = 20 × 3 = 60."
    },
    math_rem: {
      title: "Phép chia có dư & Bài toán chia đều, xếp xe/túi",
      stage: "Toán 3 • Tập 1 (Phép chia có dư)",
      text: "Trong phép chia có dư, số dư luôn bé hơn số chia; số dư lớn nhất bằng (Số chia - 1). Muốn tìm số bị chia: Thương × Số chia + Số dư. Với bài toán chia nhiều nhất mỗi chậu/túi lấy phần THƯƠNG; với bài toán xếp xe chở hết mọi người, nếu còn dư thì cộng thêm 1 xe.",
      example: "Số chia 6, thương 9, số dư lớn nhất là 5 → Số bị chia = 9 × 6 + 5 = 59.  51 : 5 = 10 dư 1 → cần 11 xe."
    },
    math_prob_stat: {
      title: "Thống kê số liệu (Đọc bảng) & Khả năng xảy ra",
      stage: "Toán 3 • Tập 2 (Thống kê & Xác suất)",
      text: "Khi đọc bảng số liệu, đối chiếu đúng hàng/cột để so sánh hoặc cộng tổng. Về khả năng xảy ra: 'Chắc chắn' (luôn xảy ra), 'Không thể' (không bao giờ xảy ra), 'Có thể' (đôi khi xảy ra; loại có số lượng nhiều hơn thì khả năng rút được cao hơn).",
      example: "Hộp có 6 thẻ đỏ, 3 thẻ xanh, 1 thẻ vàng → thẻ đỏ có khả năng được rút cao nhất. Gieo xúc xắc 6 mặt ra 7 chấm là 'Không thể'."
    },
    math_clock_cal: {
      title: "Xem đồng hồ (giờ đúng, giờ kém), Tính thời gian & Lịch năm",
      stage: "Toán 3 • Tập 2 (Thời gian)",
      text: "1 ngày = 24 giờ; 1 giờ = 60 phút; 1 tuần = 7 ngày. Đổi giờ kém sang giờ hơn: lùi 1 giờ và lấy 60 trừ số phút kém. Tính giờ kết thúc = Giờ bắt đầu + Thời gian hoạt động. Tháng 4, 6, 9, 11 có 30 ngày; tháng 1, 3, 5, 7, 8, 10, 12 có 31 ngày; tháng 2 có 28 ngày (năm nhuận 29 ngày).",
      example: "4 giờ kém 25 phút = 3 giờ 35 phút (60 - 25 = 35). Bắt đầu 8:15, học 38 phút → kết thúc lúc 8:53.",
      extraTip: "Xem minh họa đồng hồ tương tác ở mục 💡 Mẹo hay → ⏰ Xem đồng hồ."
    },
    math_money: {
      title: "Tiền Việt Nam & Bài toán mua bán, tính tiền thừa",
      stage: "Toán 3 • Tập 2 (Tiền Việt Nam)",
      text: "Khi mua nhiều món cùng giá: Tổng tiền mua = Giá 1 món × Số lượng. Khi mua nhiều món khác nhau: cộng giá từng món. Tiền trả lại (tiền thừa) = Số tiền đưa cho người bán - Tổng tiền mua hàng.",
      example: "Mua 2 hộp sữa giá 18 000 đ/hộp hết 36 000 đ. Đưa 100 000 đ → trả lại 100 000 - 36 000 = 64 000 đồng."
    },
    math_units: {
      title: "Đổi & Tính đơn vị Đo độ dài, Khối lượng, Dung tích & Nhiệt độ",
      stage: "Toán 3 • Tập 1 (Đo lường)",
      text: "Độ dài: 1 km = 1 000 m; 1 m = 10 dm = 100 cm = 1 000 mm; 1 dm = 10 cm = 100 mm; 1 cm = 10 mm. Khối lượng: 1 kg = 1 000 g. Dung tích: 1 l = 1 000 ml. Nhiệt độ đo bằng °C (tăng thì cộng, giảm thì trừ). Khi tính cộng/trừ số đo, nhớ đổi về CÙNG đơn vị trước.",
      example: "4 m 50 cm = 450 cm; 5 kg 100 g = 5 100 g; 1 lít - 300 ml = 1 000 ml - 300 ml = 700 ml.",
      extraTip: "Dùng công cụ đổi có cộng phần lẻ ở mục 💡 Mẹo hay → 📏 Bảng đổi đơn vị."
    },
    math_fold_part: {
      title: "Gấp một số lên nhiều lần, Giảm đi nhiều lần & Một phần mấy",
      stage: "Toán 3 • Tập 1 (Gấp & Giảm số lần)",
      text: "Muốn GẤP một số lên nhiều lần ta lấy số đó NHÂN với số lần. Muốn GIẢM một số đi nhiều lần ta lấy số đó CHIA cho số lần. Tìm một phần mấy (1/2, 1/3, 1/4...) của một số: lấy số đó chia cho số phần bằng nhau.",
      example: "Gấp 9 lên 4 lần: 9 × 4 = 36. Giảm 48 đi 6 lần: 48 : 6 = 8. Dải ruy-băng dài gấp 7 lần 27 cm là 27 × 7 = 189 cm."
    },
    math_compare_num: {
      title: "So sánh các số (trong phạm vi 1 000 đến 100 000)",
      stage: "Toán 3 • So sánh số tự nhiên",
      text: "Bước 1: Số nào có nhiều chữ số hơn thì lớn hơn. Bước 2: Nếu hai số có cùng số chữ số, ta so sánh từng cặp chữ số ở cùng một hàng kể từ TRÁI sang PHẢI (hàng lớn nhất trước); cặp đầu tiên khác nhau có chữ số nào lớn hơn thì số đó lớn hơn.",
      example: "So sánh 42 827 và 43 827: cùng có 5 chữ số, hàng chục nghìn bằng nhau (4 = 4), hàng nghìn 2 < 3 nên 42 827 < 43 827."
    },
    math_place_value: {
      title: "Cấu tạo số & Giá trị của chữ số theo hàng",
      stage: "Toán 3 • Số tự nhiên đến 100 000",
      text: "Mỗi chữ số nằm ở hàng nào thì mang giá trị của hàng đó: Chục nghìn (× 10 000), Nghìn (× 1 000), Trăm (× 100), Chục (× 10), Đơn vị (× 1). Khi viết số theo cấu tạo, viết lần lượt từ hàng lớn đến hàng bé, hàng nào không có thì viết chữ số 0.",
      example: "Số gồm 7 trăm, 0 chục, 9 đơn vị là 709. Trong số 78 760, chữ số 8 ở hàng nghìn có giá trị là 8 000."
    },
    math_add_sub: {
      title: "Phép cộng & Phép trừ (Đặt tính thẳng cột & Tính nhẩm)",
      stage: "Toán 3 • Phép cộng & Phép trừ",
      text: "Khi đặt tính cộng hoặc trừ, viết các chữ số CÙNG HÀNG thẳng cột với nhau rồi tính từ PHẢI sang TRÁI (đơn vị → chục → trăm → nghìn → chục nghìn); nhớ cộng/trừ phần nhớ sang hàng liền trước. Với số tròn nghìn, cộng/trừ nhẩm phần nghìn trước rồi thêm '000'.",
      example: "368 + 215 = 583; 800 - 356 = 444; 36 000 + 27 000 - 15 000 = 48 000."
    },
    math_mul_div: {
      title: "Bảng nhân, bảng chia & Đặt tính nhân, chia",
      stage: "Toán 3 • Phép nhân & Phép chia",
      text: "Thuộc chắc bảng nhân, bảng chia 2–9 giúp tính nhẩm nhanh và chính xác. Khi đặt tính NHÂN với số có một chữ số, nhân lần lượt từ PHẢI sang TRÁI và cộng thêm phần nhớ. Khi đặt tính CHIA, chia lần lượt từ TRÁI sang PHẢI; số tròn trăm chia nhẩm phần trăm trước.",
      example: "7 × 8 = 56; 72 : 9 = 8; 183 × 4 = 732; 700 : 7 = 100 (7 trăm : 7 = 1 trăm)."
    },
    math_word_problem: {
      title: "Giải bài toán có lời văn (1 bước & 2 bước tính)",
      stage: "Toán 3 • Tập 1 & 2 (Giải toán có lời văn)",
      text: "Đọc kĩ đề, xác định 'Bài toán cho biết gì?' và 'Hỏi gì?'. Thêm/nhập thêm/tất cả thường dùng phép CỘNG; bớt/cho/xuất/bán/còn lại dùng phép TRỪ; 'mỗi giỏ/hộp có... hỏi tất cả' dùng phép NHÂN; chia đều dùng phép CHIA. Bài toán 2 bước: tính kết quả bước 1 xong mới thực hiện bước 2.",
      example: "Có 4 giỏ táo, mỗi giỏ 9 quả và dư 8 quả: Bước 1 tính 9 × 4 = 36 (quả); Bước 2 tính 36 + 8 = 44 (quả)."
    },

    // ===== TIẾNG VIỆT 3 (KẾT NỐI TRI THỨC VỚI CUỘC SỐNG) =====
    vn_simile: {
      title: "Biện pháp so sánh trong Tiếng Việt 3",
      stage: "Tiếng Việt 3 • Biện pháp tu từ",
      text: "So sánh là đối chiếu hai sự vật, hoạt động có nét tương đồng với nhau nhằm làm câu văn thêm sinh động, giàu hình ảnh. Thường nhận biết qua các từ so sánh: như, tựa như, giống như, là, bằng, hơn...",
      example: "'Mặt hồ phẳng lặng như chiếc gương lớn' (so sánh Mặt hồ với chiếc gương lớn qua từ 'như')."
    },
    vn_capitalize: {
      title: "Quy tắc viết hoa tên người & tên địa lí Việt Nam",
      stage: "Tiếng Việt 3 • Chính tả & Viết hoa",
      text: "Viết hoa chữ cái đầu câu và viết hoa chữ cái đầu mỗi tiếng trong tên riêng của người, tên tỉnh/thành phố, tên địa danh Việt Nam. Lưu ý: danh từ chung chỉ địa hình (sông, hồ, núi, vịnh, biển, đèo...) viết THƯỜNG, chỉ viết hoa tên riêng đứng sau.",
      example: "Đúng: sông Hồng, hồ Hoàn Kiếm, vịnh Hạ Long, bạn Minh Anh, thành phố Hà Nội."
    },
    vn_spelling: {
      title: "Quy tắc chính tả tiếng Việt lớp 3 (c/k, g/gh, ng/ngh, ch/tr, s/x, l/n, r/d/gi)",
      stage: "Tiếng Việt 3 • Chính tả",
      text: "Ghi nhớ quy tắc bắt buộc: trước các âm e, ê, i (y) viết k, gh, ngh (kể chuyện, ghi chép, nghỉ ngơi); trước các âm còn lại viết c, g, ng. Ngoài ra luyện phân biệt các cặp phụ âm đầu hay nhầm: ch/tr, s/x, l/n, r/d/gi và dấu hỏi/ngã.",
      example: "kéo co (không viết céo co), sân trường (không viết xân), chăm chỉ, rạng rỡ."
    },
    vn_syn_ant: {
      title: "Từ cùng nghĩa (gần nghĩa) & Từ trái nghĩa",
      stage: "Tiếng Việt 3 • Mở rộng vốn từ",
      text: "Từ cùng nghĩa / gần nghĩa là những từ có nghĩa giống nhau hoặc gần giống nhau (dùng thay thế cho câu văn phong phú). Từ trái nghĩa là những từ có nghĩa trái ngược nhau hoàn toàn.",
      example: "Gần nghĩa: chăm chỉ – siêng năng, đoàn kết – gắn bó. Trái nghĩa: gọn gàng – bừa bộn, dũng cảm – nhút nhát."
    },
    vn_proverb: {
      title: "Hiểu nghĩa Tục ngữ & Thành ngữ Việt Nam",
      stage: "Tiếng Việt 3 • Mở rộng vốn từ & Văn hóa",
      text: "Tục ngữ, thành ngữ đúc kết kinh nghiệm sống và bài học đạo đức của ông cha qua hình ảnh ngắn gọn, giàu nghĩa bóng. Khi chọn đáp án, hãy tìm bài học khuyên nhủ sâu xa ẩn sau nghĩa đen của câu.",
      example: "'Có công mài sắt, có ngày nên kim' khuyên ta kiên trì, chăm chỉ rèn luyện ắt sẽ thành công."
    },
    vn_punct: {
      title: "Dấu câu lớp 3 (Dấu chấm, chấm hỏi, chấm than, phẩy, hai chấm, ngoặc kép)",
      stage: "Tiếng Việt 3 • Luyện từ và câu",
      text: "Dấu chấm (.) kết thúc câu kể; dấu chấm hỏi (?) kết thúc câu hỏi; dấu chấm than (!) kết thúc câu cảm, câu khiến. Dấu phẩy (,) ngăn cách các bộ phận liệt kê hoặc trạng ngữ. Dấu hai chấm (:) báo hiệu lời nói trực tiếp hoặc phần liệt kê/giải thích. Dấu ngoặc kép (“ ”) đánh dấu lời nói trực tiếp của nhân vật.",
      example: "Hôm nay lớp mình học môn gì? • Em có bút chì, thước kẻ, tẩy. • Nam gọi: “Bạn ơi, bạn quên hộp bút!”."
    },
    vn_sent_pattern: {
      title: "Kiểu câu Giới thiệu, Nêu hoạt động & Nêu đặc điểm",
      stage: "Tiếng Việt 3 • Mẫu câu cơ bản",
      text: "Câu giới thiệu (Ai/Cái gì là gì?): thường có từ 'là' để giới thiệu người, sự vật. Câu nêu hoạt động (Ai/Con gì làm gì?): nêu việc làm, hành động. Câu nêu đặc điểm (Ai/Cái gì thế nào?): nêu tính chất, màu sắc, hình dáng, trạng thái.",
      example: "Giới thiệu: 'Thầy Nam là giáo viên lớp 3A.' • Hoạt động: 'Các bạn đang xếp hàng.' • Đặc điểm: 'Sân trường rất rộng rãi.'."
    },
    vn_sent_purpose: {
      title: "Phân loại câu theo mục đích nói (Kể, Hỏi, Cảm, Khiến)",
      stage: "Tiếng Việt 3 • Luyện từ và câu",
      text: "Câu kể: kể, tả, nêu thông tin, cuối câu có dấu (.). Câu hỏi: hỏi điều chưa biết, cuối câu có dấu (?). Câu cảm: bộc lộ cảm xúc (ôi, quá, thật...) và dấu (!). Câu khiến: nêu yêu cầu, đề nghị, lời khuyên (hãy, đừng, chớ, nhé...) kết thúc bằng (!) hoặc (.).",
      example: "Kể: 'Trời nắng đẹp.' • Hỏi: 'Cậu học xong chưa?' • Cảm: 'Bánh ngon quá!' • Khiến: 'Em hãy giữ vệ sinh nhé!'."
    },
    vn_word_class: {
      title: "Từ loại lớp 3 (Từ chỉ sự vật, hoạt động, đặc điểm)",
      stage: "Tiếng Việt 3 • Luyện từ và câu",
      text: "Từ chỉ sự vật: gọi tên người, con vật, cây cối, đồ vật, hiện tượng tự nhiên. Từ chỉ hoạt động: chỉ việc làm, vận động của người/vật. Từ chỉ đặc điểm: chỉ màu sắc, hình dáng, kích thước, tính nết, âm thanh, hương vị.",
      example: "Sự vật: bàn học, chú bướm, dòng sông • Hoạt động: gieo hạt, đọc sách, dựng cờ • Đặc điểm: xanh biếc, dịu dàng, gọn gàng."
    },
    vn_connectors: {
      title: "Từ nối chỉ trình tự & Từ nối chỉ nguyên nhân",
      stage: "Tiếng Việt 3 • Liên kết câu",
      text: "Để kể các việc theo đúng thứ tự thời gian, ta dùng các từ nối trình tự: trước tiên, đầu tiên, sau đó, tiếp theo, rồi, cuối cùng. Để nêu nguyên nhân – kết quả, ta dùng cặp từ: vì... nên..., do... nên..., nhờ... mà...",
      example: "Nam nhặt hộp bút, sau đó gọi bạn quay lại. • Vì trời mưa nên trận đấu tạm hoãn."
    },
    vn_writing: {
      title: "Viết lời nhắn, Kể lại sự việc & Viết hướng dẫn",
      stage: "Tiếng Việt 3 • Luyện viết đoạn",
      text: "Một lời nhắn rõ ràng cần nêu đủ người nhận, nội dung cần nhắn, thời gian/địa điểm (nếu có) và tên người nhắn. Khi kể lại sự việc hoặc viết các bước hướng dẫn, cần sắp xếp các ý theo trình tự hợp lí (đầu tiên → tiếp theo → cuối cùng).",
      example: "Lời nhắn: 'Lan ơi, chiều nay 4 giờ chúng mình ôn Toán ở thư viện nhé! – Mai.'."
    },
    vn_reading: {
      title: "Kĩ năng Đọc hiểu văn bản (Tìm chi tiết, trình tự, ý chính & bài học)",
      stage: "Tiếng Việt 3 • Đọc hiểu",
      text: "Đọc kĩ đoạn văn ngay phía trên câu hỏi và gạch chân chi tiết trả lời cho 'Ai?', 'Làm gì?', 'Vì sao?', 'Việc nào trước/sau?'. Để chọn nhan đề hoặc ý chính, hãy tìm nội dung bao quát toàn đoạn chứ không chỉ một chi tiết nhỏ.",
      example: "Gặp câu 'Ý chính của đoạn đọc là gì?', đọc câu mở đầu và câu kết để nắm thông điệp chính của bài."
    }
  };

  function getRelatedKnowledge(q, mod) {
    const rawPrompt = String(q && q.prompt || "");
    if (String(q && q.moduleId || q && q.id || "").startsWith("e-")) {
      const u = window.TIENG_ANH.units.find((x) => String(q.moduleId || q.id).split("-q")[0] === x.id) || window.TIENG_ANH.units[0];
      return { title: `Unit ${u.n}: ${u.title}`, text: u.remember, example: u.mau.map((m) => `${m[0]} ${m[1]}`).join("  "), stageTitle: "Tiếng Anh 3", remember: "", extraTip: "" };
    }
    const prompt = rawPrompt.toLowerCase();
    const isMath = (q && q.subject && q.subject.toLowerCase().includes("toán")) ||
                   (mod && findCourseId(mod.id) === "math") ||
                   (q && q.moduleId && q.moduleId.startsWith("m-")) ||
                   (q && q.moduleTitle === "Tính thuận tiện");

    let key = "";
    if (isMath) {
      if (q.moduleTitle === "Tính thuận tiện" || q.kind === "convenient" || prompt.includes("thuận tiện") || prompt.includes("tính nhanh")) {
        key = "math_convenient";
      } else if (
        prompt.includes("số còn thiếu") ||
        prompt.includes("tìm x") ||
        prompt.includes("thừa số chưa biết") ||
        prompt.includes("số hạng") ||
        prompt.includes("số bị trừ") ||
        /□\s*[+\-−×:]/.test(prompt) ||
        /[+\-−×:]\s*□/.test(prompt)
      ) {
        key = "math_find_x";
      } else if (prompt.includes("la mã")) {
        key = "math_roman";
      } else if (prompt.includes("làm tròn")) {
        key = "math_round";
      } else if (prompt.includes("diện tích") || prompt.includes("cm²")) {
        key = "math_area";
      } else if (
        prompt.includes("chu vi") ||
        prompt.includes("hàng rào") ||
        prompt.includes("viền dây") ||
        prompt.includes("một vòng quanh")
      ) {
        key = "math_perimeter";
      } else if (
        prompt.includes("hình tròn") || prompt.includes("đường tròn") || prompt.includes("đường kính") ||
        prompt.includes("bán kính") || prompt.includes("góc ") || prompt.includes("trung điểm") ||
        prompt.includes("khối ") || prompt.includes("tứ giác") || prompt.includes("tam giác") ||
        prompt.includes("hình vuông") || prompt.includes("hình chữ nhật") || prompt.includes("ê-ke") ||
        prompt.includes("đầu mút") || prompt.includes("đoạn thẳng") || prompt.includes("ba đỉnh")
      ) {
        key = "math_circle_geom";
      } else if (prompt.includes("biểu thức") || prompt.includes("giá trị của")) {
        key = "math_expr";
      } else if (
        prompt.includes("có dư") || prompt.includes("số dư") || prompt.includes("chở tối đa") ||
        prompt.includes("ít nhất bao nhiêu xe") || prompt.includes("nhiều nhất mấy túi") ||
        prompt.includes("nhiều nhất bao nhiêu") || prompt.includes("nhận nhiều nhất") ||
        prompt.includes("đóng được nhiều nhất") || prompt.includes("chia thành các đội")
      ) {
        key = "math_rem";
      } else if (
        prompt.includes("xác suất") || prompt.includes("chắc chắn") || prompt.includes("khả năng") ||
        prompt.includes("thống kê") || prompt.includes("biểu đồ") || prompt.includes("bảng ghi") ||
        prompt.includes("từ bảng trên")
      ) {
        key = "math_prob_stat";
      } else if (
        prompt.includes("đồng hồ") || prompt.includes("giờ kém") || prompt.includes("mấy giờ") ||
        prompt.includes("tháng ") || prompt.includes("lịch") || prompt.includes("tuần") ||
        prompt.includes("phút") || prompt.includes("năm nhuận") || prompt.includes("thứ mấy") ||
        prompt.includes("thứ ba") || prompt.includes("giờ") || prompt.includes("kéo dài") ||
        prompt.includes("kết thúc lúc")
      ) {
        key = "math_clock_cal";
      } else if (prompt.includes("tiền") || prompt.includes("đồng")) {
        key = "math_money";
      } else if (prompt.includes("cấu tạo số") || prompt.includes("giá trị chữ số") || prompt.includes("chữ số") || prompt.includes("số gồm") || prompt.includes("hàng nào")) {
        key = "math_place_value";
      } else if (prompt.includes("gấp ") || (prompt.includes("giảm ") && prompt.includes("lần")) || prompt.includes("1/") || prompt.includes("một phần")) {
        key = "math_fold_part";
      } else if (
        prompt.includes("nhiệt độ") || prompt.includes("nhiệt kế") || prompt.includes("°c") ||
        prompt.includes("km") || prompt.includes("cm") || prompt.includes("mm") || prompt.includes("dm") ||
        prompt.includes("kg") || prompt.includes("ml") || prompt.includes("lít") || prompt.includes("gam") ||
        prompt.includes("đổi đơn vị") || prompt.includes("độ dày") || prompt.includes("milimét") ||
        prompt.includes("xăng-ti-mét") || prompt.includes("ki-lô-gam") ||
        /(^|\s)\d+\s*l(\s|[.,?!]|$)/.test(prompt) ||
        prompt.includes("dung tích") || prompt.includes("cân nặng") || prompt.includes("nặng ")
      ) {
        key = "math_units";
      } else if (prompt.includes("lớn hơn") || prompt.includes("nhỏ hơn") || prompt.includes("lớn nhất") || prompt.includes("bé nhất")) {
        key = "math_compare_num";
      } else if (
        prompt.includes("bài toán lời văn") || prompt.includes("giải toán") ||
        prompt.includes("hỏi ") || prompt.includes("còn lại") || prompt.includes("tất cả") ||
        prompt.includes("quyên góp") || prompt.includes("mỗi giỏ") || prompt.includes("mỗi hộp") ||
        prompt.includes("mỗi túi") || prompt.includes("mỗi khay") || prompt.includes("mỗi thùng") ||
        prompt.includes("mỗi kệ") || prompt.includes("mỗi bàn") || prompt.includes("mỗi trang") ||
        prompt.includes("chia đều") || prompt.includes("xếp đều") || prompt.includes("cửa hàng") ||
        prompt.includes("thư viện") || prompt.includes("nhà kho") || prompt.includes("kho có") ||
        prompt.includes("xưởng làm") || prompt.includes("hai quầy") || prompt.includes("cho bạn") ||
        prompt.includes("nhận thêm") || prompt.includes("tặng thêm")
      ) {
        key = "math_word_problem";
      } else if (prompt.includes("×") || /\d\s*:\s*\d/.test(prompt) || prompt.includes("phép nhân") || prompt.includes("phép chia") || prompt.includes("thương của")) {
        key = "math_mul_div";
      } else {
        key = "math_add_sub";
      }
    } else {
      if (prompt.includes("so sánh")) {
        key = "vn_simile";
      } else if (
        prompt.includes("viết hoa") || prompt.includes("tên riêng") ||
        prompt.includes("địa lí") || prompt.includes("địa danh") ||
        prompt.includes("tên người") || prompt.includes("viết tên đúng")
      ) {
        key = "vn_capitalize";
      } else if (
        prompt.includes("chính tả") || prompt.includes("viết đúng") || prompt.includes("chọn chữ đúng") ||
        prompt.includes("ch/tr") || prompt.includes("s/x") || prompt.includes("l/n") || prompt.includes("r/d")
      ) {
        key = "vn_spelling";
      } else if (prompt.includes("trái nghĩa") || prompt.includes("cùng nghĩa") || prompt.includes("đồng nghĩa") || prompt.includes("gần nghĩa")) {
        key = "vn_syn_ant";
      } else if (prompt.includes("tục ngữ") || prompt.includes("thành ngữ")) {
        key = "vn_proverb";
      } else if (
        prompt.includes("dấu phẩy") || prompt.includes("dấu hai chấm") || prompt.includes("dấu chấm") ||
        prompt.includes("dấu câu") || prompt.includes("dấu ngoặc kép") || prompt.includes("chọn dấu") ||
        prompt.includes("dấu nào")
      ) {
        key = "vn_punct";
      } else if (prompt.includes("từ nối") || prompt.includes("nối hai việc") || prompt.includes("nối các sự việc")) {
        key = "vn_connectors";
      } else if (
        prompt.includes("lời nhắn") || prompt.includes("kể lại sự việc") ||
        prompt.includes("các bước hướng dẫn") || prompt.includes("kể tiếp câu chuyện")
      ) {
        key = "vn_writing";
      } else if (prompt.includes("câu giới thiệu") || prompt.includes("câu nêu hoạt động") || prompt.includes("câu nêu đặc điểm")) {
        key = "vn_sent_pattern";
      } else if (
        prompt.includes("kiểu câu") || prompt.includes("câu kể") || prompt.includes("câu hỏi") ||
        prompt.includes("câu cảm") || prompt.includes("câu khiến") || prompt.includes("câu đề nghị") ||
        prompt.includes("lời khuyên") || prompt.includes("nêu một thông tin")
      ) {
        key = "vn_sent_purpose";
      } else if (
        prompt.includes("từ loại") || prompt.includes("sự vật") || prompt.includes("hoạt động") ||
        prompt.includes("đặc điểm") || prompt.includes("màu sắc") || prompt.includes("âm thanh") ||
        prompt.includes("gợi hình ảnh") || prompt.includes("nêu tình cảm") || prompt.includes("người thân") ||
        prompt.includes("làm việc trong cộng đồng") || prompt.includes("giọng nói") || prompt.includes("sự hợp tác") ||
        prompt.includes("chọn từ phù hợp")
      ) {
        key = "vn_word_class";
      } else {
        key = "vn_reading";
      }
    }

    const item = TOPIC_KNOWLEDGE_BANK[key] || TOPIC_KNOWLEDGE_BANK.math_add_sub;
    return {
      title: item.title,
      text: item.text,
      example: item.example || "",
      stageTitle: item.stage,
      remember: "",
      extraTip: item.extraTip || ""
    };
  }

  function renderQuestionAssist(q, mod, mode, showHint, showKnowledge) {
    const hintText = (q && q.hint) ? q.hint : "Đọc thật kĩ yêu cầu đề bài, gạch chân số liệu hoặc từ khóa quan trọng rồi loại trừ các đáp án chưa phù hợp.";
    const rel = showKnowledge ? getRelatedKnowledge(q, mod) : null;

    return `
      <div class="q-assist-bar">
        <button type="button" class="hint-btn" data-run="hint">${showHint ? "Ẩn gợi ý" : "Gợi ý"}</button>
        <button type="button" class="knowledge-btn" data-run="know">${showKnowledge ? "Ẩn kiến thức" : "Nhắc lại kiến thức"}</button>
      </div>
      ${showHint ? `<div class="hint-panel"><strong>Gợi ý:</strong> ${esc(hintText)}</div>` : ""}
      ${rel ? `
        <div class="knowledge-inline-panel">
          <div class="knowledge-inline-head">
            <strong>📚 ${esc(rel.title)}</strong>
            <span class="knowledge-inline-tag">${esc(rel.stageTitle)}</span>
          </div>
          <div>${formatBoldLead(rel.text)}</div>
          ${rel.example ? `<div class="knowledge-inline-example"><strong>Ví dụ:</strong> ${esc(rel.example)}</div>` : ""}
          ${rel.remember ? `<div class="knowledge-inline-note"><strong>📌 Ghi nhớ chặng:</strong> ${esc(rel.remember)}</div>` : ""}
          ${rel.extraTip ? `<div class="knowledge-inline-note">✨ ${esc(rel.extraTip)}</div>` : ""}
        </div>
      ` : ""}
    `;
  }

  // ==================== TEMPLATES ====================

  function homeTemplate() {
    const prof = currentProfile(), today = localDateKey();
    const dangDo = Boolean(prof.dailySession && prof.dailySession.date === today), xongNay = prof.ngayHoc.includes(today);
    const kyNay = lich.luc().ky, ky = kyHome || kyNay, tiep = changMap.get(lich.nenHoc(monHome, prof.completedModules).id);
    if (nhomAnh === null || Math.floor(nhomAnh / 2) + 1 !== ky) { const u = Number(lich.nenHoc("english", prof.completedModules, ky).id.slice(2)); nhomAnh = Math.floor((u - 1) / 5); }
    return window.TrangChu.ve({
      ky, kyNay, he: lich.luc().pha === "he", tiep, dangDo, xongNay,
      nv: currentChar(), kia: otherChar(), ho: prof, hoKia: otherProfile(), hoCherry: store.profiles.cherry, hoBerry: store.profiles.berry,
      CHARS: CHARACTERS, EXAMS, mon: monHome, chang: changHome, nhomAnh, soTro: MINI_GAMES.length, mods: cacChang(monHome, ky), ten: (m) => TEN_NGAN[m.id] || m.title.replace(/^Unit \d+: /, ""),
      soSai: Object.keys(prof.cauSai).length, tongCau: formatNumberVi(totalQuestionBankCount()), soTruyen: (window.GRADE3_STORIES_LIB || []).length
    });
  }

  // ==================== MÀN LÀM BÀI DÙNG CHUNG ====================
  const RUNS = { lesson: () => quiz, exam: () => examRun, daily: () => dailyRun, sai: () => saiRun };
  const KHEN = ["Đúng rồi, giỏi quá!", "Chính xác!", "Tuyệt vời!", "Em làm tốt lắm!", "Đúng rồi đó!"];
  const DONG_VIEN = ["Không sao, xem lời giải nhé.", "Gần đúng rồi, mình xem lại nhé.", "Sai một câu là học thêm một điều."];
  const NHAC = ["Đọc kĩ đề rồi hãy chọn nhé.", "Mình tin là em làm được.", "Khó quá thì bấm Gợi ý nhé.", "Cứ bình tĩnh nhé."];
  const daXong = (q, run) => (q.kieu ? window.DangBai.xong(q, run) : run.selected >= 0);
  const daDung = (q, run) => (q.kieu ? window.DangBai.dung(q, run) : run.selected === q.answer);
  const chuDe = (q) => String(q.prompt).replace(/^[^:.?!]{3,34}:\s+(?=[A-ZĐÂÊÔƯÁÀẢẠÉÈÍÌÓÒÚÙÝỐỒỔỘỚỜỢỨỪỰẤẦẬẮẰẶẾỀỆ])/, "");

  function traLoiHtml(q, run) {
    if (q.kieu) return window.DangBai.html(q, run) + (run.checked && !daDung(q, run) ? `<p class="dap-an">Đáp án đúng: <b>${esc(q.options[0])}</b></p>` : "");
    return `<div class="answers-grid">${q.options.map((opt, i) => {
      const cls = `answer-btn${run.selected === i ? " selected" : ""}${run.checked && i === q.answer ? " correct" : ""}${run.checked && run.selected === i && i !== q.answer ? " wrong" : ""}`;
      return `<button type="button" class="${cls}" data-run="select" data-answer="${i}" aria-pressed="${run.selected === i}" ${run.checked ? "disabled" : ""}><span class="answer-letter">${"ABCD"[i] || i + 1}</span><span>${esc(opt)}</span></button>`;
    }).join("")}</div>`;
  }

  function playScreen(mode, info) {
    const run = RUNS[mode](), q = run.questions[run.index], total = run.questions.length, ch = currentChar(), thi = Boolean(run.mock);
    const ok = run.checked && daDung(q, run), mod = findModuleById(q.moduleId), pct = Math.round(((run.index + (run.checked ? 1 : 0)) / total) * 100);
    const noi = run.checked ? (ok ? KHEN : DONG_VIEN)[run.index % (ok ? 5 : 3)] : thi ? "Thi thử: em làm hết rồi nộp bài nhé." : NHAC[run.index % 4];
    const cuoi = run.index === total - 1, de = chuDe(q);
    return `<div class="choi ${run.checked ? (ok ? "vui" : "nhac") : ""}">
      <header class="choi-dau"><button type="button" class="lui" data-action="back-home">← Về vườn</button><h1>${esc(info.ten)}</h1>${nhac.buttonHtml()}${thi ? `<span class="dong-ho-thi" id="dongHoThi">${thoiGianCon()}</span>` : info.doi ? `<button type="button" class="btn-secondary nho" data-action="${info.doi}">Đổi bộ câu</button>` : ""}</header>
      <div class="choi-vach"><div class="vach"><i style="width:${pct}%"></i></div><span>Câu ${run.index + 1}/${total}</span>${q.vai && q.vai !== "tron" ? `<span class="lh-vai">${q.vai === "on" ? "Ôn lại câu cũ" : "Câu khó hôm nay"}</span>` : ""}</div>
      <div class="choi-luoi"><aside class="ban-be"><p class="bong-noi" aria-live="polite">${noi}</p><img src="${ch.dung}" alt="${ch.name}">${thi ? "" : `<p class="dung-dem">Đúng <b>${run.score}</b> câu</p>`}</aside>
      <section class="question-card"><p class="q-mon">${esc(q.subject || info.mon || "")}${q.moduleTitle ? " · " + esc(q.moduleTitle) : ""}${q.level ? " · " + esc(q.level) : ""}</p>
        ${q.context ? `<div class="reading-box">${esc(q.context)}</div>` : ""}
        <div class="q-de"><h2>${esc(de)}</h2>${q.anh ? (q.nghe ? "" : q.context ? `<button type="button" class="nghe co-chu" data-en="${esc(q.context)}">${window.BieuTuong.ve("loa")}<span>Nghe đoạn đọc</span></button>` : "") : window.DocTo.nut((q.context ? q.context + " " : "") + de + (q.kieu ? "" : ". " + q.options.map((o, i) => "ABCD"[i] + ", " + o).join(". ")))}</div>
        ${q.nghiaCau ? `<p class="nghia-cau">${esc(q.nghiaCau)}</p>` : ""}
        ${q.nghe ? `<div class="nghe-to"><button type="button" class="loa-to" data-en="${esc(q.nghe)}" aria-label="Nghe">${window.BieuTuong.ve("loa")}</button><button type="button" class="nghe co-chu" data-en="${esc(q.nghe)}" data-cham="1">${window.BieuTuong.ve("loa")}<span>Chậm</span></button></div>${window.DocTo.coAnh() ? "" : `<p class="ta-bao">Máy chưa có giọng đọc tiếng Anh. Nhờ bố mẹ đọc giúp: <b lang="en">${esc(q.nghe)}</b></p>`}` : ""}
        ${q.fig ? `<figure class="hv-khung">${window.HinhVe.ve(q.fig)}</figure>` : ""}
        ${traLoiHtml(q, run)}
        ${run.checked ? `<div class="feedback-box ${ok ? "good" : "try"}" role="status"><h3>${ok ? "Đúng rồi!" : "Mình xem lại nhé"}</h3><p>${esc(q.explanation)}</p>${q.tuAnh ? `<button type="button" class="nghe co-chu" data-en="${esc(q.tuAnh)}">${window.BieuTuong.ve("loa")}<span>Nghe lại</span></button>` : ""}</div>` : ""}
        ${thi ? "" : renderQuestionAssist(q, mod, mode, run.hint, run.showKnowledge)}
        <div class="answer-actions">${thi ? `${run.index ? '<button type="button" class="btn-secondary" data-run="prev">← Câu trước</button>' : ""}${cuoi ? "" : '<button type="button" class="btn-primary" data-run="jump-next">Câu tiếp →</button>'}<button type="button" class="${cuoi ? "btn-primary" : "btn-secondary"}" data-run="submit">Nộp bài</button>` : run.checked ? `<button type="button" class="btn-primary to" data-run="next">${cuoi ? "Xem kết quả" : "Câu tiếp theo →"}</button>` : `<button type="button" class="btn-primary to" data-run="check" ${daXong(q, run) ? "" : "disabled"}>Kiểm tra</button>`}</div>
        ${thi ? `<div class="thi-o" role="group" aria-label="Các câu trong đề">${run.questions.map((x, i) => `<button type="button" data-run="jump" data-i="${i}" class="${i === run.index ? "day" : ""} ${(i === run.index ? daXong(x, run) : run.luu[i] && daXong(x, run.luu[i])) ? "roi" : ""}">${i + 1}</button>`).join("")}</div>` : ""}
      </section></div></div>`;
  }

  // Bài trên lịch của một câu: câu chu vi, diện tích thuộc chặng tách riêng ở học kì II; câu tính nhanh không thuộc bài nào.
  const baiCua = ({ q, m }) => (tinhNhanh.has(q.id) ? "khac" : m.id === "m-shapes" && lich.kyCua(KH.tuanCau(q, m)) === 2 ? "m-shapes@2" : m.id);
  // Ghi nhận một câu trả lời: tổng số câu và sổ câu sai. Câu sai hẹn quay lại sau 1, 3, 7, 21 ngày; đúng đủ bốn lần thì rời sổ.
  function ghiCau(q, ok) {
    const prof = currentProfile();
    prof.totalAnswered += 1;
    if (ok) prof.totalCorrect += 1;
    const o = traCau.get(q.id); window.BaoCao.ghi(prof.nhatKy, o ? baiCua(o) : "khac", ok);
    if (!o) return;
    const c = prof.cauSai[q.id];
    if (!ok) prof.cauSai[q.id] = { n: (c ? c.n : 0) + 1, dung: 0, t: Date.now(), ...lich.hen({}, false) };
    else if (c) { const h = lich.hen(c, true); if (h) Object.assign(c, h); else delete prof.cauSai[q.id]; }
    const ids = Object.keys(prof.cauSai);
    if (ids.length > 200) ids.sort((a, b) => prof.cauSai[a].t - prof.cauSai[b].t).slice(0, ids.length - 200).forEach((id) => delete prof.cauSai[id]);
  }

  function thoiGianCon() {
    const s = Math.max(0, Math.round((examRun.hetGio - Date.now()) / 1000));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }
  function chamGio() {
    clearInterval(thiHen);
    thiHen = setInterval(() => {
      if (screen !== "exam" || !examRun.mock || examRun.finished) { clearInterval(thiHen); return; }
      const el = document.getElementById("dongHoThi");
      if (el) { el.textContent = thoiGianCon(); el.classList.toggle("gap", examRun.hetGio - Date.now() < 300000); }
      if (Date.now() >= examRun.hetGio) { clearInterval(thiHen); closeConfirm(); showToast("Hết giờ rồi, mình chấm bài nhé!"); nopBai(); }
    }, 1000);
  }
  const giuCau = (run) => { run.luu[run.index] = { selected: run.selected, gia: run.gia, choCau: run.choCau }; };
  function sangCau(run, i) { giuCau(run); const x = run.luu[i] || {}; run.index = i; run.selected = x.selected ?? -1; run.gia = x.gia; run.choCau = x.choCau; }
  function nopBai() {
    const run = examRun;
    giuCau(run);
    run.sai = [];
    run.score = 0;
    run.questions.forEach((q, i) => {
      const x = run.luu[i] || { selected: -1 }, lam = daXong(q, x), ok = lam && daDung(q, x);
      if (lam) ghiCau(q, ok);
      if (ok) run.score += 1;
      else run.sai.push({ q, tra: !lam ? "Em chưa làm câu này" : q.kieu ? window.DangBai.traLoi(q, x) : q.options[x.selected] });
    });
    finishExam();
  }

  // ==================== SỔ CÂU SAI ====================
  const tuanCua = (id) => { const { q, m } = traCau.get(id); return KH.tuanCau(q, m); };
  const cungKy = (id) => lich.luc().pha === "he" || lich.kyCua(tuanCua(id)) === lich.luc().ky;
  function causaiTemplate() {
    const so = Object.entries(currentProfile().cauSai).filter(([id]) => traCau.has(id)).sort((a, b) => lich.denHen(b[1]) - lich.denHen(a[1]) || b[1].t - a[1].t);
    const nay = so.filter(([id]) => cungKy(id)), khac = so.filter(([id]) => !cungKy(id)), t = lich.luc();
    const the = ([id, v]) => { const { q, m } = traCau.get(id); return `<details><summary><span><b>${esc(chuDe(q))}</b><small>${esc(m.title)}, sai ${v.n} lần. ${lich.chuHen(v)}</small></span></summary>${q.context ? `<p class="reading-box">${esc(q.context)}</p>` : ""}${q.fig ? `<figure class="hv-khung">${window.HinhVe.ve(q.fig)}</figure>` : ""}<p>Đáp án: <b>${esc(q.options[q.answer])}</b></p><p>${esc(q.explanation)}</p></details>`; };
    const nhom = (ten, ds) => ds.length ? `<h2 class="nhom-ten">${ten}</h2><div class="sai-ds">${ds.slice(0, 60).map(the).join("")}</div>` : "";
    return `<section class="hl"><header class="hl-dau"><div><h1>Sổ câu sai của ${currentChar().name}</h1><p>${so.length ? `Có ${so.length} câu. Câu sai quay lại sau 1, 3, 7 rồi 21 ngày. Đúng cả bốn lần là em nhớ chắc rồi.` : "Câu nào em làm sai sẽ tự vào đây để ôn lại."}</p></div>${nay.length ? `<button type="button" class="btn-primary to" data-action="start-sai">Sửa ${Math.min(10, nay.length)} câu</button>` : ""}</header>
      ${so.length ? nhom(t.pha === "he" ? "Cả năm học" : lich.tenKy(t.ky), nay) + nhom(`${lich.tenKy(t.ky === 1 ? 2 : 1)} (${t.ky === 1 ? "chưa học tới" : "đã học xong"})`, khac) : `<div class="trong"><img src="${currentChar().dung}" alt=""><p>Sổ đang trống. Em luyện một chặng rồi quay lại đây nhé.</p><button type="button" class="btn-primary" data-action="start-daily">Bài hôm nay</button></div>`}</section>`;
  }
  function batDauSai() {
    const prof = currentProfile();
    const ids = shuffled(Object.keys(prof.cauSai).filter((id) => traCau.has(id) && cungKy(id))).sort((a, b) => lich.denHen(prof.cauSai[b]) - lich.denHen(prof.cauSai[a]) || prof.cauSai[b].n - prof.cauSai[a].n).slice(0, 10);
    if (!ids.length) { screen = "causai"; render(); return; }
    saiRun = { index: 0, selected: -1, checked: false, score: 0, hint: false, showKnowledge: false, finished: false, questions: chiaDeu(ids.map((id) => { const { q, m, c } = traCau.get(id); return shuffleQuestionOptions({ ...q, moduleId: m.id, moduleTitle: m.title, subject: c.title + " 3" }); })) };
    screen = "sai";
    render();
  }
  function saiTemplate() {
    if (!saiRun.questions.length) return causaiTemplate();
    if (!saiRun.finished) return playScreen("sai", { ten: "Sửa câu sai" });
    const con = Object.keys(currentProfile().cauSai).filter((id) => traCau.has(id) && cungKy(id)).length;
    return `<section class="result-card"><img class="result-avatar" src="${currentChar().image}" alt=""><h2>${saiRun.score === saiRun.questions.length ? "Sửa đúng hết rồi!" : "Em đã sửa xong lượt này"}</h2><div class="result-score-big">${saiRun.score} / ${saiRun.questions.length}</div><p>${con ? `Trong sổ còn ${con} câu của kì này. Câu làm đúng sẽ quay lại sau vài ngày để em nhớ lâu.` : "Sổ câu sai đã trống. Giỏi quá!"}</p><div class="result-actions">${con ? '<button type="button" class="btn-primary" data-action="start-sai">Sửa tiếp</button>' : ""}<button type="button" class="btn-secondary" data-nav="causai">Xem sổ câu sai</button><button type="button" class="btn-secondary" data-action="back-home">Về vườn</button></div></section>`;
  }

  // Hai bé cùng góp sao dựng công viên chung (viec-chung.js).
  const haiBe = () => ["cherry", "berry"].map((id) => ({ id, ten: CHARACTERS[id].name, so: store.profiles[id].nhatKy }));
  const gopChung = (sao, kieu, id) => window.ViecChung.sauBai(haiBe(), sao, currentChar().name, otherChar().name, [kieu, id]);

  function lessonTemplate() {
    const mod = currentModule();
    if (!mod || !quiz.questions.length) { screen = "home"; return homeTemplate(); }
    if (quiz.finished) return moduleResultTemplate(mod);
    return playScreen("lesson", { ten: mod.title, mon: courses[findCourseId(mod.id)].title + " 3", doi: "refresh-module" });
  }

  function moduleResultTemplate(mod) {
    const ch = currentChar();
    const prof = currentProfile();
    const total = quiz.questions.length;
    const pct = Math.round((quiz.score / total) * 100);
    const passed = pct >= 70;
    const draft = prof.writingDrafts[mod.id] || "";
    const writingHtml = mod.writing ? `
      <section class="writing-card">
        <p class="eyebrow">✍️ THỬ THÁCH VIẾT ĐOẠN VĂN (${ch.name.toUpperCase()})</p>
        <h3 style="font-family:var(--font-display);margin:4px 0;">${esc(mod.writing.prompt)}</h3>
        <textarea class="writing-input" id="writingDraftInput" data-module-id="${mod.id}" rows="3" placeholder="Em gõ đoạn văn của mình vào đây (tự động lưu cho ${ch.name})…">${esc(draft)}</textarea>
        <details class="writing-model">
          <summary>📖 Xem bài mẫu và tiêu chí tự chấm</summary>
          <p style="margin:8px 0;">${esc(mod.writing.model)}</p>
          <ul>${mod.writing.checklist.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
        </details>
      </section>
    ` : "";

    return `
      <section class="result-card">
        <img class="result-avatar" src="${ch.image}" alt="${ch.name}">
        <p class="eyebrow">HOÀN TẤT CHẶNG • ${ch.name.toUpperCase()}</p>
        <h2>${passed ? "Xuất sắc! " + ch.name + " đã vượt qua chặng!" : ch.name + " đã cố gắng rất tốt!"}</h2>
        <div class="result-score-big">${quiz.score} / ${total} (${pct}%)</div>
        <p style="color:var(--muted);font-weight:700;">
          ${quiz.rewardStars ? `⭐ Nhận thêm +${quiz.rewardStars} sao thưởng!` : passed ? "Chặng này đã hoàn thành xuất sắc!" : `Đạt từ 70% (${Math.ceil(total * 0.7)}/${total} câu) để đánh dấu hoàn thành chặng nhé!`}
        </p>
        ${gopChung(quiz.rewardStars, "module", mod.id)}
        <div class="result-actions">
          <button type="button" class="btn-primary" data-action="retry-module">Luyện 20 câu mới</button>
          <button type="button" class="btn-secondary" data-nav="chung">Vào công viên</button>
          <button type="button" class="btn-secondary" data-action="back-home">Về vườn</button>
        </div>
      </section>
      ${writingHtml}
    `;
  }

  function examQuestions(exam) {
    const prof = currentProfile();
    if (exam.id === "convenient") {
      const pool = window.CONVENIENT_MATH.map((q) => ({
        ...q,
        subject: "Toán 3",
        moduleTitle: "Tính thuận tiện",
        moduleRemember: "Nhóm các cặp số có chữ số hàng đơn vị cộng lại bằng 10 để tạo số tròn chục, tròn trăm rồi tính nhẩm."
      }));
      const picked = pickFreshQuestions(pool, exam.count, prof.examSeen, exam.id);
      saveState();
      return picked;
    }
    const perSubject = exam.mon ? exam.count : Math.floor(exam.count / 2);
    const out = [];
    for (const cId of exam.mon ? [exam.mon] : ["math", "vietnamese"]) {
      const pool = courses[cId].modules.flatMap((m) => {
        return m.questions.filter((q) => { const t = KH.tuanCau(q, m); return t >= exam.tuan[0] && t <= exam.tuan[1]; }).map((q) => ({
          ...q,
          moduleId: m.id,
          moduleRemember: m.remember,
          subject: courses[cId].title + " 3",
          moduleTitle: m.title,
          context: q.context || ""
        }));
      });
      out.push(...pickFreshQuestions(pool, perSubject, prof.examSeen, `${exam.id}:${cId}`));
    }
    saveState();
    return shuffled(out);
  }

  function examTemplate() {
    const exam = EXAMS.find((e) => e.id === examRun.examId);
    if (!exam) { screen = "home"; return homeTemplate(); }
    if (examRun.finished) {
      const ch = currentChar();
      const total = examRun.questions.length;
      const pct = Math.round((examRun.score / total) * 100);
      return `
        <section class="result-card">
          <img class="result-avatar" src="${ch.image}" alt="${ch.name}">
          <p class="eyebrow">${exam.icon} ${esc(exam.title.toUpperCase())}</p>
          <h2>${pct >= 80 ? "Tuyệt đỉnh! " + ch.name + " làm bài quá giỏi!" : ch.name + " đã hoàn thành bài kiểm tra!"}</h2>
          <div class="result-score-big">${examRun.score} / ${total} (${pct}%)</div>
          <p style="color:var(--muted);font-weight:700;">${examRun.stars ? `⭐ Nhận thưởng +${examRun.stars} sao!` : "Kết quả đã được lưu."}</p>
          ${examRun.mock ? `<section class="xem-lai"><h3>${examRun.sai.length ? "Xem lại câu chưa đúng" : "Không sai câu nào!"}</h3>${examRun.sai.map((x) => `<details><summary>${esc(chuDe(x.q))}</summary>${x.q.context ? `<p class="reading-box">${esc(x.q.context)}</p>` : ""}${x.q.fig ? `<figure class="hv-khung">${window.HinhVe.ve(x.q.fig)}</figure>` : ""}<p>Em trả lời: ${esc(x.tra)}</p><p>Đáp án: <b>${esc(x.q.options[x.q.answer])}</b></p><p>${esc(x.q.explanation)}</p></details>`).join("")}</section>` : ""}
          ${gopChung(examRun.stars, "exam", exam.id)}
          <div class="result-actions">
            <button type="button" class="btn-primary" data-action="retry-exam">Làm đề mới</button>
            <button type="button" class="btn-secondary" data-nav="chung">Vào công viên</button>
            <button type="button" class="btn-secondary" data-action="back-home">Về vườn</button>
          </div>
        </section>
      `;
    }
    return playScreen("exam", { ten: exam.title, doi: "refresh-exam" });
  }

  function dailyTemplate() {
    const ch = currentChar();
    const prof = currentProfile();
    if (dailyRun.finished) {
      const tong = dailyRun.questions.length;
      return `
        <section class="result-card">
          <img class="result-avatar" src="${ch.image}" alt="${ch.name}">
          <p class="eyebrow">☀️ BÀI HÔM NAY • ${ch.name.toUpperCase()}</p>
          <h2>${dailyRun.score >= 8 ? "Tuyệt vời! " + ch.name + " tỏa sáng hôm nay!" : "Hoàn thành mục tiêu hôm nay!"}</h2>
          <div class="result-score-big">${dailyRun.score} / ${tong}</div>
          <p style="color:var(--muted);font-weight:700;">Hôm nay thế là đủ rồi, mai gặp lại nhé! Chuỗi của em: <strong>${lich.chuoi(prof.ngayHoc).dem} ngày</strong>${dailyRun.stars ? `, nhận ${dailyRun.stars} sao` : ""}.</p>
          ${gopChung(dailyRun.stars, "daily", "today")}
          <div class="result-actions">
            <button type="button" class="btn-primary" data-nav="truyenky">${window.PhieuLuu.truyen(prof.phieuLuu, prof.ngayHoc).moi ? "Đọc đoạn mới" : "Đọc truyện"}</button>
            <button type="button" class="btn-secondary" data-nav="khuvuon">Xem cây lớn</button>
            <button type="button" class="btn-secondary" data-action="back-home">Về vườn</button>
          </div>
        </section>
      `;
    }
    return playScreen("daily", { ten: "Bài hôm nay" });
  }

  // ==================== COMPARISON DASHBOARD ====================
  function compareTemplate() {
    const cProf = store.profiles.cherry;
    const bProf = store.profiles.berry;
    const cAcc = accuracyOf(cProf);
    const bAcc = accuracyOf(bProf);
    const maxStars = Math.max(10, cProf.stars, bProf.stars);

    const cMathDone = cacChang("math").filter((m) => cProf.completedModules.includes(m.id)).length;
    const bMathDone = cacChang("math").filter((m) => bProf.completedModules.includes(m.id)).length;
    const cVietDone = courses.vietnamese.modules.filter((m) => cProf.completedModules.includes(m.id)).length;
    const bVietDone = courses.vietnamese.modules.filter((m) => bProf.completedModules.includes(m.id)).length;
    const cExamDone = Object.keys(cProf.examScores).length;
    const bExamDone = Object.keys(bProf.examScores).length;

    const rows = [];
    if (compareFilter === "all" || compareFilter === "math") {
      cacChang("math").forEach((m) => {
        const cs = cProf.bestScores[m.id];
        const bs = bProf.bestScores[m.id];
        rows.push({
          cat: "Toán 3",
          label: `${m.icon} ${m.title}`,
          cVal: cs ? cs.score : null,
          bVal: bs ? bs.score : null,
          cTotal: cs ? (cs.total || MODULE_RUN_COUNT) : MODULE_RUN_COUNT,
          bTotal: bs ? (bs.total || MODULE_RUN_COUNT) : MODULE_RUN_COUNT,
          unit: "",
          actionType: "module",
          actionId: m.id
        });
      });
    }
    if (compareFilter === "all" || compareFilter === "english") {
      courses.english.modules.forEach((m) => {
        const cs = cProf.bestScores[m.id], bs = bProf.bestScores[m.id];
        if (compareFilter === "all" && !cs && !bs) return;
        rows.push({ cat: "Tiếng Anh 3", label: m.title, cVal: cs ? cs.score : null, bVal: bs ? bs.score : null, cTotal: cs ? cs.total : MODULE_RUN_COUNT, bTotal: bs ? bs.total : MODULE_RUN_COUNT, unit: "", actionType: "module", actionId: m.id });
      });
    }
    if (compareFilter === "all" || compareFilter === "vietnamese") {
      courses.vietnamese.modules.forEach((m) => {
        const cs = cProf.bestScores[m.id];
        const bs = bProf.bestScores[m.id];
        rows.push({
          cat: "Tiếng Việt 3",
          label: `${m.icon} ${m.title}`,
          cVal: cs ? cs.score : null,
          bVal: bs ? bs.score : null,
          cTotal: cs ? (cs.total || MODULE_RUN_COUNT) : MODULE_RUN_COUNT,
          bTotal: bs ? (bs.total || MODULE_RUN_COUNT) : MODULE_RUN_COUNT,
          unit: "",
          actionType: "module",
          actionId: m.id
        });
      });
    }
    if (compareFilter === "all" || compareFilter === "exams") {
      EXAMS.forEach((ex) => {
        const cs = cProf.examScores[ex.id];
        const bs = bProf.examScores[ex.id];
        rows.push({
          cat: "Đề tổng hợp",
          label: `${ex.icon} ${ex.title}`,
          cVal: cs ? cs.score : null,
          bVal: bs ? bs.score : null,
          cTotal: cs ? (cs.total || ex.count) : ex.count,
          bTotal: bs ? (bs.total || ex.count) : ex.count,
          unit: "",
          actionType: "exam",
          actionId: ex.id
        });
      });
    }
    if (compareFilter === "all" || compareFilter === "games") {
      MINI_GAMES.forEach((g) => {
        const gTot = g.id === "math-race" ? null : (g.id === "word-hunter" ? 12 : 10);
        rows.push({
          cat: "Trò chơi",
          label: `${g.icon} ${g.title}`,
          cVal: cProf.gameBestScores[g.id]?.score ?? null,
          bVal: bProf.gameBestScores[g.id]?.score ?? null,
          cTotal: gTot,
          bTotal: gTot,
          unit: g.id === "math-race" ? " điểm" : "",
          actionType: "game",
          actionId: g.id
        });
      });
    }

    const tableRowsHtml = rows.map((r) => {
      const fmt = (v, t) => v === null ? "—" : (t ? `${v}/${t}` : `${v}${r.unit}`);
      return `
        <tr>
          <td><strong>${esc(r.label)}</strong><br><small style="color:var(--muted);">${esc(r.cat)}</small></td>
          <td class="c-cherry" style="font-weight:800;">${fmt(r.cVal, r.cTotal)}</td>
          <td class="c-berry" style="font-weight:800;">${fmt(r.bVal, r.bTotal)}</td>
          <td><button type="button" class="btn-secondary" style="padding:5px 10px;font-size:13px;" data-jump-type="${r.actionType}" data-jump-id="${r.actionId}">Làm bài</button></td>
        </tr>
      `;
    }).join("");

    const combinedHistory = [...cProf.history, ...bProf.history]
      .sort((a, b) => (b.at || "").localeCompare(a.at || ""))
      .slice(0, 12);

    const historyHtml = combinedHistory.length ? combinedHistory.map((h) => {
      const ch = CHARACTERS[h.charId] || CHARACTERS.cherry;
      return `
        <div class="history-item">
          <div>
            <strong class="${ch.colorClass}">${ch.emoji} ${ch.name}</strong> vừa hoàn thành <strong>${esc(h.label)}</strong>
            <small style="display:block;color:var(--muted);">${formatTimeShort(h.at)}</small>
          </div>
          <div style="text-align:right;font-weight:800;">
            <span>${h.total ? `${h.score}/${h.total}` : `${h.score} điểm`}</span>
            ${h.starsEarned ? `<small style="display:block;color:#d97706;">+${h.starsEarned}⭐</small>` : ""}
          </div>
        </div>
      `;
    }).join("") : '<p style="color:var(--muted);text-align:center;padding:16px;">Chưa có lượt nào. Cherry và Berry chọn một chặng hoặc trò chơi để bắt đầu nhé!</p>';

    return `
      <section class="compare-hero">
        <div style="text-align:center;margin-bottom:16px;">
          <h1 style="font-family:var(--font-display);font-size:30px;margin:4px 0;">Bảng điểm của Cherry và Berry</h1>
          <p>Mỗi bé mạnh một phần khác nhau. Bảng này để xem bài nào hai bé có thể chỉ cho nhau.</p>
        </div>
        <div class="compare-arena">
          <div class="compare-player cherry">
            <img src="${CHARACTERS.cherry.image}" alt="Cherry">
            <h3 class="c-cherry">Cherry</h3>
            <div class="compare-metrics">
              <div class="metric-box"><strong class="c-cherry">⭐ ${cProf.stars}</strong><small>Tổng số sao</small></div>
              <div class="metric-box"><strong>${cProf.completedModules.filter((id) => changMap.has(id)).length}/${changMap.size}</strong><small>Chặng hoàn thành</small></div>
              <div class="metric-box"><strong>${cAcc}%</strong><small>Độ chính xác</small></div>
              <div class="metric-box"><strong>${lich.chuoi(cProf.ngayHoc).dem} ngày</strong><small>Chuỗi luyện</small></div>
            </div>
            <button type="button" class="btn-primary" style="margin-top:12px;width:100%;background:var(--cherry);box-shadow:0 4px 0 var(--cherry-dark);" data-character="cherry">Chọn vai Cherry</button>
          </div>

          <div class="compare-player berry">
            <img src="${CHARACTERS.berry.image}" alt="Berry">
            <h3 class="c-berry">Berry</h3>
            <div class="compare-metrics">
              <div class="metric-box"><strong class="c-berry">⭐ ${bProf.stars}</strong><small>Tổng số sao</small></div>
              <div class="metric-box"><strong>${bProf.completedModules.filter((id) => changMap.has(id)).length}/${changMap.size}</strong><small>Chặng hoàn thành</small></div>
              <div class="metric-box"><strong>${bAcc}%</strong><small>Độ chính xác</small></div>
              <div class="metric-box"><strong>${lich.chuoi(bProf.ngayHoc).dem} ngày</strong><small>Chuỗi luyện</small></div>
            </div>
            <button type="button" class="btn-primary" style="margin-top:12px;width:100%;background:var(--berry);box-shadow:0 4px 0 var(--berry-dark);" data-character="berry">Chọn vai Berry</button>
          </div>
        </div>
      </section>

      <section class="bar-compare-list">
        <h3 style="font-family:var(--font-display);margin:0;">Đã học tới đâu</h3>
        ${[
          { name: "⭐ Tổng số sao", c: cProf.stars, b: bProf.stars, max: maxStars, suffix: " sao" },
          { name: "🧮 Toán lớp 3 (9 chặng)", c: cMathDone, b: bMathDone, max: 9, suffix: "/9" },
          { name: "📖 Tiếng Việt lớp 3 (8 chặng)", c: cVietDone, b: bVietDone, max: 8, suffix: "/8" },
          { name: "🔤 Tiếng Anh lớp 3 (20 Unit)", c: courses.english.modules.filter((m) => cProf.completedModules.includes(m.id)).length, b: courses.english.modules.filter((m) => bProf.completedModules.includes(m.id)).length, max: 20, suffix: "/20" },
          { name: `📝 Đề ôn và kiểm tra (${EXAMS.length} đề)`, c: cExamDone, b: bExamDone, max: EXAMS.length, suffix: `/${EXAMS.length}` }
        ].map((row) => `
          <div>
            <div class="bar-row-head">
              <span>${row.name}</span>
              <span><span class="c-cherry">Cherry ${row.c}${row.suffix}</span> · <span class="c-berry">Berry ${row.b}${row.suffix}</span></span>
            </div>
            <div class="dual-bar">
              <div class="bar-track"><div class="bar-fill-cherry" style="width:${Math.round((row.c / row.max) * 100)}%"></div></div>
              <div class="bar-track"><div class="bar-fill-berry" style="width:${Math.round((row.b / row.max) * 100)}%"></div></div>
            </div>
          </div>
        `).join("")}
      </section>

      <div class="section-heading">
        <div>
          <h2>Điểm cao nhất từng bài</h2>
        </div>
        <button type="button" class="btn-secondary" data-action="reset-scores" style="font-size:13.5px;">Xóa điểm, học lại từ đầu</button>
      </div>

      <div class="filter-pills">
        ${[
          ["all", "Tất cả"],
          ["math", "🧮 Toán 3"],
          ["vietnamese", "📖 Tiếng Việt 3"],
          ["english", "🔤 Tiếng Anh 3"],
          ["exams", "📝 Đề tổng hợp"],
          ["games", "🎮 Trò chơi"]
        ].map(([k, lbl]) => `<button type="button" class="filter-pill ${compareFilter === k ? "active" : ""}" data-compare-filter="${k}">${lbl}</button>`).join("")}
      </div>

      <div class="compare-table-wrap">
        <table class="compare-table">
          <thead>
            <tr>
              <th>Thử thách</th>
              <th>Cherry</th>
              <th>Berry</th>
              <th></th>
            </tr>
          </thead>
          <tbody>${tableRowsHtml}</tbody>
        </table>
      </div>

      <div class="section-heading">
        <div><h2>Các lượt gần đây</h2></div>
      </div>
      <div class="history-list">${historyHtml}</div>
      <button type="button" class="btn-secondary" data-nav="chung" style="margin-top:18px;">Quay lại công viên</button>
    `;
  }

  // ==================== KNOWLEDGE SUMMARY BY STAGE (WITH CONCRETE EXAMPLES) ====================
  function knowledgeTemplate() {
    const stage = funData.knowledgeStages.find((s) => s.id === selectedStage) || funData.knowledgeStages[0];
    const ch = currentChar();
    return `
      <section class="section-heading" style="margin-top:4px;">
        <div>
          <p class="eyebrow">TỔNG HỢP KIẾN THỨC CHI TIẾT &amp; VÍ DỤ MINH HỌA • KẾT NỐI TRI THỨC</p>
          <h2>Kiến thức Toán &amp; Tiếng Việt theo từng giai đoạn</h2>
        </div>
        <span class="pill-stat">${ch.emoji} ${ch.name} đang ôn tập</span>
      </section>

      <div class="stage-tabs" role="tablist">
        ${funData.knowledgeStages.map((s) => `
          <button type="button" role="tab" aria-selected="${s.id === stage.id}" class="stage-tab ${s.id === stage.id ? "active" : ""}" data-stage="${s.id}">
            <span>${s.icon}</span>
            ${esc(s.title.replace(/^Giai đoạn \d+:\s*/, ""))}
          </button>
        `).join("")}
      </div>

      <div class="stage-banner">
        <div>
          <p class="eyebrow">${stage.icon} ${esc(stage.title.toUpperCase())}</p>
          <h3 style="font-family:var(--font-display);font-size:23px;margin:2px 0 4px;">${esc(stage.subtitle)}</h3>
        </div>
        <button type="button" class="btn-primary" data-exam="${stage.examId}">📝 Luyện đề giai đoạn này →</button>
      </div>

      <div class="stage-grid">
        <article class="knowledge-card math">
          <h3>🧮 Toán lớp 3</h3>
          <ul class="knowledge-list">
            ${stage.math.map((item) => `
              <li>
                <div><strong class="lead-bold">${esc(item.lead)}</strong> ${esc(item.text)}</div>
                ${item.example ? `<div class="knowledge-example"><strong>Ví dụ:</strong> ${esc(item.example)}</div>` : ""}
              </li>
            `).join("")}
          </ul>
        </article>

        <article class="knowledge-card vietnamese">
          <h3>📖 Tiếng Việt lớp 3</h3>
          <ul class="knowledge-list">
            ${stage.vietnamese.map((item) => `
              <li>
                <div><strong class="lead-bold">${esc(item.lead)}</strong> ${esc(item.text)}</div>
                ${item.example ? `<div class="knowledge-example"><strong>Ví dụ:</strong> ${esc(item.example)}</div>` : ""}
              </li>
            `).join("")}
          </ul>
        </article>
      </div>
    `;
  }

  // ==================== CUSTOMIZABLE UNIT CONVERTER ====================
  function formatDecimalVi(num) {
    if (!Number.isFinite(num)) return "0";
    const rounded = Math.round(num * 1000000) / 1000000;
    const parts = String(rounded).split(".");
    const intPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return parts.length > 1 ? `${intPart},${parts[1]}` : intPart;
  }

  function computeConversion() {
    const cfg = CONVERTER_UNITS[converterState.cat] || CONVERTER_UNITS.length;
    const fromU = cfg.units.find((u) => u.key === converterState.from) || cfg.units[0];
    const fromU2 = cfg.units.find((u) => u.key === converterState.from2) || cfg.units[cfg.units.length - 1];
    const toU = cfg.units.find((u) => u.key === converterState.to) || cfg.units[cfg.units.length - 1];
    const c1 = String(converterState.val ?? "").trim().replace(",", ".");
    const c2 = String(converterState.val2 ?? "").trim().replace(",", ".");
    const n1 = c1 === "" ? 0 : Number(c1);
    const n2 = c2 === "" ? 0 : Number(c2);
    if ((c1 === "" && c2 === "") || !Number.isFinite(n1) || !Number.isFinite(n2) || n1 < 0 || n2 < 0) {
      return { valid: false, resultText: "Nhập số ≥ 0 để đổi", formulaText: "Ví dụ: nhập 1 kg + 500 g (hoặc để trống phần lẻ nếu chỉ đổi 1 đơn vị)." };
    }
    const part1 = (n1 * fromU.factor) / toU.factor;
    const part2 = (n2 * fromU2.factor) / toU.factor;
    const total = part1 + part2;
    const hasPart2 = c2 !== "" && n2 > 0;

    if (hasPart2) {
      const lhs = (c1 !== "" && n1 > 0)
        ? `${formatDecimalVi(n1)} ${fromU.key} + ${formatDecimalVi(n2)} ${fromU2.key}`
        : `${formatDecimalVi(n2)} ${fromU2.key}`;
      const f1 = (c1 !== "" && n1 > 0) ? `${formatDecimalVi(n1)} ${fromU.key} = ${formatDecimalVi(part1)} ${toU.key}` : "";
      const f2 = `${formatDecimalVi(n2)} ${fromU2.key} = ${formatDecimalVi(part2)} ${toU.key}`;
      const formulaText = f1
        ? `Cách tính: ${f1}; ${f2} → ${formatDecimalVi(part1)} + ${formatDecimalVi(part2)} = ${formatDecimalVi(total)} ${toU.key}`
        : `Cách tính: ${f2}`;
      return {
        valid: true,
        resultText: `${lhs} = ${formatDecimalVi(total)} ${toU.key}`,
        formulaText
      };
    }

    let formulaText = "";
    if (fromU.factor === toU.factor) {
      formulaText = `Cùng đơn vị ${fromU.key} nên giữ nguyên giá trị.`;
    } else if (fromU.factor > toU.factor) {
      const mul = fromU.factor / toU.factor;
      formulaText = `Cách tính: 1 ${fromU.key} = ${formatDecimalVi(mul)} ${toU.key} → ${formatDecimalVi(n1)} × ${formatDecimalVi(mul)} = ${formatDecimalVi(part1)} ${toU.key}`;
    } else {
      const div = toU.factor / fromU.factor;
      formulaText = `Cách tính: ${formatDecimalVi(div)} ${fromU.key} = 1 ${toU.key} → ${formatDecimalVi(n1)} : ${formatDecimalVi(div)} = ${formatDecimalVi(part1)} ${toU.key}`;
    }
    return {
      valid: true,
      resultText: `${formatDecimalVi(n1)} ${fromU.key} = ${formatDecimalVi(part1)} ${toU.key}`,
      formulaText
    };
  }

  function updateConverterDisplay() {
    const resEl = document.getElementById("converterResultVal");
    const formEl = document.getElementById("converterFormulaText");
    if (!resEl || !formEl) return;
    const out = computeConversion();
    resEl.textContent = out.resultText;
    formEl.textContent = out.formulaText;
  }

  // ==================== TOP-LEVEL TIPS, UNIT CONVERSION, CLOCK & GEOMETRY ====================
  function tipsTemplate() {
    const ch = currentChar();
    const uc = funData.unitConversion;
    const cg = funData.clockGuide;
    const gg = funData.geometryGuide;
    const showAll = tipsTab === "all";

    const convCfg = CONVERTER_UNITS[converterState.cat] || CONVERTER_UNITS.length;
    const convOut = computeConversion();
    const unitsSection = (showAll || tipsTab === "units") ? `
      <section class="tips-block">
        <div class="tips-block-head">
          <h3>📏 Bảng đổi đơn vị đo tùy biến &amp; Tra cứu chi tiết</h3>
          <span class="pill-stat">Nhập số bất kì • Độ dài • Khối lượng • Dung tích • Thời gian</span>
        </div>

        <div class="converter-card">
          <div class="converter-head">
            <h4>🧮 Máy đổi đơn vị tùy biến (Em tự nhập số!)</h4>
            <span class="pill-stat" style="font-size:12.5px;">Tự động hiện cách tính</span>
          </div>
          <div class="converter-cat-tabs">
            ${Object.entries(CONVERTER_UNITS).map(([k, v]) => `
              <button type="button" class="converter-cat-btn ${converterState.cat === k ? "active" : ""}" data-conv-cat="${k}">${v.label}</button>
            `).join("")}
          </div>
          <div class="converter-compound-grid">
            <div class="converter-field">
              <label for="convInput">Phần chính</label>
              <div class="converter-pair">
                <input id="convInput" class="converter-input" type="text" inputmode="decimal" value="${esc(converterState.val)}" placeholder="VD: 1">
                <select id="convFrom" class="converter-select" aria-label="Đơn vị phần chính">
                  ${convCfg.units.map((u) => `<option value="${u.key}" ${u.key === converterState.from ? "selected" : ""}>${esc(u.key)}</option>`).join("")}
                </select>
              </div>
            </div>
            <div class="converter-op-badge" aria-hidden="true">+</div>
            <div class="converter-field">
              <label for="convInput2">Phần lẻ (tùy chọn)</label>
              <div class="converter-pair">
                <input id="convInput2" class="converter-input" type="text" inputmode="decimal" value="${esc(converterState.val2)}" placeholder="VD: 500">
                <select id="convFrom2" class="converter-select" aria-label="Đơn vị phần lẻ">
                  ${convCfg.units.map((u) => `<option value="${u.key}" ${u.key === converterState.from2 ? "selected" : ""}>${esc(u.key)}</option>`).join("")}
                </select>
              </div>
            </div>
            <div class="converter-op-badge" aria-hidden="true">=</div>
            <div class="converter-field">
              <label for="convTo">Đổi sang đơn vị</label>
              <div class="converter-pair" style="grid-template-columns:1fr auto;">
                <select id="convTo" class="converter-select">
                  ${convCfg.units.map((u) => `<option value="${u.key}" ${u.key === converterState.to ? "selected" : ""}>${esc(u.name)}</option>`).join("")}
                </select>
                <button type="button" class="converter-swap-btn" data-conv-swap="1" title="Đảo chiều đơn vị" aria-label="Đảo chiều đơn vị">⇄</button>
              </div>
            </div>
          </div>
          <div class="converter-result-box">
            <div id="converterResultVal" class="converter-result-val">${esc(convOut.resultText)}</div>
            <div id="converterFormulaText" class="converter-formula">${esc(convOut.formulaText)}</div>
          </div>
          <div class="converter-presets">
            <button type="button" class="converter-preset-btn" data-conv-preset="mass|1|kg|500|g|g">1 kg + 500 g → g</button>
            <button type="button" class="converter-preset-btn" data-conv-preset="length|2|m|35|cm|cm">2 m + 35 cm → cm</button>
            <button type="button" class="converter-preset-btn" data-conv-preset="length|3|km|400|m|m">3 km + 400 m → m</button>
            <button type="button" class="converter-preset-btn" data-conv-preset="volume|1|lít|250|ml|ml">1 lít + 250 ml → ml</button>
            <button type="button" class="converter-preset-btn" data-conv-preset="time|2|giờ|15|phút|phút">2 giờ + 15 phút → phút</button>
            <button type="button" class="converter-preset-btn" data-conv-preset="mass|2|kg||g|g">Chỉ 1 đơn vị: 2 kg → g</button>
          </div>
        </div>
        <div class="unit-ladder" aria-label="Thang đo độ dài từ km đến mm">
          ${uc.lengthLadder.map((u, idx) => `
            <span class="unit-step">${esc(u)}</span>
            ${idx < uc.lengthLadder.length - 1 ? '<span class="unit-arrow">×10 →</span>' : ""}
          `).join("")}
        </div>
        <div class="unit-tables-grid">
          ${uc.groups.map((g) => `
            <article class="unit-table-card ${g.color}">
              <h4>${esc(g.title)}</h4>
              <p class="unit-rule">${formatBoldLead(g.rule)}</p>
              <table class="unit-table">
                <tbody>
                  ${g.rows.map(([a, b, ex]) => `
                    <tr>
                      <td>${esc(a)}</td>
                      <td>${esc(b)}</td>
                      <td>${esc(ex)}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </article>
          `).join("")}
        </div>
      </section>
    ` : "";

    const clockSection = (showAll || tipsTab === "clock") ? `
      <section class="tips-block">
        <div class="tips-block-head">
          <h3>⏰ Hướng dẫn Xem đồng hồ chi tiết</h3>
          <button type="button" class="btn-secondary" style="padding:6px 12px;font-size:13.5px;" data-start-game="clock-hero">🎮 Thực hành Đồng Hồ Thần Tốc →</button>
        </div>
        <div class="clock-guide-grid">
          ${cg.map((c) => `
            <article class="clock-guide-card">
              <h4>${esc(c.title)}</h4>
              ${renderClockSvg(c.h, c.m)}
              <span class="clock-guide-label">${esc(c.label)}</span>
              <p>${formatBoldLead(c.rule)}</p>
            </article>
          `).join("")}
        </div>
      </section>
    ` : "";

    const geometrySection = (showAll || tipsTab === "geometry") ? `
      <section class="tips-block">
        <div class="tips-block-head">
          <h3>📐 Hình học: Ghi chú ký hiệu &amp; Cách vẽ các loại đường</h3>
          <span class="pill-stat">5 ký hiệu chuẩn • 6 hình minh họa cách vẽ</span>
        </div>
        <div class="geo-symbol-grid">
          ${gg.symbols.map((s) => `
            <div class="geo-symbol-card">
              <span class="geo-sym-badge">${esc(s.sym)}</span>
              <p>${formatBoldLead(s.meaning)}</p>
            </div>
          `).join("")}
        </div>
        <div class="geo-draw-grid">
          ${gg.drawings.map((d) => `
            <article class="geo-draw-card">
              <h4>${esc(d.title)}</h4>
              <div class="tip-visual-box">${d.svg}</div>
              <p>${formatBoldLead(d.steps)}</p>
            </article>
          `).join("")}
        </div>
      </section>
    ` : "";

    const quickTipsSection = (showAll || tipsTab === "tips") ? `
      <section class="tips-block">
        <div class="tips-block-head">
          <h3>💡 Mẹo học nhanh Toán &amp; Tiếng Việt có hình minh họa</h3>
          <span class="pill-stat">${funData.tips.length} mẹo ghi nhớ siêu nhanh</span>
        </div>
        <div class="fun-grid">
          ${funData.tips.map((t) => `
            <article class="tip-card ${t.subject}">
              <div style="display:flex;align-items:center;gap:10px;">
                <span style="font-size:28px;">${t.icon}</span>
                <h3>${esc(t.title)}</h3>
              </div>
              ${t.svg ? `<div class="tip-visual-box">${t.svg}</div>` : ""}
              <ul>${t.points.map((pt) => `<li><strong class="lead-bold">${esc(pt.lead)}</strong> ${esc(pt.text)}</li>`).join("")}</ul>
            </article>
          `).join("")}
        </div>
      </section>
    ` : "";

    return `
      <section class="section-heading" style="margin-top:4px;">
        <div>
          <p class="eyebrow">CẨM NANG TRA CỨU NHANH • TRỰC QUAN DỄ NHỚ</p>
          <h2>Mẹo học nhanh, Bảng đổi, Đồng hồ &amp; Hình học</h2>
        </div>
        <span class="pill-stat">${ch.emoji} ${ch.name} đang tra cứu</span>
      </section>

      <div class="fun-tabs">
        ${[
          ["all", "✨ Xem tất cả"],
          ["units", "📏 Bảng đổi đơn vị"],
          ["clock", "⏰ Xem đồng hồ"],
          ["geometry", "📐 Hình học & Cách vẽ"],
          ["tips", `💡 Mẹo học nhanh (${funData.tips.length})`]
        ].map(([k, lbl]) => `<button type="button" class="fun-tab ${tipsTab === k ? "active" : ""}" data-tips-tab="${k}">${lbl}</button>`).join("")}
      </div>

      ${unitsSection}
      ${clockSection}
      ${geometrySection}
      ${quickTipsSection}
    `;
  }

  // ==================== FUN CORNER, INTERACTIVE RIDDLES & MINI-GAMES ====================
  function splitRiddleAnswer(raw) {
    const text = String(raw || "").trim();
    const m = text.match(/^([^!—–\n]+!)\s*(.*)$/);
    if (m) {
      let rest = m[2].trim();
      if (rest.startsWith("(") && rest.endsWith(")")) {
        rest = rest.slice(1, -1).trim();
      }
      return { main: m[1].trim(), explain: rest };
    }
    const idx = text.indexOf(" (");
    if (idx > 0 && text.endsWith(")")) {
      return { main: text.slice(0, idx).trim(), explain: text.slice(idx + 2, -1).trim() };
    }
    return { main: text, explain: "" };
  }

  function formatRiddleQuestionHtml(text, isFolk) {
    const raw = String(text || "").trim();
    if (isFolk && raw.includes(" – ")) {
      return raw.split(" – ").map((line) => esc(line.trim())).join("<br>");
    }
    if (isFolk && raw.includes(" - ")) {
      return raw.split(" - ").map((line) => esc(line.trim())).join("<br>");
    }
    return formatBoldLead(raw);
  }

  function renderInteractiveRiddleStage(kind) {
    const isFolk = kind === "folk";
    const { deck, list } = getDeck(kind);
    const total = list.length;
    const realIdx = deck.order[deck.idx] ?? 0;
    const r = list[realIdx];
    const saved = deck.results[r.id] || null;
    const answeredList = Object.values(deck.results);
    const correctCount = answeredList.filter((x) => x.isCorrect).length;
    const doneCount = answeredList.length;
    const pct = Math.max(2, Math.round(((deck.idx + 1) / Math.max(1, total)) * 100));

    const currentInput = saved ? saved.userAnswer : deck.input;
    const hasResult = Boolean(saved);
    const isCorrect = saved ? saved.isCorrect : false;
    const wasRevealedOnly = saved ? saved.revealedOnly : false;
    const parsedAns = splitRiddleAnswer(r.a);
    const ch = currentChar();

    const statusBadge = !hasResult
      ? `<span class="riddle-status-badge is-pending">⏳ Chưa trả lời</span>`
      : (isCorrect
        ? `<span class="riddle-status-badge is-ok">✅ Trả lời đúng</span>`
        : `<span class="riddle-status-badge is-check">👀 Đã đối chiếu</span>`);

    const topicBadge = !isFolk && r.subject
      ? (r.subject === "math" ? "🧮 Tư duy Toán" : "📖 Tư duy Tiếng Việt")
      : "🇻🇳 Dân gian Việt Nam";

    return `
      <div class="riddle-stage-wrap ${isFolk ? "theme-folk" : "theme-logic"}">
        <!-- THANH TIẾN ĐỘ & ĐIỀU KHIỂN CHUNG -->
        <div class="riddle-hero-bar">
          <div class="riddle-hero-top">
            <div class="riddle-hero-title-group">
              <div class="riddle-hero-title">${isFolk ? "🏮 Đố vui dân gian" : "🧠 Đố tư duy thông minh"}</div>
              <div class="riddle-hero-sub">${ch.emoji} ${esc(ch.name)} đọc câu đố, nhập câu trả lời rồi đối chiếu với đáp án chuẩn nhé!</div>
            </div>
            <div class="riddle-tool-btns">
              <button type="button" class="riddle-mini-btn" data-riddle-act="shuffle" data-riddle-kind="${kind}">🔀 Trộn câu</button>
              <button type="button" class="riddle-mini-btn" data-riddle-act="reset" data-riddle-kind="${kind}">🔄 Làm lại</button>
            </div>
          </div>

          <div class="riddle-stats-row">
            <div class="riddle-stat-chip is-accent">📌 Câu <strong>${deck.idx + 1}</strong> / ${total}</div>
            <div class="riddle-stat-chip is-green">✅ Đúng: <strong>${correctCount}</strong></div>
            <div class="riddle-stat-chip">📝 Đã làm: <strong>${doneCount}</strong> / ${total}</div>
          </div>

          <div class="riddle-progress-track" aria-label="Tiến độ câu đố">
            <div class="riddle-progress-fill" style="width:${pct}%"></div>
          </div>
        </div>

        <!-- KHUNG CHƠI CHÍNH -->
        <article class="riddle-stage-card">
          <div class="riddle-stage-meta">
            <div class="riddle-meta-left">
              <span class="riddle-num-badge">Câu #${String(deck.idx + 1).padStart(2, "0")}</span>
              <span class="riddle-cat-badge">${topicBadge}</span>
            </div>
            ${statusBadge}
          </div>

          <!-- Ô 1: CÂU HỎI -->
          <section class="riddle-section riddle-q-box ${isFolk ? "is-verse" : ""}">
            <div class="riddle-step-tag"><span>1</span> ${isFolk ? "CÂU HỎI ĐỐ VUI" : "CÂU HỎI TƯ DUY"}</div>
            <div class="riddle-q-body">
              ${!isFolk && r.emoji ? `<span class="riddle-stage-emoji" aria-hidden="true">${r.emoji}</span>` : ""}
              <p class="riddle-stage-qtext">${formatRiddleQuestionHtml(r.q, isFolk)}</p>
            </div>
            ${!isFolk && r.hint && deck.showHint ? `
              <div class="riddle-hint-card">
                <span class="riddle-hint-ico">💡</span>
                <div><strong>Gợi ý nhỏ cho ${esc(ch.name)}:</strong> ${esc(r.hint)}</div>
              </div>
            ` : ""}
          </section>

          <!-- Ô 2: CÂU TRẢ LỜI CỦA BÉ -->
          <section class="riddle-section riddle-answer-zone">
            <div class="riddle-step-tag"><span>2</span> CÂU TRẢ LỜI CỦA ${esc(ch.name).toUpperCase()}</div>
            <div class="riddle-input-row">
              <input
                type="text"
                class="riddle-input"
                id="riddleAnswerInput"
                data-riddle-input="${kind}"
                value="${esc(currentInput)}"
                placeholder="${isFolk ? "Gõ câu trả lời (ví dụ: Cây chuối, Cái chổi, Con rùa)..." : "Gõ đáp án ngắn gọn vào đây rồi bấm Kiểm tra..."}"
                autocomplete="off"
              />
              <button type="button" class="riddle-check-btn" data-riddle-act="check" data-riddle-kind="${kind}">✅ Kiểm tra &amp; đối chiếu</button>
            </div>

            <div class="riddle-secondary-actions">
              <button type="button" class="riddle-helper-btn" data-riddle-act="reveal" data-riddle-kind="${kind}">👁️ Xem đáp án chuẩn</button>
              ${!isFolk && r.hint ? `<button type="button" class="riddle-helper-btn is-hint" data-riddle-act="hint" data-riddle-kind="${kind}">${deck.showHint ? "🙈 Ẩn gợi ý" : "💡 Xem gợi ý"}</button>` : ""}
              ${(currentInput || hasResult) ? `<button type="button" class="riddle-helper-btn" data-riddle-act="clear" data-riddle-kind="${kind}">🧹 Nhập lại câu này</button>` : ""}
            </div>
          </section>

          <!-- Ô 3: ĐÁP ÁN & ĐỐI CHIẾU KẾT QUẢ -->
          <section class="riddle-section riddle-compare-box ${hasResult ? (isCorrect ? "is-correct" : "is-review") : "is-waiting"}">
            <div class="riddle-step-tag"><span>3</span> ĐÁP ÁN &amp; ĐỐI CHIẾU KẾT QUẢ</div>
            ${hasResult ? `
              <div class="riddle-compare-banner">
                <span class="riddle-compare-ico">${isCorrect ? "🎉" : (wasRevealedOnly ? "📖" : "🔎")}</span>
                <span>${isCorrect
                  ? `Chính xác tuyệt vời! ${esc(ch.name)} trả lời khớp với đáp án chuẩn.`
                  : (wasRevealedOnly ? "Đáp án chuẩn & lời giải thích chi tiết:" : `Cùng đối chiếu câu trả lời của ${esc(ch.name)} với đáp án chuẩn nhé!`)}</span>
              </div>
              <div class="riddle-compare-grid">
                <div class="riddle-compare-col user-col">
                  <div class="riddle-compare-label">${isCorrect ? "✅" : "✍️"} Câu trả lời của ${esc(ch.name)}</div>
                  <div class="riddle-compare-userval">${currentInput ? esc(currentInput) : "<span class='riddle-empty-note'>Em chọn xem đáp án ngay</span>"}</div>
                </div>
                <div class="riddle-compare-col official-col">
                  <div class="riddle-compare-label">✨ Đáp án chuẩn</div>
                  <div class="riddle-compare-main">${esc(parsedAns.main)}</div>
                  ${parsedAns.explain ? `<div class="riddle-compare-explain">💬 ${esc(parsedAns.explain)}</div>` : ""}
                </div>
              </div>
            ` : `
              <div class="riddle-waiting-msg">
                Nhập câu trả lời vào <strong>Ô số 2</strong> rồi bấm <strong>✅ Kiểm tra &amp; đối chiếu</strong> (hoặc bấm <strong>👁️ Xem đáp án chuẩn</strong>) để hiện kết quả so sánh tại đây.
              </div>
            `}
          </section>

          <!-- THANH CHUYỂN CÂU -->
          <div class="riddle-nav-bar">
            <button type="button" class="riddle-nav-btn" data-riddle-act="prev" data-riddle-kind="${kind}" ${deck.idx <= 0 ? "disabled" : ""}>⬅️ Câu trước</button>
            <div class="riddle-jump-box">
              <label for="riddleJumpInput">Đi tới câu</label>
              <input type="number" id="riddleJumpInput" class="riddle-jump-input" min="1" max="${total}" value="${deck.idx + 1}" />
              <button type="button" class="riddle-jump-btn" data-riddle-act="jump" data-riddle-kind="${kind}">Đi</button>
            </div>
            <button type="button" class="riddle-nav-btn is-next" data-riddle-act="next" data-riddle-kind="${kind}" ${deck.idx >= total - 1 ? "disabled" : ""}>Câu tiếp theo ➡️</button>
          </div>
        </article>
      </div>
    `;
  }

  function funTemplate() {
    const cProf = store.profiles.cherry;
    const bProf = store.profiles.berry;
    let bodyHtml = "";

    if (funTab === "games") {
      bodyHtml = `<div class="fun-grid">${MINI_GAMES.map((g) => {
        const cs = cProf.gameBestScores[g.id]?.score;
        const bs = bProf.gameBestScores[g.id]?.score;
        return `
          <article class="game-hub-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:34px;">${g.icon}</span>
              <span class="pill-stat" style="font-size:12px;">${g.subject}</span>
            </div>
            <h3>${esc(g.title)}</h3>
            ${TUAN_TRO[g.id] && !lich.daToi("math", TUAN_TRO[g.id]) && lich.luc().ky === 1 ? '<p class="lh-ghi">Bài của học kì II, chơi thử trước cũng được</p>' : ""}
            <p style="margin:0;font-size:14.5px;color:var(--muted);">${formatBoldLead(g.desc)}</p>
            <div class="exam-scores-row" style="margin-top:6px;">
              <span class="c-cherry">🍒 ${cs !== undefined ? cs + " " + g.unit : "Chưa chơi"}</span>
              <span class="c-berry">🫐 ${bs !== undefined ? bs + " " + g.unit : "Chưa chơi"}</span>
            </div>
            <button type="button" class="btn-primary" style="margin-top:auto;" data-start-game="${g.id}">Chơi ngay cùng ${currentChar().name} ▶</button>
          </article>
        `;
      }).join("")}</div>`;
    } else if (funTab === "fables") {
      const aesopList = funData.fables.filter((fb) => (fb.origin || "").toLowerCase().includes("ê-dốp"));
      const vnList = funData.fables.filter((fb) => !(fb.origin || "").toLowerCase().includes("ê-dốp"));
      const shownFables = fableFilter === "aesop" ? aesopList : fableFilter === "vn" ? vnList : funData.fables;
      bodyHtml = `
        <div class="fun-filter-row">
          <button type="button" class="pill-btn ${fableFilter === "all" ? "active" : ""}" data-fable-filter="all">Tất cả (${funData.fables.length})</button>
          <button type="button" class="pill-btn ${fableFilter === "aesop" ? "active" : ""}" data-fable-filter="aesop">📜 Ngụ ngôn Ê-dốp (${aesopList.length})</button>
          <button type="button" class="pill-btn ${fableFilter === "vn" ? "active" : ""}" data-fable-filter="vn">🇻🇳 Ngụ ngôn Việt Nam &amp; dân gian (${vnList.length})</button>
        </div>
        <div class="fun-grid">${shownFables.map((fb) => `
          <article class="fable-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:30px;">${fb.emoji}</span>
              <span class="pill-stat" style="font-size:12px;">📜 ${esc(fb.origin)}</span>
            </div>
            <h3>${esc(fb.title)}</h3>
            <p style="margin:0;font-size:15px;">${formatBoldLead(fb.body)}</p>
            <div class="story-takeaway">🌟 ${formatBoldLead(fb.moral)}</div>
            ${window.DocTruyen.tao("nn-" + funData.fables.indexOf(fb), { ngu: "vi", ten: fb.title, doan: [fb.body], ket: fb.moral }, true)}
          </article>
        `).join("")}</div>`;
    } else if (funTab === "folk") {
      bodyHtml = renderInteractiveRiddleStage("folk");
    } else if (funTab === "stories") {
      const mathSt = funData.stories.filter((st) => st.subject === "math");
      const vnSt = funData.stories.filter((st) => st.subject !== "math");
      const shownStories = storyFilter === "math" ? mathSt : storyFilter === "vietnamese" ? vnSt : funData.stories;
      bodyHtml = `
        <div class="fun-filter-row">
          <button type="button" class="pill-btn ${storyFilter === "all" ? "active" : ""}" data-story-filter="all">Tất cả (${funData.stories.length})</button>
          <button type="button" class="pill-btn ${storyFilter === "vietnamese" ? "active" : ""}" data-story-filter="vietnamese">😄 Truyện cười dân gian &amp; Tiếng Việt (${vnSt.length})</button>
          <button type="button" class="pill-btn ${storyFilter === "math" ? "active" : ""}" data-story-filter="math">🧮 Truyện vui Toán học (${mathSt.length})</button>
        </div>
        <div class="fun-grid">${shownStories.map((st) => `
          <article class="story-card ${st.subject}">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:28px;">${st.emoji}</span>
              <span class="pill-stat" style="font-size:12px;">${st.subject === "math" ? "🧮 Toán 3" : "📖 Tiếng Việt 3"} • ${esc(st.tag)}</span>
            </div>
            <h3>${esc(st.title)}</h3>
            <p style="margin:0;font-size:15px;">${formatBoldLead(st.body)}</p>
            <div class="story-takeaway">💡 ${formatBoldLead(st.takeaway)}</div>
            ${window.DocTruyen.tao("tv-" + funData.stories.indexOf(st), { ngu: "vi", ten: st.title, doan: [st.body, st.takeaway] }, true)}
          </article>
        `).join("")}</div>`;
    } else {
      bodyHtml = renderInteractiveRiddleStage("riddles");
    }

    return `
      <section class="section-heading" style="margin-top:4px;">
        <div>
          <p class="eyebrow">HỌC MÀ CHƠI • THƯ GIÃN CÙNG CHERRY &amp; BERRY</p>
          <h2>Góc Vui Học, Ngụ Ngôn &amp; Trò Chơi</h2>
        </div>
        <span class="pill-stat">${currentChar().emoji} ${currentChar().name} đang chơi</span>
      </section>
      <div class="fun-tabs">
        <button type="button" class="fun-tab ${funTab === "games" ? "active" : ""}" data-fun-tab="games">🎮 ${MINI_GAMES.length} Trò chơi</button>
        <button type="button" class="fun-tab ${funTab === "fables" ? "active" : ""}" data-fun-tab="fables">📜 Truyện ngụ ngôn (${funData.fables.length})</button>
        <button type="button" class="fun-tab ${funTab === "folk" ? "active" : ""}" data-fun-tab="folk">🏮 Đố vui dân gian (${funData.folkRiddles.length})</button>
        <button type="button" class="fun-tab ${funTab === "stories" ? "active" : ""}" data-fun-tab="stories">📚 Truyện dân gian &amp; vui (${funData.stories.length})</button>
        <button type="button" class="fun-tab ${funTab === "riddles" ? "active" : ""}" data-fun-tab="riddles">❓ Đố tư duy (${funData.riddles.length})</button>
      </div>
      ${bodyHtml}
    `;
  }

  // ==================== STORY READING LIBRARY (CỔ TÍCH VN & TRẠNG QUỲNH) ====================
  function storiesTemplate() {
    const lib = Array.isArray(window.GRADE3_STORIES_LIB) ? window.GRADE3_STORIES_LIB : [];
    const ch = currentChar();
    const cotichCount = lib.filter((x) => x.category === "cotich").length;
    const tqCount = lib.filter((x) => x.category === "trangquynh").length;

    if (activeStoryId) {
      const idx = lib.findIndex((x) => x.id === activeStoryId);
      const st = idx >= 0 ? lib[idx] : null;
      if (st) {
        const prev = idx > 0 ? lib[idx - 1] : null;
        const next = idx < lib.length - 1 ? lib[idx + 1] : null;
        return `
          <div class="lesson-topbar">
            <button type="button" class="btn-secondary" data-close-story="1">← Danh sách ${lib.length} truyện</button>
            <span class="lesson-chip">📖 ${esc(st.tag)} • Truyện ${idx + 1}/${lib.length}</span>
            <span class="lesson-chip">${ch.emoji} ${ch.name} đang đọc</span>
          </div>
          <article class="story-reader-card">
            <span class="story-cat-pill ${st.category}">${st.category === "cotich" ? "🧚 Cổ tích Việt Nam" : "🎭 Truyện Trạng Quỳnh"}</span>
            <h1>${esc(st.title)}</h1>
            ${window.DocTruyen.tao(st.id, { ngu: "vi", ten: st.title, doan: st.paragraphs, ket: st.moral })}
            <div class="story-reader-body">
              ${st.paragraphs.map((_, i) => `<p>${window.DocTruyen.chu(st.id, i)}</p>`).join("")}
            </div>
            <div class="story-takeaway" style="margin-top:18px;font-size:15px;">🌟 <strong>Bài học ý nghĩa:</strong> ${window.DocTruyen.chu(st.id, st.paragraphs.length)}</div>
            <div class="story-reader-nav">
              ${prev ? `<button type="button" class="btn-secondary" data-open-story="${prev.id}">← ${esc(prev.title)}</button>` : `<span></span>`}
              ${next ? `<button type="button" class="btn-primary" data-open-story="${next.id}">${esc(next.title)} →</button>` : `<button type="button" class="btn-primary" data-close-story="1">Về tủ truyện 📖</button>`}
            </div>
          </article>
        `;
      }
      activeStoryId = null;
    }

    const filtered = storiesFilter === "all" ? lib : lib.filter((x) => x.category === storiesFilter);
    return `
      <section class="section-heading" style="margin-top:4px;">
        <div>
          <p class="eyebrow">TỦ SÁCH THƯ GIÃN • CỔ TÍCH VIỆT NAM &amp; TRẠNG QUỲNH</p>
          <h2>Góc Truyện Đọc Cho Bé Lớp 3 (${lib.length} truyện)</h2>
        </div>
        <span class="pill-stat">${ch.emoji} ${ch.name} chọn truyện muốn đọc</span>
      </section>

      <div class="fun-tabs">
        <button type="button" class="fun-tab ${storiesFilter === "all" ? "active" : ""}" data-story-filter="all">✨ Tất cả (${lib.length})</button>
        <button type="button" class="fun-tab ${storiesFilter === "cotich" ? "active" : ""}" data-story-filter="cotich">🧚 Cổ tích Việt Nam (${cotichCount})</button>
        <button type="button" class="fun-tab ${storiesFilter === "trangquynh" ? "active" : ""}" data-story-filter="trangquynh">🎭 Truyện Trạng Quỳnh (${tqCount})</button>
      </div>

      <div class="fun-grid">
        ${filtered.map((st, idx) => `
          <article class="story-lib-card ${st.category}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <span class="story-cat-pill ${st.category}">${st.category === "cotich" ? "🧚 Cổ tích VN" : "🎭 Trạng Quỳnh"}</span>
              <span class="pill-stat" style="font-size:12px;">#${String(idx + 1).padStart(2, "0")}</span>
            </div>
            <h3>${esc(st.title)}</h3>
            <p>${formatBoldLead(st.summary)}</p>
            <button type="button" class="btn-primary" style="margin-top:auto;padding:8px 14px;font-size:14.5px;" data-open-story="${st.id}">📖 Đọc truyện →</button>
          </article>
        `).join("")}
      </div>
    `;
  }

  // ==================== MINI-GAME ENGINE ====================
  function makeMathRaceQuestion() {
    const isMul = Math.random() < 0.55;
    const a = 2 + Math.floor(Math.random() * 8);
    const b = 2 + Math.floor(Math.random() * 9);
    const correct = isMul ? a * b : a;
    const prompt = isMul ? `${a} × ${b} = ?` : `${a * b} : ${b} = ?`;
    const set = new Set([correct]);
    while (set.size < 4) {
      const delta = (Math.floor(Math.random() * 7) - 3) || 1;
      const cand = Math.max(1, correct + delta * (isMul ? Math.max(1, Math.floor(b / 2)) : 1));
      set.add(cand);
    }
    const opts = shuffled([...set]).map(String);
    return { prompt, options: opts, answer: opts.indexOf(String(correct)) };
  }

  function makeClockQuestions(count = 10) {
    const minsPool = [0, 15, 30, 45, 10, 20, 40, 50];
    const items = [];
    for (let i = 0; i < count; i += 1) {
      const h = 1 + Math.floor(Math.random() * 12);
      const m = minsPool[Math.floor(Math.random() * minsPool.length)];
      const label = (hh, mm) => {
        if (mm === 0) return `${hh} giờ đúng`;
        if (mm === 30) return `${hh} giờ rưỡi (${hh}:30)`;
        if (mm === 45) return `${(hh % 12) + 1} giờ kém 15 (${hh}:45)`;
        return `${hh} giờ ${mm} phút`;
      };
      const correctText = label(h, m);
      const set = new Set([correctText]);
      while (set.size < 4) {
        const fh = 1 + Math.floor(Math.random() * 12);
        const fm = minsPool[Math.floor(Math.random() * minsPool.length)];
        set.add(label(fh, fm));
      }
      const opts = shuffled([...set]);
      items.push({ h, m, options: opts, answer: opts.indexOf(correctText) });
    }
    return items;
  }

  function renderClockSvg(h, m) {
    const minAngle = m * 6;
    const hourAngle = ((h % 12) + m / 60) * 30;
    const ticks = Array.from({ length: 12 }, (_, i) => {
      const ang = (i * 30 - 90) * (Math.PI / 180);
      const x = 100 + Math.cos(ang) * 74;
      const y = 100 + Math.sin(ang) * 74 + 5;
      return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-size="14" font-weight="800" fill="#24293f">${i === 0 ? 12 : i}</text>`;
    }).join("");
    return `
      <svg class="clock-svg" viewBox="0 0 200 200" aria-label="Đồng hồ kim">
        <circle cx="100" cy="100" r="92" fill="#fffdf7" stroke="#f59e0b" stroke-width="8"/>
        <circle cx="100" cy="100" r="84" fill="none" stroke="#fde68a" stroke-width="2"/>
        ${ticks}
        <line x1="100" y1="100" x2="100" y2="54" stroke="#24293f" stroke-width="7" stroke-linecap="round" transform="rotate(${hourAngle} 100 100)"/>
        <line x1="100" y1="100" x2="100" y2="34" stroke="#ff5c8d" stroke-width="4.5" stroke-linecap="round" transform="rotate(${minAngle} 100 100)"/>
        <circle cx="100" cy="100" r="7" fill="#6c63ff"/>
      </svg>
    `;
  }

  function makeUnitMasterQuestions(count = 10) {
    const bank = [
      { prompt: "3 km = ... m?", options: ["3 000 m", "300 m", "30 m", "30 000 m"], answer: 0, explain: "1 km = 1 000 m nên 3 km = 3 000 m." },
      { prompt: "5 m = ... cm?", options: ["500 cm", "50 cm", "5 000 cm", "55 cm"], answer: 0, explain: "1 m = 100 cm nên 5 m = 500 cm." },
      { prompt: "4 dm 7 cm = ... cm?", options: ["47 cm", "407 cm", "11 cm", "74 cm"], answer: 0, explain: "4 dm = 40 cm; 40 cm + 7 cm = 47 cm." },
      { prompt: "8 cm = ... mm?", options: ["80 mm", "800 mm", "18 mm", "8 mm"], answer: 0, explain: "1 cm = 10 mm nên 8 cm = 80 mm." },
      { prompt: "2 kg = ... g?", options: ["2 000 g", "200 g", "20 g", "20 000 g"], answer: 0, explain: "1 kg = 1 000 g nên 2 kg = 2 000 g." },
      { prompt: "1 kg 350 g = ... g?", options: ["1 350 g", "135 g", "10 350 g", "450 g"], answer: 0, explain: "1 kg = 1 000 g; 1 000 + 350 = 1 350 g." },
      { prompt: "4 lít = ... ml?", options: ["4 000 ml", "400 ml", "40 ml", "40 000 ml"], answer: 0, explain: "1 lít = 1 000 ml nên 4 lít = 4 000 ml." },
      { prompt: "1 lít - 250 ml = ... ml?", options: ["750 ml", "850 ml", "650 ml", "700 ml"], answer: 0, explain: "1 lít = 1 000 ml; 1 000 - 250 = 750 ml." },
      { prompt: "2 giờ = ... phút?", options: ["120 phút", "100 phút", "60 phút", "180 phút"], answer: 0, explain: "1 giờ = 60 phút nên 2 giờ = 120 phút." },
      { prompt: "1 giờ 25 phút = ... phút?", options: ["85 phút", "75 phút", "125 phút", "95 phút"], answer: 0, explain: "1 giờ = 60 phút; 60 + 25 = 85 phút." },
      { prompt: "2 m 40 cm = ... cm?", options: ["240 cm", "204 cm", "60 cm", "2 400 cm"], answer: 0, explain: "2 m = 200 cm; 200 + 40 = 240 cm." },
      { prompt: "600 cm = ... m?", options: ["6 m", "60 m", "600 m", "60 dm"], answer: 0, explain: "100 cm = 1 m nên 600 cm = 6 m." },
      { prompt: "3 ngày = ... giờ?", options: ["72 giờ", "48 giờ", "36 giờ", "60 giờ"], answer: 0, explain: "1 ngày = 24 giờ; 24 × 3 = 72 giờ." },
      { prompt: "5 000 g = ... kg?", options: ["5 kg", "50 kg", "500 kg", "15 kg"], answer: 0, explain: "1 000 g = 1 kg nên 5 000 g = 5 kg." },
      { prompt: "7 dm = ... mm?", options: ["700 mm", "70 mm", "7 000 mm", "17 mm"], answer: 0, explain: "1 dm = 100 mm nên 7 dm = 700 mm." },
      { prompt: "1/2 giờ = ... phút?", options: ["30 phút", "15 phút", "20 phút", "45 phút"], answer: 0, explain: "1 giờ = 60 phút; 60 : 2 = 30 phút." }
    ];
    return shuffled(bank).slice(0, count).map(shuffleQuestionOptions);
  }

  function makeRomanQuestQuestions(count = 10) {
    const romans = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX"];
    const nums = shuffled([3, 4, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]).slice(0, count);
    return nums.map((n, idx) => {
      const toArabic = idx % 2 === 0;
      const set = new Set([n]);
      while (set.size < 4) {
        const cand = 1 + Math.floor(Math.random() * 20);
        set.add(cand);
      }
      const arr = shuffled([...set]);
      if (toArabic) {
        const opts = arr.map(String);
        return {
          prompt: `Chữ số La Mã "${romans[n]}" biểu thị số nào?`,
          options: opts,
          answer: opts.indexOf(String(n)),
          explain: `Chữ số La Mã ${romans[n]} tương ứng với số ${n}.`
        };
      }
      const opts = arr.map((x) => romans[x]);
      return {
        prompt: `Số ${n} được viết bằng chữ số La Mã là gì?`,
        options: opts,
        answer: opts.indexOf(romans[n]),
        explain: `Số ${n} viết bằng chữ số La Mã là ${romans[n]}.`
      };
    });
  }

  function makeProverbQuestions(count = 10) {
    const pool = Array.isArray(window.GRADE3_PROVERB_POOL) ? window.GRADE3_PROVERB_POOL : [];
    return shuffled(pool).slice(0, count).map((p) => shuffleQuestionOptions({
      prompt: p.lead,
      options: p.options,
      answer: p.answer,
      explain: p.explain
    }));
  }

  function startMiniGame(gameId) {
    clearGameTimer();
    if (gameId === "math-race") {
      gameState = { id: gameId, score: 0, combo: 0, timeLeft: 45, current: makeMathRaceQuestion(), finished: false, stars: 0 };
      gameTimerId = setInterval(() => {
        if (!gameState || gameState.finished) { clearGameTimer(); return; }
        gameState.timeLeft -= 1;
        const tEl = document.getElementById("raceTimerVal");
        if (tEl) tEl.textContent = String(gameState.timeLeft);
        if (gameState.timeLeft <= 0) finishMiniGame();
      }, 1000);
    } else if (gameId === "clock-hero") {
      gameState = { id: gameId, questions: makeClockQuestions(10), index: 0, score: 0, feedback: "", finished: false, stars: 0 };
    } else if (gameId === "unit-master") {
      gameState = { id: gameId, questions: makeUnitMasterQuestions(10), index: 0, score: 0, feedback: "", finished: false, stars: 0 };
    } else if (gameId === "roman-quest") {
      gameState = { id: gameId, questions: makeRomanQuestQuestions(10), index: 0, score: 0, feedback: "", finished: false, stars: 0 };
    } else if (gameId === "word-hunter") {
      gameState = { id: gameId, questions: shuffled(funData.wordHunterPool).slice(0, 12), index: 0, score: 0, feedback: "", finished: false, stars: 0 };
    } else if (gameId === "spelling-doc") {
      gameState = { id: gameId, questions: shuffled(funData.spellingDoctorPool).slice(0, 10), index: 0, score: 0, feedback: "", finished: false, stars: 0 };
    } else if (gameId === "proverb-match") {
      gameState = { id: gameId, questions: makeProverbQuestions(10), index: 0, score: 0, feedback: "", finished: false, stars: 0 };
    }
    if (window.TroChoi.co(gameId)) gameState = { id: gameId, questions: window.TroChoi.tao(gameId), index: 0, score: 0, finished: false, stars: 0 };
    screen = "game";
    render();
  }

  function finishMiniGame() {
    clearGameTimer();
    if (!gameState || gameState.finished) return;
    gameState.finished = true;
    const gMeta = MINI_GAMES.find((g) => g.id === gameState.id);
    const prof = currentProfile();
    const total = gameState.id === "math-race" ? null : gameState.questions.length;
    const prev = prof.gameBestScores[gameState.id];
    const isRecord = !prev || gameState.score > prev.score;
    if (isRecord) {
      prof.gameBestScores[gameState.id] = { score: gameState.score, total };
    }
    const stars = gameState.score >= (total ? Math.ceil(total * 0.7) : 50) ? 2 : 1;
    gameState.stars = stars;
    prof.stars += stars;
    window.BaoCao.viec(prof.nhatKy, "choi");
    logHistory("game", gameState.id, gMeta.title, gameState.score, total, stars);
    saveState();
    playVoice("reward");
    launchConfetti();
    render();
  }

  function gameTemplate() {
    if (!gameState) { screen = "fun"; return funTemplate(); }
    const gMeta = MINI_GAMES.find((g) => g.id === gameState.id);
    const ch = currentChar();
    if (gameState.finished) {
      const total = gameState.id === "math-race" ? null : gameState.questions.length;
      return `
        <section class="result-card">
          <img class="result-avatar" src="${ch.image}" alt="${ch.name}">
          <p class="eyebrow">${gMeta.icon} ${esc(gMeta.title.toUpperCase())}</p>
          <h2>Hoan hô ${ch.name}! Hoàn thành trò chơi!</h2>
          <div class="result-score-big">${total ? `${gameState.score} / ${total}` : `${gameState.score} điểm`}</div>
          <p style="color:var(--muted);font-weight:700;">⭐ ${ch.name} nhận thêm +${gameState.stars} sao thưởng!</p>
          ${gopChung(gameState.stars, "game", gameState.id)}
          <div class="result-actions">
            <button type="button" class="btn-primary" data-start-game="${gameState.id}">Chơi lại</button>
            <button type="button" class="btn-secondary" data-nav="chung">Vào công viên</button>
            <button type="button" class="btn-secondary" data-nav="fun">Về Vui học</button>
          </div>
        </section>
      `;
    }

    if (window.TroChoi.co(gameState.id)) return window.TroChoi.ve(gameState);
    if (gameState.id === "math-race") {
      const q = gameState.current;
      return `
        <div class="lesson-topbar">
          <button type="button" class="btn-secondary" data-nav="fun">← Về Vui học</button>
          <span class="lesson-chip">${gMeta.icon} ${gMeta.title}</span>
          <span class="lesson-chip">${ch.emoji} ${ch.name}</span>
        </div>
        <section class="game-stage">
          <div class="game-hud">
            <span>⏱️ Còn lại: <strong id="raceTimerVal">${gameState.timeLeft}</strong>s</span>
            <span>🔥 Combo: <strong>${gameState.combo}</strong></span>
            <span>🏆 Điểm: <strong>${gameState.score}</strong></span>
          </div>
          <div class="game-prompt-big">${esc(q.prompt)}</div>
          <div class="answers-grid">
            ${q.options.map((opt, idx) => `<button type="button" class="answer-btn" style="justify-content:center;font-size:22px;" data-game-ans="${idx}">${esc(opt)}</button>`).join("")}
          </div>
        </section>
      `;
    }

    if (gameState.id === "clock-hero") {
      const q = gameState.questions[gameState.index];
      return `
        <div class="lesson-topbar">
          <button type="button" class="btn-secondary" data-nav="fun">← Về Vui học</button>
          <span class="lesson-chip">${gMeta.icon} ${gMeta.title} • Câu ${gameState.index + 1}/10</span>
          <span class="lesson-chip">${ch.emoji} ${ch.name} • Đúng: ${gameState.score}</span>
        </div>
        <section class="game-stage">
          <h2 style="font-family:var(--font-display);margin:0;">Đồng hồ đang chỉ mấy giờ?</h2>
          ${renderClockSvg(q.h, q.m)}
          <div class="answers-grid">
            ${q.options.map((opt, idx) => `<button type="button" class="answer-btn" style="justify-content:center;" data-game-ans="${idx}">${esc(opt)}</button>`).join("")}
          </div>
          ${gameState.feedback ? `<div class="feedback-box try" style="text-align:left;">${esc(gameState.feedback)}</div>` : ""}
        </section>
      `;
    }

    if (gameState.id === "word-hunter") {
      const q = gameState.questions[gameState.index];
      return `
        <div class="lesson-topbar">
          <button type="button" class="btn-secondary" data-nav="fun">← Về Vui học</button>
          <span class="lesson-chip">${gMeta.icon} ${gMeta.title} • Từ ${gameState.index + 1}/12</span>
          <span class="lesson-chip">${ch.emoji} ${ch.name} • Đúng: ${gameState.score}</span>
        </div>
        <section class="game-stage">
          <p class="eyebrow">CHỌN ĐÚNG NHÓM TỪ LOẠI</p>
          <div class="game-prompt-big">"${esc(q.word)}"</div>
          <div class="answers-grid" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr));">
            <button type="button" class="answer-btn" style="justify-content:center;" data-game-cat="sv">🌳 Từ chỉ Sự vật</button>
            <button type="button" class="answer-btn" style="justify-content:center;" data-game-cat="hd">🏃 Từ chỉ Hoạt động</button>
            <button type="button" class="answer-btn" style="justify-content:center;" data-game-cat="dd">🌈 Từ chỉ Đặc điểm</button>
          </div>
          ${gameState.feedback ? `<div class="feedback-box try" style="text-align:left;">${esc(gameState.feedback)}</div>` : ""}
        </section>
      `;
    }

    if (gameState.id === "spelling-doc" || gameState.id === "unit-master" || gameState.id === "roman-quest" || gameState.id === "proverb-match") {
      const q = gameState.questions[gameState.index];
      const kicker = gameState.id === "spelling-doc" ? "CHỌN TỪ VIẾT ĐÚNG CHÍNH TẢ"
        : gameState.id === "unit-master" ? "ĐỔI ĐƠN VỊ ĐO NHANH"
        : gameState.id === "roman-quest" ? "GIẢI MÃ CHỮ SỐ LA MÃ"
        : "HOÀN THÀNH CÂU TỤC NGỮ VIỆT NAM";
      return `
        <div class="lesson-topbar">
          <button type="button" class="btn-secondary" data-nav="fun">← Về Vui học</button>
          <span class="lesson-chip">${gMeta.icon} ${gMeta.title} • Câu ${gameState.index + 1}/${gameState.questions.length}</span>
          <span class="lesson-chip">${ch.emoji} ${ch.name} • Đúng: ${gameState.score}</span>
        </div>
        <section class="game-stage">
          <p class="eyebrow">${kicker}</p>
          <h2 style="font-family:var(--font-display);font-size:24px;margin:14px 0;">${esc(q.sentence || q.prompt)}</h2>
          <div class="answers-grid">
            ${q.options.map((opt, idx) => `<button type="button" class="answer-btn" style="justify-content:center;font-size:19px;" data-game-ans="${idx}">${esc(opt)}</button>`).join("")}
          </div>
          ${gameState.feedback ? `<div class="feedback-box try" style="text-align:left;">${esc(gameState.feedback)}</div>` : ""}
        </section>
      `;
    }
    return funTemplate();
  }

  // ==================== ACTIONS ====================
  function openModule(id) {
    const mod = findModuleById(id);
    if (!mod) return;
    const prof = currentProfile();
    quiz = freshQuiz();
    quiz.moduleId = id;
    quiz.questions = pickFreshQuestions(
      mod.questions.map((q) => ({ ...q, moduleId: mod.id, moduleRemember: mod.remember })),
      Math.min(MODULE_RUN_COUNT, mod.questions.length),
      prof.moduleSeen,
      id
    );
    saveState();
    selectedCourse = findCourseId(id);
    screen = "lesson";
    render();
  }

  function openExam(id, thi) {
    const ex = EXAMS.find((e) => e.id === id);
    if (!ex) return;
    examRun = freshExamRun();
    examRun.examId = id;
    examRun.questions = examQuestions(ex);
    if (thi) { examRun.mock = true; examRun.luu = {}; examRun.hetGio = Date.now() + 35 * 60000; chamGio(); }
    screen = "exam";
    render();
  }

  function tronNgay(ds, ngay) {
    return chiaDeu(ds, soTheoNgay(ngay + ds.map((q) => q.id).join("")));
  }

  function beginDaily() {
    const prof = currentProfile();
    const today = localDateKey();
    if (prof.ngayHoc.includes(today)) { screen = "home"; render(); showToast(currentChar().name + " đã xong bài hôm nay. Mai gặp lại nhé!"); return; }
    if (prof.dailySession && prof.dailySession.date === today && Array.isArray(prof.dailySession.ids)) {
      const allMap = new Map();
      Object.values(courses).forEach((c) => c.modules.forEach((m) => m.questions.forEach((q) => {
        allMap.set(q.id, { ...q, moduleId: m.id, moduleRemember: m.remember, subject: c.title + " 3", moduleTitle: m.title, context: q.context || "" });
      })));
      const vai = prof.dailySession.vai || [];
      const qs = tronNgay(prof.dailySession.ids.map((id) => allMap.get(id)).filter(Boolean), today).map((q, i) => ({ ...q, vai: vai[i] }));
      if (qs.length && qs.length === prof.dailySession.ids.length) {
        dailyRun = {
          ...freshDailyRun(),
          questions: qs,
          index: Math.min(qs.length - 1, Math.max(0, prof.dailySession.index || 0)),
          score: Math.max(0, prof.dailySession.score || 0),
          selected: Number.isInteger(prof.dailySession.selected) ? prof.dailySession.selected : -1,
          checked: Boolean(prof.dailySession.checked)
        };
        const dangLam = dailyRun.questions[dailyRun.index];
        if (dangLam.kieu) { dailyRun.gia = prof.dailySession.gia || undefined; dailyRun.choCau = prof.dailySession.gia ? dangLam.id : undefined; if (!dailyRun.gia) dailyRun.checked = false; }
        screen = "daily";
        render();
        return;
      }
    }
    // Chỉ lấy câu của nội dung lớp đã học tới trong học kì này, xét tuần của từng câu.
    const kho = [], on = [];
    Object.values(courses).forEach((c) => c.modules.forEach((m) => m.questions.forEach((q) => {
      const tu = KH.tuanCau(q, m);
      if (!lich.daToi(c.id, tu) || (q.nghe && !window.DocTo.coAnh())) return;
      const x = { id: q.id, mon: c.id, tu, kho: q.level === "Thử thách", q: { ...q, moduleId: m.id, moduleRemember: m.remember, subject: c.title + " 3", moduleTitle: m.title, context: q.context || "" } };
      kho.push(x);
      if (prof.cauSai[q.id] && lich.denHen(prof.cauSai[q.id])) on.push(x);
    })));
    on.sort((a, b) => prof.cauSai[a.id].t - prof.cauSai[b.id].t);
    const chon = lich.lapBai({ kho, on, daGap: prof.daGap });
    prof.daGap = [...prof.daGap, ...chon.map((x) => x.id)].slice(-Math.min(600, Math.floor(kho.length * 0.7)));
    dailyRun = { ...freshDailyRun(), questions: tronNgay(chon.map((x) => ({ ...x.q, vai: x.vai })), today) };
    saveDailySession();
    screen = "daily";
    render();
  }

  function saveDailySession() {
    currentProfile().dailySession = {
      date: localDateKey(),
      ids: dailyRun.questions.map((q) => q.id),
      vai: dailyRun.questions.map((q) => q.vai || "tron"),
      index: dailyRun.index,
      score: dailyRun.score,
      selected: dailyRun.selected,
      checked: dailyRun.checked,
      gia: dailyRun.gia && dailyRun.choCau === dailyRun.questions[dailyRun.index].id ? dailyRun.gia : null
    };
    saveState();
  }

  function finishModule() {
    const mod = currentModule();
    const prof = currentProfile();
    const total = quiz.questions.length;
    const prior = prof.bestScores[mod.id];
    const priorPct = prior ? (prior.score / (prior.total || MODULE_RUN_COUNT)) : -1;
    const curPct = quiz.score / total;
    if (!prior || curPct >= priorPct) prof.bestScores[mod.id] = { score: quiz.score, total };
    const passed = curPct >= 0.7;
    if (passed && !prof.completedModules.includes(mod.id)) prof.completedModules.push(mod.id);
    if (passed && !prof.moduleRewards.includes(mod.id)) {
      quiz.rewardStars = 3 + (quiz.score === total ? 2 : 0);
      prof.stars += quiz.rewardStars;
      prof.moduleRewards.push(mod.id);
    } else if (passed) {
      quiz.rewardStars = 1;
      prof.stars += 1;
    } else {
      quiz.rewardStars = 0;
    }
    logHistory("module", mod.id, mod.title, quiz.score, total, quiz.rewardStars);
    saveState();
    quiz.finished = true;
    playVoice("reward");
    if (passed) launchConfetti();
    render();
  }

  function finishExam() {
    const ex = EXAMS.find((e) => e.id === examRun.examId);
    const prof = currentProfile();
    const total = examRun.questions.length;
    const prior = prof.examScores[examRun.examId];
    const priorPct = prior ? (prior.score / (prior.total || total)) : -1;
    if (!prior || (examRun.score / total) >= priorPct) prof.examScores[examRun.examId] = { score: examRun.score, total };
    const earned = examRun.score >= Math.ceil(total * 0.8) ? 4 : 2;
    examRun.stars = earned;
    prof.stars += earned;
    if (!prof.examRewards.includes(examRun.examId)) prof.examRewards.push(examRun.examId);
    logHistory("exam", examRun.examId, ex ? ex.title : "Đề tổng hợp", examRun.score, total, earned);
    saveState();
    examRun.finished = true;
    playVoice("reward");
    launchConfetti();
    render();
  }

  function finishDaily() {
    const prof = currentProfile();
    const today = localDateKey();
    if (dailyRun.score > prof.dailyBestScore) prof.dailyBestScore = dailyRun.score;
    if (!prof.ngayHoc.includes(today)) {
      prof.ngayHoc = lich.themNgay(prof.ngayHoc);
      prof.dailyStreak = lich.chuoi(prof.ngayHoc).dem;
      prof.dailyCompletedDate = today;
      dailyRun.stars = 3 + (dailyRun.score === dailyRun.questions.length ? 2 : 0);
      prof.stars += dailyRun.stars;
    } else {
      dailyRun.stars = 1;
      prof.stars += 1;
    }
    prof.dailySession = null;
    logHistory("daily", "daily", "Bài hôm nay", dailyRun.score, dailyRun.questions.length, dailyRun.stars);
    saveState();
    dailyRun.finished = true;
    playVoice("reward");
    launchConfetti();
    render();
  }

  // Đỉnh Mây (nang-cao.js): bài khó, tiến độ lưu trong hồ sơ của từng bé.
  const khungChung = {
    luu: () => saveState(), nut: ["btn-primary", "btn-secondary"], phim: "decimal", docNut: window.DocTo.nut, ngayHoc: () => currentProfile().ngayHoc,
    tenNha: "Về vườn", veNha: () => { screen = "home"; render(); },
    congSao: (n) => { currentProfile().stars += n; saveState(); syncHeader(); },
    am: (k) => playVoice(k === "dung" ? "correct" : k === "sai" ? "wrong" : "reward"), mung: () => launchConfetti()
  };
  function veNangCao() { window.NangCao.mount(appView, { ...khungChung, kho: () => currentProfile().nangCao }); }
  // Truyện dài kì và trùm cuối tuần (phieu-luu.js). vao: vừa mở màn này, khác với vẽ lại khi đổi bé.
  function vePhieuLuu(vao) {
    window.PhieuLuu.mount(appView, {
      ...khungChung, kho: () => currentProfile().phieuLuu, lamBai: 'data-action="start-daily"', sauVe: () => window.DocTruyen.sau(),
      ke: (khoa, d) => ({ nut: window.DocTruyen.tao(khoa, { ngu: "vi", ten: d.ten, doan: d.doan }, true), chu: (i) => window.DocTruyen.chu(khoa, i) })
    }, vao ? (screen === "trum" ? "trum" : "truyen") : undefined);
  }
  // Khu vườn của từng bé (vuon.js).
  function veVuon(vao) {
    window.Vuon.mount(appView, {
      ...khungChung, kho: () => currentProfile().vuon, ten: () => currentChar().name, sao: () => currentProfile().stars,
      trumDaHa: () => window.PhieuLuu.trumDaHa(currentProfile().phieuLuu), chuong: () => window.PhieuLuu.chuongXong(currentProfile().phieuLuu),
      tenCao: () => currentProfile().phieuLuu.ten || window.TRUYEN_KY.ban.macDinh, baiKho: () => Object.values(currentProfile().nangCao.bai || {}).filter((b) => b.s).length
    }, vao);
  }

  let manTruoc = "";
  function render(giuCho) {
    const moMan = window.MoApp && screen !== manTruoc.split(":")[0]; // ghi bước cho khoi-dong.js: máy tắt lúc vẽ màn nào thì biết màn đó
    if (moMan) window.MoApp.buoc("vẽ " + screen);
    syncHeader();
    if (window.HocLieu.co(screen)) appView.innerHTML = window.HocLieu.trang(screen);
    else if (screen === "lesson") appView.innerHTML = lessonTemplate();
    else if (screen === "exam") appView.innerHTML = examTemplate();
    else if (screen === "daily") appView.innerHTML = dailyTemplate();
    else if (screen === "sai") appView.innerHTML = saiTemplate();
    else if (screen === "causai") appView.innerHTML = causaiTemplate();
    else if (screen === "knowledge") appView.innerHTML = knowledgeTemplate();
    else if (screen === "tips") appView.innerHTML = tipsTemplate();
    else if (screen === "stories") appView.innerHTML = storiesTemplate();
    else if (screen === "compare") appView.innerHTML = compareTemplate();
    else if (screen === "chung") appView.innerHTML = window.ViecChung.trang(haiBe());
    else if (screen === "fun") appView.innerHTML = funTemplate();
    else if (screen === "game") appView.innerHTML = gameTemplate();
    else if (screen === "nangcao") veNangCao();
    else if (screen === "truyenky" || screen === "trum") vePhieuLuu(manTruoc !== screen);
    else if (screen === "khuvuon") veVuon(manTruoc !== screen);
    else appView.innerHTML = window.MUC_NHE > 1 ? homeTemplate().replace(/<svg[\s\S]*?<\/svg>|<img[^>]*>/g, "") : homeTemplate();
    window.TrangChu.trangTri(appView, screen);
    window.HocLieu.sau(appView);
    window.DocTruyen.sau();
    if (window.TiengAnh) window.TiengAnh.dongPop();
    // Chỉ cuộn lên đầu khi sang màn mới hoặc câu mới, không cuộn mỗi lần chọn đáp án.
    const r = RUNS[screen] && RUNS[screen]();
    const man = screen + (r ? ":" + (r.finished ? "xong" : r.index) + ":" + (r.moduleId || r.examId || "") : "");
    if (!giuCho && man !== manTruoc) { if (screen !== "truyenky") window.scrollTo({ top: 0, behavior: "auto" }); window.DocTo.dung(); }
    const dangHoi = r && !r.finished && !r.checked && r.questions[r.index];
    nhac.update(Boolean(dangHoi) && !dangHoi.nghe, dangHoi ? dangHoi.id : "");
    if (man !== manTruoc) tatTieng();
    if (man !== manTruoc && r && !r.finished && r.questions[r.index] && r.questions[r.index].nghe) window.DocTo.docAnh(r.questions[r.index].nghe);
    if (moMan) { const ten = "đã hiện " + screen; requestAnimationFrame(() => requestAnimationFrame(() => window.MoApp.buoc(ten))); }
    manTruoc = man;
  }

  // Đổi lịch học, hoặc mở lại app khi đã sang ngày mới, thì vẽ lại trang có nội dung theo lịch.
  let ngayVe = localDateKey();
  const veLai = () => { ngayVe = localDateKey(); if (["home", "causai", "baihoc"].includes(screen)) render(true); };
  KH.veLai = () => { kyHome = 0; nhomAnh = null; changHome = null; veLai(); };
  document.addEventListener("visibilitychange", () => { if (!document.hidden && ngayVe !== localDateKey()) veLai(); });

  // Báo cáo tuần cho bố mẹ (bao-cao.js): mỗi bé một báo cáo riêng, không xếp hạng.
  window.BaoCao.gan({
    tenKho: "Đỉnh Mây", dang: currentCharId, chu: esc,
    ds: () => ["cherry", "berry"].map((id) => {
      const p = store.profiles[id];
      return {
        id, ten: CHARACTERS[id].name, so: p.nhatKy, ngayHoc: p.ngayHoc, nangCao: p.nangCao, phieuLuu: p.phieuLuu,
        // Chỉ lấy câu hỏi miệng được: không cần đoạn đọc, hình hay bài nghe.
        cauSai: () => Object.entries(p.cauSai).filter(([k]) => traCau.has(k) && cungKy(k)).sort((x, y) => y[1].n - x[1].n || y[1].t - x[1].t)
          .map(([k, v]) => ({ ...traCau.get(k), n: v.n })).filter(({ q }) => !q.context && !q.fig && !q.nghe && !tinhNhanh.has(q.id)).slice(0, 3)
          .map(({ q, m, n }) => ({ de: chuDe(q), chon: q.options, dap: q.options[q.answer], n, bai: baiCua({ q, m }) }))
      };
    }),
    moBai: (id, bai) => { switchCharacter(id); window.HocLieu.moBai(bai); }
  });

  // Cổng để các tệp hoc-lieu.js, dong-bo.js dùng chung hồ sơ và hiệu ứng.
  window.SaoApp = {
    hoSo: currentProfile, mon: () => monHome, xongTro: finishMiniGame, tatTieng, xao: shuffled, nhanVat: currentChar, luu: saveState, ve: render, bao: showToast, phaoHoa: launchConfetti,
    am: (k) => (k === "tick" ? playSynth("correct") : playVoice(k)),
    den: (t, giuCho) => navigateSafely(() => { screen = t; if (!giuCho) manTruoc = ""; render(giuCho); }),
    congSao: (n, loi) => { currentProfile().stars += n; saveState(); playVoice("reward"); showToast(`${loi} Thêm ${n} sao.`); },
    hoSoCua: (id) => store.profiles[id],
    napHoSo: (id, x) => {
      store.profiles[id] = sanitizeProfile(x);
      dauHoSo[id] = dauCua(store.profiles[id]); saoCu[id] = store.profiles[id].stars;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (_err) {}
      syncHeader();
      if (["home", "compare", "chung", "causai"].includes(screen)) render(true);
    }
  };

  // Chọn, kiểm tra, sang câu cho cả bốn kiểu lượt làm bài.
  function xuLyBai(btn) {
    const mode = screen, run = RUNS[mode](), q = run.questions[run.index], act = btn.dataset.run;
    const luuNgay = () => { if (mode === "daily") saveDailySession(); };
    if (btn.dataset.db) { if (!run.checked) { window.DangBai.bam(btn, q, run); luuNgay(); render(true); } return; }
    if (act === "select" && !run.checked) { run.selected = Number(btn.dataset.answer); luuNgay(); render(true); const el = appView.querySelector(".answer-btn.selected"); if (el) el.focus({ preventScroll: true }); }
    else if (act === "hint") { run.hint = !run.hint; render(true); }
    else if (act === "know") { run.showKnowledge = !run.showKnowledge; render(true); }
    else if (act === "check" && !run.checked && daXong(q, run)) {
      const ok = daDung(q, run);
      run.checked = true;
      ghiCau(q, ok);
      if (ok) run.score += 1;
      playVoice(ok ? "correct" : "wrong");
      saveState(); luuNgay(); render(true);
      const fb = appView.querySelector(".feedback-box"); if (fb) fb.scrollIntoView({ block: "nearest", behavior: "smooth" });
      const nx = appView.querySelector('[data-run="next"]'); if (nx) nx.focus({ preventScroll: true });
    } else if (act === "next" && run.checked) {
      if (run.index === run.questions.length - 1) {
        if (mode === "lesson") finishModule();
        else if (mode === "exam") finishExam();
        else if (mode === "daily") finishDaily();
        else { run.finished = true; if (run.score) currentProfile().stars += 1; saveState(); playVoice("reward"); render(); }
      } else { Object.assign(run, { index: run.index + 1, selected: -1, checked: false, hint: false, showKnowledge: false, gia: undefined, choCau: undefined }); luuNgay(); render(); }
    } else if (act === "prev" || act === "jump-next" || act === "jump") { const i = act === "jump" ? Number(btn.dataset.i) : run.index + (act === "prev" ? -1 : 1); if (run.questions[i]) { sangCau(run, i); render(); } }
    else if (act === "submit") {
      giuCau(run);
      const con = run.questions.filter((x, i) => !run.luu[i] || !daXong(x, run.luu[i])).length;
      if (con) openConfirm("Nộp bài bây giờ?", `Em còn ${con} câu chưa làm.`, nopBai, "Nộp bài", "Làm tiếp"); else nopBai();
    }
  }

  // ==================== EVENT LISTENERS ====================
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    if (btn.dataset.hl || btn.dataset.doc || btn.dataset.ta || btn.dataset.en || btn.dataset.w || btn.dataset.db && !RUNS[screen]) return;
    if ((btn.dataset.run || btn.dataset.db) && RUNS[screen]) { xuLyBai(btn); return; }
    if (btn.dataset.nhomAnh !== undefined) { nhomAnh = Number(btn.dataset.nhomAnh); changHome = null; render(true); return; }
    if (btn.dataset.ky) { kyHome = Number(btn.dataset.ky); nhomAnh = null; changHome = null; render(true); return; }
    if (btn.dataset.mon) { monHome = btn.dataset.mon; changHome = null; render(true); return; }
    if (btn.dataset.chang) { if (changHome === btn.dataset.chang) { openModule(changHome); return; } changHome = btn.dataset.chang; render(true); const el = appView.querySelector(`[data-chang="${changHome}"]`); if (el) el.focus({ preventScroll: true }); if (window.innerWidth < 760) appView.querySelector(".chang").scrollIntoView({ block: "nearest", behavior: "smooth" }); return; }
    if (btn.dataset.thi) { openExam(btn.dataset.thi, true); return; }
    if (btn.id === "brandHomeBtn") {
      navigateSafely(() => { screen = "home"; render(); });
      return;
    }
    if (btn.id === "headerPlayerSwitch") {
      navigateSafely(() => switchCharacter(otherCharId()));
      return;
    }
    if (btn.dataset.nav) {
      const dest = btn.dataset.nav;
      navigateSafely(() => { window.HocLieu.veDau(dest); window.NangCao.veDau(); screen = dest === "tudien" ? "tienganh" : dest; manTruoc = ""; render(); });
      return;
    }
    if (btn.dataset.character) {
      switchCharacter(btn.dataset.character);
      return;
    }
    if (btn.dataset.course) {
      selectedCourse = selectedCourse === btn.dataset.course ? null : btn.dataset.course;
      render();
      return;
    }
    if (btn.dataset.stage) {
      selectedStage = btn.dataset.stage;
      render();
      return;
    }
    if (btn.dataset.tipsTab) {
      tipsTab = btn.dataset.tipsTab;
      render();
      return;
    }
    if (btn.dataset.convCat) {
      const cat = btn.dataset.convCat;
      const cfg = CONVERTER_UNITS[cat];
      if (cfg) {
        converterState = { cat, val: cfg.defaultVal, from: cfg.defaultFrom, val2: cfg.defaultVal2, from2: cfg.defaultFrom2, to: cfg.defaultTo };
        render();
      }
      return;
    }
    if (btn.dataset.convSwap) {
      const tmp = converterState.from;
      converterState.from = converterState.to;
      converterState.to = tmp;
      converterState.val2 = "";
      render();
      return;
    }
    if (btn.dataset.convPreset) {
      const [cat, val, from, val2, from2, to] = btn.dataset.convPreset.split("|");
      if (CONVERTER_UNITS[cat]) {
        converterState = { cat, val, from, val2, from2, to };
        render();
      }
      return;
    }
    if (btn.dataset.storyFilter && screen !== "fun") {
      storiesFilter = btn.dataset.storyFilter;
      activeStoryId = null;
      render();
      return;
    }
    if (btn.dataset.openStory) {
      activeStoryId = btn.dataset.openStory;
      render();
      return;
    }
    if (btn.dataset.closeStory) {
      activeStoryId = null;
      render();
      return;
    }
    if (btn.dataset.module) {
      openModule(btn.dataset.module);
      return;
    }
    if (btn.dataset.exam) {
      openExam(btn.dataset.exam);
      return;
    }
    if (btn.dataset.compareFilter) {
      compareFilter = btn.dataset.compareFilter;
      render();
      return;
    }
    if (btn.dataset.funTab) {
      funTab = btn.dataset.funTab;
      render();
      return;
    }
    if (btn.dataset.fableFilter) {
      fableFilter = btn.dataset.fableFilter;
      render();
      return;
    }
    if (btn.dataset.storyFilter) {
      storyFilter = btn.dataset.storyFilter;
      render();
      return;
    }
    if (btn.dataset.riddleAct) {
      const act = btn.dataset.riddleAct;
      const kind = btn.dataset.riddleKind === "folk" ? "folk" : "riddles";
      const { deck, list } = getDeck(kind);
      const realIdx = deck.order[deck.idx] ?? 0;
      const r = list[realIdx];
      const inpEl = document.getElementById("riddleAnswerInput");
      if (inpEl) deck.input = inpEl.value;
      if (act === "check") {
        const val = String(deck.input || "").trim();
        if (!val) {
          showToast("Em hãy nhập câu trả lời trước, hoặc bấm Xem đáp án chuẩn nhé!");
          if (inpEl) inpEl.focus();
          return;
        }
        const ok = matchRiddleAnswer(val, r);
        deck.results[r.id] = { userAnswer: val, isCorrect: ok, revealedOnly: false };
        playVoice(ok ? "correct" : "wrong");
        render();
        return;
      }
      if (act === "reveal") {
        const val = String(deck.input || "").trim();
        const ok = val ? matchRiddleAnswer(val, r) : false;
        deck.results[r.id] = { userAnswer: val, isCorrect: ok, revealedOnly: !val };
        if (val) playVoice(ok ? "correct" : "wrong");
        render();
        return;
      }
      if (act === "hint") {
        deck.showHint = !deck.showHint;
        render();
        return;
      }
      if (act === "prev" && deck.idx > 0) {
        deck.idx--;
        const nextR = list[deck.order[deck.idx]];
        deck.input = deck.results[nextR.id]?.userAnswer || "";
        deck.showHint = false;
        render();
        return;
      }
      if (act === "next" && deck.idx < list.length - 1) {
        deck.idx++;
        const nextR = list[deck.order[deck.idx]];
        deck.input = deck.results[nextR.id]?.userAnswer || "";
        deck.showHint = false;
        render();
        return;
      }
      if (act === "shuffle") {
        shuffleDeck(kind);
        showToast("🔀 Đã trộn ngẫu nhiên " + list.length + " câu đố!");
        render();
        return;
      }
      if (act === "clear") {
        delete deck.results[r.id];
        deck.input = "";
        render();
        const freshInp = document.getElementById("riddleAnswerInput");
        if (freshInp) freshInp.focus();
        return;
      }
      if (act === "jump") {
        const jEl = document.getElementById("riddleJumpInput");
        const num = parseInt(jEl && jEl.value, 10);
        if (!Number.isFinite(num) || num < 1 || num > list.length) {
          showToast("Em hãy nhập số câu từ 1 đến " + list.length + " nhé!");
          return;
        }
        deck.idx = num - 1;
        const targetR = list[deck.order[deck.idx]];
        deck.input = deck.results[targetR.id]?.userAnswer || "";
        deck.showHint = false;
        render();
        return;
      }
      if (act === "reset") {
        resetDeck(kind);
        showToast("🔄 Đã làm mới từ Câu 1!");
        render();
        return;
      }
      return;
    }
    if (btn.dataset.riddle) {
      const id = btn.dataset.riddle;
      if (openedRiddles.has(id)) openedRiddles.delete(id);
      else { openedRiddles.add(id); playSynth("correct"); }
      render();
      return;
    }
    if (btn.dataset.startGame) {
      startMiniGame(btn.dataset.startGame);
      return;
    }
    if (btn.dataset.jumpType) {
      const t = btn.dataset.jumpType;
      const id = btn.dataset.jumpId;
      if (t === "module") openModule(id);
      else if (t === "exam") openExam(id);
      else if (t === "game") startMiniGame(id);
      return;
    }
    if (btn.dataset.rematchType) {
      const t = btn.dataset.rematchType;
      const id = btn.dataset.rematchId;
      store.activeCharacter = otherCharId();
      saveState();
      showToast("Đến lượt " + currentChar().name + " rồi!");
      if (t === "module") openModule(id);
      else if (t === "exam") openExam(id);
      else if (t === "daily") beginDaily();
      else if (t === "game") startMiniGame(id);
      return;
    }

    // Mini-game answer handlers
    if (btn.dataset.gameAns !== undefined && gameState && !gameState.finished) {
      const idx = Number(btn.dataset.gameAns);
      const prof = currentProfile();
      prof.totalAnswered += 1;
      if (gameState.id === "math-race") {
        if (idx === gameState.current.answer) {
          gameState.combo += 1;
          gameState.score += 10 + Math.min(10, gameState.combo * 2);
          prof.totalCorrect += 1;
          playVoice("correct");
        } else {
          gameState.combo = 0;
          playVoice("wrong");
        }
        gameState.current = makeMathRaceQuestion();
        render();
        return;
      }
      if (["clock-hero", "spelling-doc", "unit-master", "roman-quest", "proverb-match"].includes(gameState.id)) {
        const q = gameState.questions[gameState.index];
        if (idx === q.answer) {
          gameState.score += 1;
          prof.totalCorrect += 1;
          gameState.feedback = "";
          playVoice("correct");
        } else {
          playVoice("wrong");
          gameState.feedback = q.explain || `Đáp án đúng là: ${q.options[q.answer]}`;
        }
        if (gameState.index >= gameState.questions.length - 1) finishMiniGame();
        else { gameState.index += 1; render(); }
        return;
      }
    }

    if (btn.dataset.gameCat && gameState && !gameState.finished && gameState.id === "word-hunter") {
      const cat = btn.dataset.gameCat;
      const q = gameState.questions[gameState.index];
      const prof = currentProfile();
      prof.totalAnswered += 1;
      if (cat === q.cat) {
        gameState.score += 1;
        prof.totalCorrect += 1;
        gameState.feedback = "";
        playVoice("correct");
      } else {
        playVoice("wrong");
        gameState.feedback = q.explain;
      }
      if (gameState.index >= gameState.questions.length - 1) finishMiniGame();
      else { gameState.index += 1; render(); }
      return;
    }

    const action = btn.dataset.action;
    if (action === "back-home") {
      navigateSafely(() => { screen = "home"; render(); });
    } else if (action === "start-daily") {
      beginDaily();
    } else if (action === "start-sai") {
      batDauSai();
    } else if (action === "retry-module") {
      openModule(quiz.moduleId);
    } else if (action === "refresh-module") {
      openModule(quiz.moduleId);
      showToast("Đã đổi sang 20 câu mới.");
    } else if (action === "retry-exam") {
      openExam(examRun.examId, examRun.mock);
    } else if (action === "refresh-exam") {
      openExam(examRun.examId);
      showToast("Đã đổi sang đề mới.");
    } else if (action === "reset-scores") {
      openConfirm(
        "Xóa điểm của cả hai bé?",
        "Điểm, sao, khu vườn, truyện và sổ câu sai của cả Cherry và Berry sẽ về 0, không lấy lại được. Công viên chung, báo cáo tuần và các đoạn văn đã viết vẫn được giữ.",
        () => {
          ["cherry", "berry"].forEach((id) => { const cu = store.profiles[id]; store.profiles[id] = { ...emptyProfile(), writingDrafts: cu.writingDrafts, viet: cu.viet, nhatKy: cu.nhatKy, capNhat: cu.capNhat }; });
          saveState();
          showToast("Đã xóa điểm của Cherry và Berry.");
          render();
        },
        "Xóa điểm",
        "Giữ nguyên"
      );
    }
  });

  // Auto-save writing draft per character + live custom unit converter
  appView.addEventListener("input", (e) => {
    if (e.target && e.target.id === "writingDraftInput") {
      const modId = e.target.dataset.moduleId;
      if (modId) {
        currentProfile().writingDrafts[modId] = e.target.value;
        saveState();
      }
    } else if (e.target && e.target.id === "convInput") {
      converterState.val = e.target.value;
      updateConverterDisplay();
    } else if (e.target && e.target.id === "convInput2") {
      converterState.val2 = e.target.value;
      updateConverterDisplay();
    }
  });

  appView.addEventListener("change", (e) => {
    if (e.target && e.target.id === "convFrom") {
      converterState.from = e.target.value;
      updateConverterDisplay();
    } else if (e.target && e.target.id === "convFrom2") {
      converterState.from2 = e.target.value;
      updateConverterDisplay();
    } else if (e.target && e.target.id === "convTo") {
      converterState.to = e.target.value;
      updateConverterDisplay();
    }
  });

  // Eye-comfort background theme switcher
  const BG_THEME_KEY = "sao-hoc-gioi-bg-theme";
  const BG_THEME_NAMES = {
    paper: "Hồng phấn",
    sage: "Bạc hà",
    stone: "Kem vani",
    slate: "Oải hương"
  };
  function applyBgTheme(theme, announce) {
    const valid = BG_THEME_NAMES[theme] ? theme : "paper";
    document.body.dataset.bg = valid;
    document.querySelectorAll("#bgSwitcher .bg-dot").forEach((dot) => {
      const isMatch = dot.dataset.bgTheme === valid;
      dot.classList.toggle("active", isMatch);
      dot.setAttribute("aria-pressed", String(isMatch));
    });
    try {
      localStorage.setItem(BG_THEME_KEY, valid);
    } catch (_) {}
    if (announce) {
      showToast("Đã chọn nền " + BG_THEME_NAMES[valid] + ".");
    }
  }
  const bgSwitcherEl = document.getElementById("bgSwitcher");
  if (bgSwitcherEl) {
    let savedBg = "paper";
    try {
      const stored = localStorage.getItem(BG_THEME_KEY);
      if (stored && BG_THEME_NAMES[stored]) savedBg = stored;
    } catch (_) {}
    applyBgTheme(savedBg, false);
    bgSwitcherEl.addEventListener("click", (ev) => {
      const dot = ev.target.closest(".bg-dot[data-bg-theme]");
      if (!dot) return;
      applyBgTheme(dot.dataset.bgTheme, true);
    });
  }

  soundToggle.addEventListener("click", () => {
    store.soundEnabled = !store.soundEnabled;
    saveState();
    nhac.refresh();
    showToast(store.soundEnabled ? "Đã bật âm thanh." : "Đã tắt âm thanh.");
  });

  confirmCancelBtn.addEventListener("click", closeConfirm);
  confirmOkBtn.addEventListener("click", () => {
    const fn = pendingConfirmAction;
    closeConfirm();
    if (typeof fn === "function") fn();
  });

  installButton.addEventListener("click", async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      return;
    }
    installModal.classList.remove("hidden");
  });
  installClose.addEventListener("click", () => installModal.classList.add("hidden"));
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredInstallPrompt = e; });
  window.addEventListener("appinstalled", () => { installButton.hidden = true; });
  if (window.claude || window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true) {
    installButton.hidden = true;
  }
  if ("serviceWorker" in navigator && location.protocol !== "file:" && !window.claude) {
    // Tự cập nhật bản cài trên máy: xem cap-nhat.js.
    window.CapNhat.chay({ man: () => screen, ranh: () => screen === "home" });
  }

  document.addEventListener("keydown", (ev) => {
    const run = RUNS[screen] && RUNS[screen]();
    if (!run || run.finished || run.checked || !run.questions.length || /INPUT|TEXTAREA|SELECT/.test(ev.target.tagName)) return;
    const q = run.questions[run.index];
    if (q.kieu === "nhap") {
      const k = /^\d$/.test(ev.key) ? ev.key : ev.key === "Backspace" ? "xoa" : "";
      if (k) { ev.preventDefault(); window.DangBai.phim(k, q, run); render(true); return; }
    }
    if (ev.key === "Enter" && ev.target.tagName !== "BUTTON") { const b = appView.querySelector('[data-run="check"]:not(:disabled)'); if (b) b.click(); }
  });

  appView.addEventListener("input", (ev) => {
    const inp = ev.target && ev.target.closest && ev.target.closest("input[data-riddle-input]");
    if (!inp) return;
    const kind = inp.dataset.riddleInput === "folk" ? "folk" : "riddles";
    riddleDecks[kind].input = inp.value;
  });
  appView.addEventListener("keydown", (ev) => {
    if (ev.key !== "Enter") return;
    const inp = ev.target && ev.target.closest && ev.target.closest("input[data-riddle-input]");
    if (!inp) return;
    ev.preventDefault();
    const kind = inp.dataset.riddleInput === "folk" ? "folk" : "riddles";
    const checkBtn = appView.querySelector('button[data-riddle-act="check"][data-riddle-kind="' + kind + '"]');
    if (checkBtn) checkBtn.click();
  });

  render();
})();
