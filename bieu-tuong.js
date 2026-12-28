// Biểu tượng nét tròn 48 x 48, dùng chung cho thanh trên, bản đồ, sơ đồ và các góc học tập. Gọi: BieuTuong.ve("ten")
(() => {
  "use strict";
  const t = (x, y, s, c) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${c}</text>`;
  const I = {
    /* chặng Toán */
    "m-numbers-1000": t(24, 32, 20, "123"),
    "m-tables": '<path d="m11 13 10 10M21 13 11 23M29 18h11M34.500 30v.1M29 36h11M34.500 42v.1M10 36h12"/>',
    "m-shapes": '<path d="M6 21 16 5l10 16zM29 8h12v12H29z"/><circle cx="16" cy="34" r="8"/><path d="m35 26 8 6-3 10H30l-3-10z"/>',
    "m-multiply-divide": '<circle cx="15" cy="15" r="8"/><circle cx="33" cy="15" r="8"/><circle cx="15" cy="33" r="8"/><path d="M33 26v14M26 33h14"/>',
    "m-measure": '<path d="M6 30 30 6l12 12-24 24zM13 23l4 4M19 17l6 6M25 11l4 4"/>',
    "m-10000": '<path d="M6 42V22h12v20M18 42V8h14v34M32 42V18h10v24M4 42h40M24 15h2M24 23h2M24 31h2M11 29h2M36 26h2"/>',
    "m-100000": '<rect x="7" y="9" width="22" height="24" rx="4"/><path d="M29 17h7l6 8v8H29M12 16h12M12 23h12"/><circle cx="16" cy="37" r="4"/><circle cx="35" cy="37" r="4"/>',
    "m-time-data": '<circle cx="24" cy="26" r="16"/><path d="M24 16v10l7 5M10 8 5 13M38 8l5 5"/>',
    /* chặng Tiếng Việt */
    "v-experiences": '<path d="M24 42V22M24 28C12 28 8 20 8 13c10 0 16 5 16 15zM24 22c0-9 6-14 16-14 0 9-6 14-16 14zM14 42h20"/>',
    "v-school": '<path d="M6 42V22h11M42 42V22H31M17 42V17l7-6 7 6v25M4 42h40M24 11V4h8M21 42v-9h6v9"/>',
    "v-family": '<path d="M5 24 24 7l19 17M10 21v20h28V21M24 35c-7-5-8-8-6-10 2-2 5-1 6 1 1-2 4-3 6-1 2 2 1 5-6 10z"/>',
    "v-community": '<circle cx="15" cy="14" r="6"/><circle cx="33" cy="14" r="6"/><path d="M5 40v-6q0-9 10-9 6 0 9 5 3-5 9-5 10 0 10 9v6"/>',
    "v-nature": '<path d="M6 36a18 18 0 0 1 36 0M13 36a11 11 0 0 1 22 0M20 36a4 4 0 0 1 8 0M32 10l3-5M14 10l-3-5M24 8V3"/>',
    "v-life-lessons": '<path d="M17 34c-5-4-7-8-7-13a14 14 0 0 1 28 0c0 5-2 9-7 13zM18 40h12M21 45h6M20 22l4 4 4-4"/>',
    "v-country": '<path d="M10 44V6M10 8q8-5 16 0t14 0v20q-6 5-14 0t-16 0"/><path class="to" d="m25 12 2 4 4 .5-3 3 1 4-4-2-4 2 1-4-3-3 4-.5z"/>',
    "v-earth": '<circle cx="24" cy="24" r="18"/><path d="M8 18c6 0 8 4 13 3s2-8 7-9 6-3 6-3M12 37c2-5 6-7 11-6s4 6 3 10M33 38c0-6 3-8 8-8"/>',
    /* thanh trên và các góc */
    vuon: '<path d="M4 42h40M24 42V24"/><circle cx="24" cy="11" r="5"/><circle cx="16" cy="17" r="5"/><circle cx="32" cy="17" r="5"/><circle cx="24" cy="21" r="5"/><path d="M24 34c-8 0-10-4-10-8M24 36c8 0 10-4 10-8"/>',
    baihoc: '<path d="M24 13C19 8 12 7 5 8v29c7-1 14 0 19 5 5-5 12-6 19-5V8c-7-1-14 0-19 5zM24 13v29M11 16h6M11 23h6M31 16h6M31 23h6"/>',
    sodo: '<circle cx="24" cy="24" r="7"/><circle cx="8" cy="10" r="4"/><circle cx="40" cy="10" r="4"/><circle cx="8" cy="38" r="4"/><circle cx="40" cy="38" r="4"/><path d="m11 13 8 6M37 13l-8 6M11 35l8-6M37 35l-8-6"/>',
    loivan: '<path d="M6 8h36v24H24l-10 9v-9H6zM15 16v8M11 20h8M27 17h9M27 23h9"/>',
    vietvan: '<path d="M8 41 12 29 33 8l7 7-21 21zM12 29l7 7M28 13l7 7M24 42h18"/>',
    meohay: '<path d="M17 34c-5-4-7-8-7-13a14 14 0 0 1 28 0c0 5-2 9-7 13zM18 40h12M21 45h6"/>',
    truyen: '<path d="M10 6h24q4 0 4 4v28H14q-4 0-4 4zM10 42V10q0-4 4-4M38 38v6H14q-4 0-4-3"/><path class="to" d="m24 13 2 5 5 .5-4 3 1.500 5L24 24l-4.500 2.500 1.500-5-4-3 5-.5z"/>',
    tienganh: '<path d="M6 40 17 9l11 31M10 30h14M34 22c-6 0-8 4-8 9s3 9 8 9c4 0 7-4 7-9M41 22v18"/>',
    kinhlup: '<circle cx="21" cy="21" r="13"/><path d="m31 31 11 11"/>',
    nghe: '<path d="M12 30V22a12 12 0 0 1 24 0v8"/><rect x="7" y="27" width="8" height="13" rx="4"/><rect x="33" y="27" width="8" height="13" rx="4"/>',
    vuihoc: '<path d="M15 15h18q9 0 10 13t-6 11q-4 0-7-7H18q-3 7-7 7-7 2-6-11t10-13zM15 21v7M11.500 24.500h7M33 22h.1M36 27h.1"/>',
    causai: '<path d="M10 6h24l5 5v31H10zM17 19l8 8M25 19l-8 8M17 35h14"/>',
    congvien: '<circle cx="24" cy="19" r="14"/><path d="M24 5v28M10 19h28M14 9l20 20M34 9 14 29M24 19 13 43M24 19l11 24M9 43h30"/>',
    thidua: '<path d="M14 6h20v12a10 10 0 0 1-20 0zM14 10H6c0 8 3 11 8 11M34 10h8c0 8-3 11-8 11M24 28v8M15 42h18M19 36h10v6"/>',
    bangnhan: '<rect x="6" y="6" width="36" height="36" rx="6"/><path d="M18 6v36M30 6v36M6 18h36M6 30h36"/>',
    kheotay: '<circle cx="13" cy="35" r="6"/><circle cx="13" cy="13" r="6"/><path d="m18 17 23 18M18 31 41 13"/>',
    homnay: '<circle cx="24" cy="24" r="9"/><path d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M14 34l-4 4"/>',
    /* đề thi */
    "mid-hk1": '<path d="M24 44V26M24 26C10 28 6 18 8 8c8 0 10 4 16 8 6-4 8-8 16-8 2 10-2 20-16 18z"/>',
    "end-hk1": '<path d="M24 5 12 20h7L9 33h12v10h6V33h12L29 20h7z"/>',
    "mid-hk2": '<path d="M24 44V26M14 8c4 0 6 3 10 0 4 3 6 0 10 0 2 10-2 18-10 18S12 18 14 8zM24 40c-8 0-11-3-12-8M24 40c8 0 11-3 12-8"/>',
    "end-year": '<path d="M4 18 24 9l20 9-20 9zM12 23v11q12 8 24 0V23M42 19v13"/>',
    convenient: '<path d="M27 4 10 27h13l-3 17 18-24H25z"/>',
    /* nhánh sơ đồ */
    so: t(24, 32, 22, "12"), loa: '<path d="M7 19h7l11-9v28l-11-9H7zM32 18q5 6 0 12M37 12q10 12 0 24"/>', can: '<path d="M24 8v33M15 41h18M8 14h32M8 14 3 27h10zM40 14l-5 13h10z"/>',
    cong: '<path d="M24 9v30M9 24h30"/>', tim: '<path d="M24 41C10 31 6 24 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 7-4 14-18 24z"/>', nhan: '<path d="m13 13 22 22M35 13 13 35"/>', chia: '<path d="M9 24h30M24 12v.1M24 36v.1"/>',
    sao: '<path d="m24 5 6 12 13 2-9.500 9L36 41l-12-6.500L12 41l2.500-13L5 19l13-2z"/>', phan: '<circle cx="24" cy="24" r="18"/><path d="M24 6v18h18"/><path class="to" d="M24 24V6a18 18 0 0 1 18 18z"/>', but: '<path d="M8 40 12 28 32 8l8 8-20 20zM12 28l8 8M27 13l8 8"/>',
    tron: '<circle cx="24" cy="24" r="17"/><circle class="to" cx="24" cy="24" r="3"/><path d="M24 24h17"/>', goc: '<path d="M10 8v30h30M10 28h10v10"/>', vong: '<path d="M9 9h30v24H16M9 9v24M20 27l-6 6 6 6"/>', luoi: '<path d="M8 8h32v32H8zM19 8v32M29 8v32M8 19h32M8 29h32"/>',
    hop: '<path d="m24 5 17 9v20l-17 9-17-9V14zM7 14l17 9 17-9M24 23v20"/>', du: '<rect x="5" y="8" width="16" height="14" rx="5"/><rect x="27" y="8" width="16" height="14" rx="5"/><rect x="5" y="28" width="16" height="14" rx="5"/><path d="M35 31v8M31 35h8"/>', gap: '<path d="M6 12h10v8H6zM6 28h36v8H6zM18 28v8M30 28v8"/>',
    bac: '<path d="M5 42V32h12V22h12V12h14v30z"/>', thuoc: '<path d="M4 16h40v16H4zM12 16v7M20 16v9M28 16v7M36 16v9"/>', coc: '<path d="M10 8v28q0 6 6 6h12q6 0 6-6V8M10 22h24M34 14q8 0 8 8t-8 8"/>', nhiet: '<path d="M19 28V9a5 5 0 0 1 10 0v19a9 9 0 1 1-10 0zM24 18v18"/>',
    lama: t(24, 32, 21, "XV"), dongho: '<circle cx="24" cy="24" r="18"/><path d="M24 13v11l8 5"/>', lich: '<rect x="6" y="10" width="36" height="32" rx="5"/><path d="M6 20h36M15 5v9M33 5v9M14 28h4M22 28h4M30 28h4M14 35h4M22 35h4"/>', tien: '<rect x="4" y="13" width="40" height="23" rx="4"/><circle cx="24" cy="24.500" r="6"/><path d="M11 24.500h.1M37 24.500h.1"/>',
    bang: '<path d="M7 41h35M13 41V28M22 41V18M31 41V24M40 41V9"/>', tui: '<path d="M15 16Q4 27 8 37q2 6 8 6h16q6 0 8-6 4-10-7-21zM14 6q10 6 20 0l-3 10H17z"/>', hoa: '<circle cx="24" cy="24" r="5"/><circle cx="24" cy="12" r="7"/><circle cx="35" cy="21" r="7"/><circle cx="31" cy="34" r="7"/><circle cx="17" cy="34" r="7"/><circle cx="13" cy="21" r="7"/>',
    chay: '<circle cx="30" cy="8" r="4"/><path d="M14 20l8-6 8 4-6 12 8 5v10M24 30l-5 8H9M30 18l4 6h7"/>', mau: '<path d="M24 6a18 18 0 1 0 0 36c4 0 3-4 2-6-1-3 1-5 4-5h6c4 0 6-3 6-7C42 13 34 6 24 6z"/><circle class="to" cx="15" cy="20" r="2.500"/><circle class="to" cx="23" cy="14" r="2.500"/><circle class="to" cx="32" cy="17" r="2.500"/>',
    sach: '<path d="M24 13C19 8 12 7 5 8v29c7-1 14 0 19 5 5-5 12-6 19-5V8c-7-1-14 0-19 5zM24 13v29"/>', hoi: '<path d="M15 17a9 9 0 1 1 13 8c-3 2-4 3-4 7M24 40v.1"/>', phay: '<path d="M26 26q3 10-7 14"/><circle class="to" cx="24" cy="24" r="5"/>', haicham: '<circle class="to" cx="24" cy="15" r="5"/><circle class="to" cx="24" cy="34" r="5"/>',
    doi: '<path d="M7 17h30l-8-8M41 31H11l8 8"/>', nha: '<path d="M5 24 24 7l19 17M10 21v20h28V21M20 41V30h8v11"/>', nguoi: '<circle cx="24" cy="14" r="8"/><path d="M8 42q0-16 16-16t16 16"/>', mat: '<path d="M4 24q20-26 40 0-20 26-40 0z"/><circle cx="24" cy="24" r="6"/>',
    ngoac: '<path d="M8 28q0-12 9-16M8 28a5 5 0 1 0 9 0 5 5 0 0 0-9 0zM28 28q0-12 9-16M28 28a5 5 0 1 0 9 0 5 5 0 0 0-9 0z"/>', co: '<path d="M10 44V6M10 8q8-5 16 0t14 0v20q-6 5-14 0t-16 0"/>', la: '<path d="M10 38C6 16 20 8 41 8c1 21-9 33-29 27M9 42 30 19"/>', cam: '<circle cx="24" cy="24" r="18"/><path d="m11 11 26 26"/>',
    banh: '<path d="M6 21a18 13 0 0 1 36 0zM5 27h38M6 33h36v2q0 6-6 6H12q-6 0-6-6z"/>', gio: '<path d="M6 20h36l-5 22H11zM14 20 22 6M34 20 26 6"/>', nho: '<path d="M8 16h32v24H8zM8 16l6-9h20l6 9M20 25h8"/>'
  };
  const T = {
    "math-race": "convenient", "clock-hero": "dongho", "unit-master": "thuoc", "roman-quest": "lama", "word-hunter": "tim", "spelling-doc": "vietvan", "proverb-match": "doi",
    "them-bot": "cong", "hon-kem": "can", mot: "phan", hinh: "m-shapes"
  };
  window.BieuTuong = { co: k => !!(I[k] || I[T[k]]), ve: (k, cls = "") => `<svg class="bt ${cls}" viewBox="0 0 48 48" aria-hidden="true">${I[k] || I[T[k]] || I.sao}</svg>` };
})();
