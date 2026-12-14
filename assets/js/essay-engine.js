/* ==========================================================================
   Shared Essay Generator, Auto-Grader (KaTeX) & 40-Q Mock Exam Builder
   Works both in Browser (window.ESSAY_ENGINE) and Node (module.exports)
   ========================================================================== */

(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ESSAY_ENGINE = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : window, function () {
  "use strict";

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Format number with Vietnamese decimal comma for LaTeX: 7.98 -> "7{,}98"
  function fmtTex(num, decimals = 2) {
    const fixed = Number(num).toFixed(decimals);
    const trimmed = fixed.replace(/\.?0+$/, "");
    return trimmed.replace(".", "{,}");
  }

  // Format number for plain UI display: 7.98 -> "7,98"
  function fmtUi(num, decimals = 2) {
    const fixed = Number(num).toFixed(decimals);
    return fixed.replace(/\.?0+$/, "").replace(".", ",");
  }

  // Parse user input accepting both comma and dot decimal separators
  function parseNumber(raw) {
    if (raw === null || raw === undefined) return NaN;
    const cleaned = String(raw).trim().replace(/\s+/g, "").replace(",", ".");
    if (!cleaned) return NaN;
    return Number(cleaned);
  }

  // Unit conversion to base unit
  const UNIT_TO_BASE = {
    // Frequency -> MHz
    MHz: (v) => v,
    kHz: (v) => v / 1e3,
    Hz: (v) => v / 1e6,
    // Bitrate -> Mbps
    Mbps: (v) => v,
    kbps: (v) => v / 1e3,
    bps: (v) => v / 1e6,
    // Power -> dBW
    dBW: (v) => v,
    dBm: (v) => v - 30,
    // Loss -> dB
    dB: (v) => v,
    // Dimensionless
    "": (v) => v,
    // Distance -> m
    m: (v) => v,
    cm: (v) => v / 100,
    km: (v) => v * 1000,
    // Time -> us
    "μs": (v) => v,
    ns: (v) => v / 1000,
    ms: (v) => v * 1000,
  };

  function gradeField(rawValue, selectedUnit, fieldDef) {
    const num = parseNumber(rawValue);
    if (Number.isNaN(num) || !Number.isFinite(num)) {
      return { ok: false, empty: true, userVal: null, expected: fieldDef.expected };
    }
    const conv = UNIT_TO_BASE[selectedUnit] || ((v) => v);
    const valBase = conv(num);
    const exp = fieldDef.expected;
    const tol = Math.max(Math.abs(exp) * 0.01, 0.01);
    const ok = Math.abs(valBase - exp) <= tol;
    return { ok, empty: false, userVal: valBase, expected: exp };
  }

  /* ========================================================================
     BÀI 1: SHANNON
     ======================================================================== */
  function solveEssay1(fLow, fHigh, snrDb) {
    const B = fHigh - fLow; // MHz
    const snrLin = Math.pow(10, snrDb / 10);
    const logVal = Math.log2(1 + snrLin);
    const C = B * logVal; // Mbps

    return {
      id: 1,
      type: "numeric",
      title: "Bài tập 1: Dung lượng kênh truyền Shannon",
      params: { fLow, fHigh, snrDb },
      results: { B, snrLin, C },
      promptLatex: `Một kênh truyền thông có phổ tần từ $${fmtTex(fLow)}\\ \\text{MHz}$ đến $${fmtTex(fHigh)}\\ \\text{MHz}$. Tỷ số tín hiệu trên nhiễu đo được là $${fmtTex(snrDb)}\\ \\text{dB}$. Hãy xác định băng thông kênh truyền $B$, tính $\\text{SNR}$ dạng tuyến tính và tính dung lượng tối đa $C$ của kênh truyền.`,
      fields: [
        { key: "B", label: "Băng thông $B$", units: ["MHz", "kHz", "Hz"], defaultUnit: "MHz", expected: B, displayExp: `${fmtUi(B, 2)} MHz` },
        { key: "snrLin", label: "$\\text{SNR}$ tuyến tính", units: [""], defaultUnit: "", expected: snrLin, displayExp: fmtUi(snrLin, 2) },
        { key: "C", label: "Dung lượng tối đa $C$", units: ["Mbps", "kbps", "bps"], defaultUnit: "Mbps", expected: C, displayExp: `${fmtUi(C, 2)} Mbps` },
      ],
      solutionSteps: [
        {
          label: "Bước 1: Băng thông kênh truyền",
          math: `$$B = f_{\\text{cao}} - f_{\\text{thấp}} = ${fmtTex(fHigh)}\\ \\text{MHz} - ${fmtTex(fLow)}\\ \\text{MHz} = \\boxed{${fmtTex(B)}\\ \\text{MHz}}$$`,
        },
        {
          label: "Bước 2: Đổi SNR sang dạng tuyến tính",
          math: `$$\\text{SNR} = 10^{\\frac{${fmtTex(snrDb)}}{10}} = 10^{${fmtTex(snrDb / 10)}} \\approx \\boxed{${fmtTex(snrLin, 2)}}$$`,
        },
        {
          label: "Bước 3: Dung lượng tối đa của kênh truyền (Định lý Shannon)",
          math: `$$C = B \\cdot \\log_2(1 + \\text{SNR}) = ${fmtTex(B)} \\cdot \\log_2(1 + ${fmtTex(snrLin, 2)}) \\approx ${fmtTex(B)} \\cdot ${fmtTex(logVal, 3)} \\approx \\boxed{${fmtTex(C, 2)}\\ \\text{Mbps}}$$`,
        },
      ],
    };
  }

  function generateEssay1() {
    const fLow = pick([1, 2, 3, 4, 5, 6, 8, 10, 12]);
    const B = pick([1, 2, 3, 4, 5, 6, 8, 10]);
    const snrDb = pick([10, 12, 15, 20, 24, 30]);
    return solveEssay1(fLow, fLow + B, snrDb);
  }

  /* ========================================================================
     BÀI 2: SUY HAO & KHOẢNG CÁCH (FREE-SPACE PATH LOSS — CHƯƠNG 01)
     ======================================================================== */
  function solveEssay2(Ptx, Prx, lambda) {
    const PtxDbw = 10 * Math.log10(Ptx);
    const PrxDbw = 10 * Math.log10(Prx);
    const Ldb = PtxDbw - PrxDbw;
    const Llin = Ptx / Prx;
    const d = (lambda * Math.pow(10, Ldb / 20)) / (4 * Math.PI);

    return {
      id: 2,
      type: "numeric",
      title: "Bài tập 2: Suy hao truyền dẫn và khoảng cách truyền sóng",
      params: { Ptx, Prx, lambda },
      results: { PtxDbw, PrxDbw, Ldb, d },
      promptLatex: `Một hệ thống truyền thông không dây có công suất phát $P_{tx} = ${fmtTex(Ptx)}\\ \\text{W}$ và công suất thu $P_{rx} = ${fmtTex(Prx)}\\ \\text{W}$. Tính $P_{tx}$ và $P_{rx}$ theo $\\text{dBW}$, tính độ suy hao truyền dẫn $L$ theo $\\text{dB}$, và tính khoảng cách truyền sóng $d$ trong không gian tự do khi bước sóng $\\lambda = ${fmtTex(lambda)}\\ \\text{m}$.`,
      fields: [
        { key: "PtxDbw", label: "Công suất phát $P_{tx}$", units: ["dBW", "dBm"], defaultUnit: "dBW", expected: PtxDbw, displayExp: `${fmtUi(PtxDbw, 2)} dBW` },
        { key: "PrxDbw", label: "Công suất thu $P_{rx}$", units: ["dBW", "dBm"], defaultUnit: "dBW", expected: PrxDbw, displayExp: `${fmtUi(PrxDbw, 2)} dBW` },
        { key: "Ldb", label: "Độ suy hao $L$", units: ["dB"], defaultUnit: "dB", expected: Ldb, displayExp: `${fmtUi(Ldb, 2)} dB` },
        { key: "d", label: "Khoảng cách truyền sóng $d$", units: ["m", "cm", "km"], defaultUnit: "m", expected: d, displayExp: `${fmtUi(d, 3)} m` },
      ],
      solutionSteps: [
        {
          label: "Bước 1: Đổi công suất phát và thu sang đơn vị dBW",
          math: `$$P_{tx(dBW)} = 10\\log_{10}(${fmtTex(Ptx)}) \\approx \\boxed{${fmtTex(PtxDbw, 2)}\\ \\text{dBW}}, \\qquad P_{rx(dBW)} = 10\\log_{10}(${fmtTex(Prx)}) \\approx \\boxed{${fmtTex(PrxDbw, 2)}\\ \\text{dBW}}$$`,
        },
        {
          label: "Bước 2: Tính độ suy hao truyền dẫn theo dB",
          math: `$$L_{dB} = P_{tx(dBW)} - P_{rx(dBW)} = ${fmtTex(PtxDbw, 2)} - (${fmtTex(PrxDbw, 2)}) \\approx \\boxed{${fmtTex(Ldb, 2)}\\ \\text{dB}} \\quad \\left(L = \\dfrac{P_{tx}}{P_{rx}} = ${fmtTex(Llin, 2)}\\right)$$`,
        },
        {
          label: "Bước 3: Khoảng cách truyền sóng (công thức suy hao không gian tự do Chương 01, với $G_t = G_r = 1$)",
          math: `$$L_{dB} = 20\\log_{10}\\left(\\dfrac{4\\pi d}{\\lambda}\\right) \\Rightarrow d = \\dfrac{\\lambda \\cdot 10^{\\frac{L_{dB}}{20}}}{4\\pi} = \\dfrac{${fmtTex(lambda)} \\cdot \\sqrt{${fmtTex(Llin, 2)}}}{4\\pi} \\approx \\boxed{${fmtTex(d, 3)}\\ \\text{m}}$$`,
        },
      ],
    };
  }

  function generateEssay2() {
    const Ptx = pick([20, 40, 50, 80, 100, 120, 160, 200]);
    const validPrx = [0.05, 0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 1, 2].filter((p) => Ptx >= p * 10);
    const Prx = pick(validPrx);
    const lambda = pick([0.1, 0.25, 0.5, 1, 2]);
    return solveEssay2(Ptx, Prx, lambda);
  }

  /* ========================================================================
     BÀI 3: MIỀN THỜI GIAN & TẦN SỐ (SÓNG VUÔNG 1010... — CHƯƠNG 01)
     ======================================================================== */
  function solveEssay3(R, n) {
    const Tbit = 1 / R; // us (since R is in Mbps)
    const T = 2 * Tbit; // us
    const f0 = R / 2; // MHz
    const fn = n * f0; // MHz
    const B = fn - f0; // MHz (giáo trình Ch.01 tr. 23 & 26: B = f_cao - f_thap)

    return {
      id: 3,
      type: "numeric",
      title: "Bài tập 3: Biểu diễn tín hiệu số trong miền thời gian và tần số",
      params: { R, n },
      results: { Tbit, f0, fn, B },
      promptLatex: `Một tín hiệu số dạng sóng vuông (chuỗi bit luân phiên 1010…) truyền với tốc độ dữ liệu $R = ${fmtTex(R)}\\ \\text{Mbps}$. Hãy tính thời gian truyền 1 bit ($T_{bit}$), tần số cơ bản ($f_0$), tần số họa âm bậc $${n}$ ($f_${n}$) và băng thông tín hiệu $B$ khi xét đến họa âm bậc $${n}$.`,
      fields: [
        { key: "Tbit", label: "Thời gian 1 bit $T_{bit}$", units: ["μs", "ns", "ms"], defaultUnit: "μs", expected: Tbit, displayExp: `${fmtUi(Tbit, 3)} μs` },
        { key: "f0", label: "Tần số cơ bản $f_0$", units: ["MHz", "kHz"], defaultUnit: "MHz", expected: f0, displayExp: `${fmtUi(f0, 2)} MHz` },
        { key: "fn", label: `Họa âm bậc ${n} ($f_${n}$)`, units: ["MHz", "kHz"], defaultUnit: "MHz", expected: fn, displayExp: `${fmtUi(fn, 2)} MHz` },
        { key: "B", label: "Băng thông tín hiệu $B$", units: ["MHz", "kHz"], defaultUnit: "MHz", expected: B, displayExp: `${fmtUi(B, 2)} MHz` },
      ],
      solutionSteps: [
        {
          label: "Bước 1: Thời gian truyền một bit",
          math: `$$T_{bit} = \\dfrac{1}{R} = \\dfrac{1}{${fmtTex(R)} \\cdot 10^{6}} = \\boxed{${fmtTex(Tbit, 3)}\\ \\mu\\text{s}}$$`,
        },
        {
          label: "Bước 2: Tần số cơ bản (sóng vuông 1010… có chu kỳ $T = 2 \\cdot T_{bit}$)",
          math: `$$T = 2 \\cdot T_{bit} = ${fmtTex(T, 3)}\\ \\mu\\text{s} \\Rightarrow f_0 = \\dfrac{1}{T} = \\dfrac{R}{2} = \\boxed{${fmtTex(f0, 2)}\\ \\text{MHz}}$$`,
        },
        {
          label: `Bước 3: Tần số họa âm bậc ${n}`,
          math: `$$f_${n} = ${n} \\cdot f_0 = ${n} \\cdot ${fmtTex(f0, 2)}\\ \\text{MHz} = \\boxed{${fmtTex(fn, 2)}\\ \\text{MHz}}$$`,
        },
        {
          label: `Bước 4: Băng thông tín hiệu (theo định nghĩa giáo trình Chương 01 tr. 23 & 26: $B = f_{\\text{cao}} - f_{\\text{thấp}}$)`,
          math: `$$B = f_${n} - f_0 = ${fmtTex(fn, 2)}\\ \\text{MHz} - ${fmtTex(f0, 2)}\\ \\text{MHz} = \\boxed{${fmtTex(B, 2)}\\ \\text{MHz}}$$`,
        },
      ],
    };
  }

  function generateEssay3() {
    const R = pick([1, 2, 4, 5, 8, 10]);
    const n = pick([3, 5]);
    return solveEssay3(R, n);
  }

  /* ========================================================================
     BÀI 4: VẬN DỤNG WI-FI CÔNG CỘNG (TỰ LUẬN CHỮ + CHECKLIST TỰ CHẤM)
     ======================================================================== */
  function generateEssay4() {
    const location = pick(["quán cà phê", "sân bay", "khách sạn", "thư viện trường", "trung tâm thương mại"]);
    const device = pick(["điện thoại thông minh", "laptop"]);
    return {
      id: 4,
      type: "text",
      title: "Bài tập 4: Vận dụng — An toàn khi sử dụng Wi-Fi công cộng",
      params: { location, device },
      promptLatex: `Một người dùng sử dụng **${device}** để kết nối Wi-Fi miễn phí tại **${location}** nhằm truy cập Internet, đăng nhập tài khoản email và thực hiện giao dịch trực tuyến. Hãy trình bày: (1) 3 nguy cơ mất an toàn thông tin; (2) 3 biện pháp bảo vệ; (3) 2 việc cần thực hiện ngay khi phát hiện dấu hiệu bị truy cập trái phép.`,
      checklist: [
        { group: "3 Nguy cơ", text: "Nghe lén lưu lượng (Sniffing) do Wi-Fi công cộng mở / không mã hóa riêng lẻ" },
        { group: "3 Nguy cơ", text: "Điểm truy cập giả mạo (Evil Twin / Rogue AP) và tấn công trung gian (MITM) đánh cắp mật khẩu/OTP" },
        { group: "3 Nguy cơ", text: "Chiếm phiên đăng nhập (Session Hijacking) hoặc phát tán mã độc qua mạng dùng chung / Captive Portal giả" },
        { group: "3 Biện pháp", text: "Sử dụng VPN mã hóa đường truyền (hoặc chuyển sang 4G/5G cho giao dịch nhạy cảm)" },
        { group: "3 Biện pháp", text: "Kiểm tra kết nối HTTPS hợp lệ (không bỏ qua cảnh báo chứng chỉ) và bật xác thực 2 yếu tố (2FA/MFA)" },
        { group: "3 Biện pháp", text: "Tắt tự động kết nối Wi-Fi (Auto-connect), tắt chia sẻ file/Bluetooth và cập nhật hệ điều hành" },
        { group: "2 Việc làm ngay", text: "Ngắt kết nối mạng ngay lập tức (tắt Wi-Fi / bật Chế độ máy bay) để cắt phiên của kẻ tấn công" },
        { group: "2 Việc làm ngay", text: "Dùng thiết bị/mạng sạch đổi mật khẩu quan trọng, đăng xuất tất cả phiên (Revoke sessions), báo ngân hàng & quét mã độc" },
      ],
    };
  }

  function generateById(id) {
    if (id === 1) return generateEssay1();
    if (id === 2) return generateEssay2();
    if (id === 3) return generateEssay3();
    return generateEssay4();
  }

  /* ========================================================================
     40-QUESTION MOCK EXAM BUILDER (14 Mandatory Goc + 26 Balanced Random)
     ======================================================================== */
  function buildMockExam(subject) {
    const gocList = [];
    const nonGocByChapter = {};

    const baseChapters = subject.chapters.filter((ch) => !ch.excludeFromExam);
    const allByChapter = {};

    for (const ch of baseChapters) {
      nonGocByChapter[ch.id] = [];
      allByChapter[ch.id] = [];
      for (const q of ch.questions) {
        const entry = { ...q, chapterId: ch.id, chapterCode: ch.code, chapterTitle: ch.title };
        allByChapter[ch.id].push(entry);
        if (q.goc) gocList.push(entry);
        else nonGocByChapter[ch.id].push(entry);
      }
    }

    let selected40 = [];

    if (gocList.length <= 40) {
      // Subject with <= 40 mandatory goc questions (e.g., ATTT-KODAY: 14 goc + 26 random)
      const neededRandom = 40 - gocList.length;
      const pickedRandom = [];
      const remainingPool = [];

      for (const ch of baseChapters) {
        const pool = shuffle(nonGocByChapter[ch.id]);
        if (pool.length > 0) {
          pickedRandom.push(pool[0]);
          remainingPool.push(...pool.slice(1));
        }
      }

      const extraNeeded = Math.max(0, neededRandom - pickedRandom.length);
      pickedRandom.push(...shuffle(remainingPool).slice(0, extraNeeded));
      selected40 = [...gocList, ...pickedRandom];
    } else {
      // Subject with large review bank > 40 goc questions (e.g., DES-OOP: 145 review + applied slide Qs)
      // Balance across all chapters: ~70% review (goc) + ~30% applied slide, at least 4 per chapter
      const usedIds = new Set();
      const chCount = baseChapters.length;
      const minPerCh = Math.max(2, Math.floor(40 / chCount) - 2);

      for (const ch of baseChapters) {
        const chGoc = shuffle(allByChapter[ch.id].filter((q) => q.goc));
        const chApp = shuffle(allByChapter[ch.id].filter((q) => !q.goc));
        const wantApp = Math.min(chApp.length, chGoc.length === 0 ? minPerCh : Math.max(2, Math.round(minPerCh * 0.35)));
        const wantGoc = Math.min(chGoc.length, Math.max(0, minPerCh - wantApp));

        for (const q of [...chGoc.slice(0, wantGoc), ...chApp.slice(0, wantApp)]) {
          if (!usedIds.has(q.id)) {
            usedIds.add(q.id);
            selected40.push(q);
          }
        }
      }

      // Fill remaining slots up to 40 (prefer ~70% goc, ~30% applied)
      const remGoc = shuffle(gocList.filter((q) => !usedIds.has(q.id)));
      const remApp = shuffle(
        baseChapters.flatMap((ch) => nonGocByChapter[ch.id]).filter((q) => !usedIds.has(q.id))
      );
      while (selected40.length < 40 && (remGoc.length || remApp.length)) {
        const pickApp = remApp.length > 0 && (Math.random() < 0.3 || remGoc.length === 0);
        const nextQ = pickApp ? remApp.shift() : remGoc.shift();
        if (nextQ && !usedIds.has(nextQ.id)) {
          usedIds.add(nextQ.id);
          selected40.push(nextQ);
        }
      }
    }

    // Combine all 40, shuffle question order AND shuffle option order A/B/C/D
    const letters = ["A", "B", "C", "D", "E", "F"];
    const questions = shuffle(selected40).map((q, idx) => {
      const shuffledOpts = shuffle(q.options);
      const oldToNew = {};
      const remappedOpts = shuffledOpts.map((o, i) => {
        oldToNew[o.key] = letters[i];
        return { key: letters[i], text: o.text };
      });
      const remappedAns = q.dapAn.map((a) => oldToNew[a]).sort();

      return {
        ...q,
        examIndex: idx + 1,
        options: remappedOpts,
        dapAn: remappedAns,
      };
    });

    const hasEssays = Array.isArray(subject.essays) && subject.essays.length > 0;
    return {
      questions,
      essays: hasEssays ? [generateEssay1(), generateEssay2(), generateEssay3(), generateEssay4()] : [],
    };
  }

  return {
    parseNumber,
    gradeField,
    solveEssay1,
    solveEssay2,
    solveEssay3,
    generateEssay1,
    generateEssay2,
    generateEssay3,
    generateEssay4,
    generateById,
    buildMockExam,
  };
});
