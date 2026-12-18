/* ============================================================================
 * OMR MODULE — Phiếu trả lời trắc nghiệm chuẩn Bộ GD&ĐT 2025 & Chấm Scan tự động
 * Tác giả: Lớp Học Thầy Thọ (v4.342)
 * - Không dùng 4 ô vuông đen ở góc: chỉ dùng khung viền chữ nhật mảnh sạch đẹp.
 * - Dùng chung 1 hệ tọa độ (2100 x 2970 = 210mm x 297mm A4) cho cả in vector & quét OMR.
 * - Chạy 100% trên trình duyệt: tải file Scan PDF nhiều trang hoặc ảnh JPG/PNG.
 * ============================================================================ */
(function () {
  'use strict';

  var STORAGE_KEY = 'thaytho_omr_state_v1';
  var PDFJS_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
  var PDFJS_WORKER = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  var JSPDF_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
  var jspdfLoading = null;

  // Khung A4 chuẩn (10 đơn vị = 1 mm)
  var PAGE_W = 2100;
  var PAGE_H = 2970;
  // Khung viền mảnh ngoài (dùng làm mốc căn phẳng thay cho 4 ô đen ở góc)
  var BX = 80;
  var BY = 80;
  var BW = 1940;
  var BH = 2810;

  var TEMPLATES = {
    chem2025: {
      id: 'chem2025',
      name: 'Hóa học chuẩn Bộ 2025',
      desc: 'P.I: 18 câu • P.II: 4 câu Đ/S • P.III: 6 câu ngắn',
      subject: 'Hóa học',
      title: 'PHIẾU TRẢ LỜI TRẮC NGHIỆM',
      subtitle: 'KỲ THI / BÀI KIỂM TRA THEO CẤU TRÚC MỚI BỘ GD&ĐT 2025',
      p1: 18, p2: 4, p3: 6,
      sbdDigits: 4, codeDigits: 3,
      ptsP1: 0.25, ptsP3: 0.25,
      showBrand: true
    },
    math2025: {
      id: 'math2025',
      name: 'Toán học chuẩn Bộ 2025',
      desc: 'P.I: 12 câu • P.II: 4 câu Đ/S • P.III: 6 câu ngắn',
      subject: 'Toán học',
      title: 'PHIẾU TRẢ LỜI TRẮC NGHIỆM',
      subtitle: 'KỲ THI / BÀI KIỂM TRA THEO CẤU TRÚC MỚI BỘ GD&ĐT 2025',
      p1: 12, p2: 4, p3: 6,
      sbdDigits: 4, codeDigits: 3,
      ptsP1: 0.25, ptsP3: 0.5,
      showBrand: true
    },
    mc40: {
      id: 'mc40',
      name: 'Trắc nghiệm 40 câu (A/B/C/D)',
      desc: '40 câu nhiều lựa chọn — 0,25 đ/câu',
      subject: 'Hóa học',
      title: 'PHIẾU TRẢ LỜI TRẮC NGHIỆM',
      subtitle: 'BÀI KIỂM TRA TRẮC NGHIỆM KHÁCH QUAN',
      p1: 40, p2: 0, p3: 0,
      sbdDigits: 4, codeDigits: 3,
      ptsP1: 0.25, ptsP3: 0.25,
      showBrand: true
    },
    quiz15: {
      id: 'quiz15',
      name: 'Kiểm tra nhanh (15–30 phút)',
      desc: 'P.I: 15 câu • P.II: 2 câu Đ/S • P.III: 2 câu ngắn',
      subject: 'Hóa học',
      title: 'PHIẾU TRẢ LỜI TRẮC NGHIỆM',
      subtitle: 'BÀI KIỂM TRA THƯỜNG XUYÊN',
      p1: 15, p2: 2, p3: 2, p4Lines: 0,
      sbdDigits: 4, codeDigits: 3,
      ptsP1: 0.4, ptsP3: 0.5, maxP4: 0,
      showBrand: true
    },
    exam4parts: {
      id: 'exam4parts',
      name: 'Đề 4 phần (có Tự luận)',
      desc: 'P.I: 12 • P.II: 2 Đ/S • P.III: 4 ngắn • P.IV: Tự luận',
      subject: 'Toán học',
      title: 'PHIẾU TRẢ LỜI & TỰ LUẬN',
      subtitle: 'BÀI KIỂM TRA 4 PHẦN (TRẮC NGHIỆM + TỰ LUẬN)',
      p1: 12, p2: 2, p3: 4, p4Lines: 31, p4Pages: 3, p4Ruled: true,
      sbdDigits: 4, codeDigits: 3,
      ptsP1: 0.25, ptsP3: 0.25, maxP4: 3,
      showBrand: true
    }
  };

  var P2_STAIR = [0, 0.1, 0.25, 0.5, 1.0];
  var P1_OPTS = ['A', 'B', 'C', 'D'];
  var P2_SUBS = ['a', 'b', 'c', 'd'];

  var EXAM_PRESETS = [
    'Luyện tập trên lớp',
    'Phiếu làm bài tập',
    'Kiểm tra thường xuyên',
    'Kiểm tra 15 phút',
    'Kiểm tra giữa kì 1',
    'Kiểm tra cuối kì 1',
    'Kiểm tra giữa kì 2',
    'Kiểm tra cuối kì 2',
    'Thi thử vào 10',
    'Thi thử THPT QG'
  ];

  var DEFAULT_STATE = {
    cfg: Object.assign({}, TEMPLATES.chem2025, { sheetMode: 'bubble', showWorkLines: false, p4Pages: 3, p4Ruled: true, examName: 'Kiểm tra thường xuyên', examDate: '', examNote: '' }),
    activeTab: 'design', // design | keys | scan
    activeCode: '101',
    keys: {
      '101': { p1: {}, p2: {}, p3: {} }
    },
    threshold: 0.22 // ngưỡng độ đậm (0.12 - 0.38)
  };

  var state = loadState();
  var scanResults = []; // [{ id, fileName, pageNo, warpCanvas, overlayUrl, sbd, code, stuName, stuCls, raw, score, status, issues }]
  var activeResultIdx = -1;
  var pdfJsLoading = null;

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        return {
          cfg: Object.assign({}, DEFAULT_STATE.cfg, parsed.cfg || {}),
          activeTab: parsed.activeTab || 'design',
          activeCode: parsed.activeCode || '101',
          keys: (parsed.keys && typeof parsed.keys === 'object' && Object.keys(parsed.keys).length) ? parsed.keys : { '101': { p1: {}, p2: {}, p3: {} } },
          threshold: (typeof parsed.threshold === 'number') ? parsed.threshold : 0.22
        };
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function fmtNum(n) {
    var v = Math.round((Number(n) || 0) * 100) / 100;
    return String(v).replace('.', ',');
  }

  function normShortAns(v) {
    return String(v || '').trim().replace(/\./g, ',').replace(/\s+/g, '');
  }

  function lookupStudentByCode(code) {
    var c = String(code || '').trim().toUpperCase();
    if (!c) return null;
    try {
      if (Array.isArray(window.VERCEL_STUDENTS)) {
        for (var i = 0; i < window.VERCEL_STUDENTS.length; i++) {
          var s = window.VERCEL_STUDENTS[i];
          if (s && String(s.code || '').trim().toUpperCase() === c) return s;
        }
      }
    } catch (e) {}
    return null;
  }

  /* ==========================================================================
   * 1. LAYOUT MODEL — Tọa độ duy nhất cho cả in SVG lẫn đọc OMR
   *    Mọi tọa độ bubble (cx, cy, r) được trả về trong hệ khung A4 (2100x2970)
   * ========================================================================== */
  function buildLayout(cfg) {
    var p1 = Math.max(0, Math.min(40, parseInt(cfg.p1, 10) || 0));
    var p2 = Math.max(0, Math.min(8, parseInt(cfg.p2, 10) || 0));
    var p3 = Math.max(0, Math.min(6, parseInt(cfg.p3, 10) || 0));
    var p4Lines = Math.max(0, Math.min(22, parseInt(cfg.p4Lines, 10) || 0));
    var sbdDigits = Math.max(4, Math.min(6, parseInt(cfg.sbdDigits, 10) || 4));
    var codeDigits = Math.max(3, Math.min(4, parseInt(cfg.codeDigits, 10) || 3));

    var layout = {
      cfg: cfg,
      p1: p1, p2: p2, p3: p3, p4Lines: p4Lines,
      sbdDigits: sbdDigits, codeDigits: codeDigits,
      sbd: [],     // [{ col, digits: [{ val, cx, cy, r }] }]
      code: [],    // [{ col, digits: [{ val, cx, cy, r }] }]
      part1: [],   // [{ q, opts: [{ val, cx, cy, r }] }]
      part2: [],   // [{ q, subs: [{ sub, opts: [{ val, cx, cy, r }] }] }]
      part3: [],   // [{ q, cols: [{ col, tokens: [{ val, cx, cy, r }] }] }]
      boxes: {},   // decorative boxes for SVG
      header: {}
    };

    // --- PHẦN ĐẦU PHIẾU (y: 118 -> 770) ---
    var headY = 118;
    var headH = 650;
    var gapX = 28;
    var digitPitchX = 62;
    var digitPitchY = 47;
    var rDigit = 17.5;

    var sbdBoxW = Math.max(290, sbdDigits * digitPitchX + 64);
    var codeBoxW = Math.max(230, codeDigits * digitPitchX + 64);
    var rightTotalW = sbdBoxW + 24 + codeBoxW;
    var infoW = (BW - 72) - rightTotalW - gapX;
    var infoX = BX + 36;
    var sbdX = infoX + infoW + gapX;
    var codeX = sbdX + sbdBoxW + 24;

    layout.boxes.info = { x: infoX, y: headY, w: infoW, h: headH };
    layout.boxes.sbd = { x: sbdX, y: headY, w: sbdBoxW, h: headH };
    layout.boxes.code = { x: codeX, y: headY, w: codeBoxW, h: headH };

    // SBD bubbles
    var sbdStartX = sbdX + (sbdBoxW - (sbdDigits - 1) * digitPitchX) / 2;
    var digitStartY = headY + 178;
    for (var c = 0; c < sbdDigits; c++) {
      var arr = [];
      for (var d = 0; d < 10; d++) {
        arr.push({ val: String(d), cx: sbdStartX + c * digitPitchX, cy: digitStartY + d * digitPitchY, r: rDigit });
      }
      layout.sbd.push({ col: c, x: sbdStartX + c * digitPitchX, writeY: headY + 90, digits: arr });
    }

    // Mã đề bubbles
    var codeStartX = codeX + (codeBoxW - (codeDigits - 1) * digitPitchX) / 2;
    for (var c2 = 0; c2 < codeDigits; c2++) {
      var arr2 = [];
      for (var d2 = 0; d2 < 10; d2++) {
        arr2.push({ val: String(d2), cx: codeStartX + c2 * digitPitchX, cy: digitStartY + d2 * digitPitchY, r: rDigit });
      }
      layout.code.push({ col: c2, x: codeStartX + c2 * digitPitchX, writeY: headY + 90, digits: arr2 });
    }

    // --- KHU VỰC NỘI DUNG (y: 804 -> 2848) ---
    var curY = headY + headH + 34;
    var contentX = BX + 36;
    var contentW = BW - 72;

    // Tính tổng chiều cao các phần để phân bổ thoáng đẹp
    var p1Cols = p1 <= 10 ? Math.max(1, Math.min(2, p1 > 0 ? 1 : 0)) : (p1 <= 20 ? 2 : (p1 <= 30 ? 3 : 4));
    var p1Rows = p1 > 0 ? Math.ceil(p1 / p1Cols) : 0;
    var p1RowPitch = p1Rows <= 6 ? 68 : (p1Rows <= 8 ? 62 : 56);
    var p1HeaderH = p1 > 0 ? 96 : 0;
    var p1H = p1 > 0 ? (p1HeaderH + p1Rows * p1RowPitch + 28) : 0;

    var p2Rows = p2 > 0 ? (p2 <= 4 ? 1 : 2) : 0;
    var p2HeaderH = p2 > 0 ? 64 : 0;
    var p2CardH = p2Rows === 1 ? 268 : 244;
    var p2H = p2 > 0 ? (p2HeaderH + p2Rows * p2CardH + (p2Rows > 1 ? 20 : 0) + 24) : 0;

    var p3HeaderH = p3 > 0 ? 64 : 0;
    var p3H = p3 > 0 ? (p3HeaderH + 686) : 0;

    // Thêm khoảng trống thoáng tự nhiên (Phần IV Tự luận in riêng mặt 2 kín cả trang A4)
    var totalNeeded = p1H + p2H + p3H;
    var availH = (BY + BH - 44) - curY;
    var activeParts = (p1 > 0 ? 1 : 0) + (p2 > 0 ? 1 : 0) + (p3 > 0 ? 1 : 0);
    var sectionGap = activeParts > 1 ? Math.max(26, Math.min(54, Math.floor((availH - totalNeeded) / (activeParts + 0.5)))) : 0;

    // PHẦN I
    if (p1 > 0) {
      layout.boxes.p1 = { x: contentX, y: curY, w: contentW, h: p1H, cols: p1Cols, rows: p1Rows, rowPitch: p1RowPitch, headerH: p1HeaderH };
      var colW = contentW / p1Cols;
      var optPitch = Math.min(82, (colW - 120) / 4);
      var r1 = p1RowPitch >= 62 ? 20.5 : 18.5;
      for (var q = 1; q <= p1; q++) {
        var ci = Math.floor((q - 1) / p1Rows);
        var ri = (q - 1) % p1Rows;
        var baseX = contentX + ci * colW;
        var qy = curY + p1HeaderH + ri * p1RowPitch + p1RowPitch / 2;
        var optStartX = baseX + (colW - (3 * optPitch + 76)) / 2 + 76;
        var opts = [];
        for (var oi = 0; oi < 4; oi++) {
          opts.push({ val: P1_OPTS[oi], cx: optStartX + oi * optPitch, cy: qy, r: r1 });
        }
        layout.part1.push({ q: q, labelX: baseX + (colW - (3 * optPitch + 76)) / 2 + 24, cy: qy, opts: opts, colIdx: ci, rowIdx: ri });
      }
      curY += p1H + sectionGap;
    }

    // PHẦN II
    if (p2 > 0) {
      layout.boxes.p2 = { x: contentX, y: curY, w: contentW, h: p2H, rows: p2Rows, headerH: p2HeaderH, cardH: p2CardH };
      var cardsPerRow = p2 <= 4 ? p2 : 4;
      var cGap = 20;
      var cardW = Math.min(450, (contentW - (cardsPerRow - 1) * cGap) / cardsPerRow);
      var rowStartOffset = (contentW - (cardsPerRow * cardW + (cardsPerRow - 1) * cGap)) / 2;
      var r2 = 18.5;
      for (var q2 = 1; q2 <= p2; q2++) {
        var rr = Math.floor((q2 - 1) / 4);
        var cc = (q2 - 1) % 4;
        var countInRow = (rr === p2Rows - 1) ? (p2 - rr * 4) : 4;
        var rOffset = (contentW - (countInRow * cardW + (countInRow - 1) * cGap)) / 2;
        var cx0 = contentX + rOffset + cc * (cardW + cGap);
        var cy0 = curY + p2HeaderH + rr * (p2CardH + 20);
        var rowPitch2 = (p2CardH - 76) / 4;
        var dx = cx0 + cardW * 0.56;
        var sx = cx0 + cardW * 0.80;
        var subs = [];
        for (var si = 0; si < 4; si++) {
          var sy = cy0 + 70 + si * rowPitch2 + rowPitch2 / 2;
          subs.push({
            sub: P2_SUBS[si],
            labelX: cx0 + cardW * 0.24,
            cy: sy,
            opts: [
              { val: 'Đ', cx: dx, cy: sy, r: r2 },
              { val: 'S', cx: sx, cy: sy, r: r2 }
            ]
          });
        }
        layout.part2.push({ q: q2, box: { x: cx0, y: cy0, w: cardW, h: p2CardH }, dx: dx, sx: sx, subs: subs });
      }
      curY += p2H + sectionGap;
    }

    // PHẦN III
    if (p3 > 0) {
      layout.boxes.p3 = { x: contentX, y: curY, w: contentW, h: p3H, headerH: p3HeaderH };
      var p3Gap = 18;
      var p3CardW = Math.min(296, (contentW - (p3 - 1) * p3Gap) / Math.max(1, p3));
      var p3Offset = (contentW - (p3 * p3CardW + (p3 - 1) * p3Gap)) / 2;
      var p3ColPitch = 56;
      var p3RowPitch = 45.5;
      var r3 = 16.5;
      for (var q3 = 1; q3 <= p3; q3++) {
        var x3 = contentX + p3Offset + (q3 - 1) * (p3CardW + p3Gap);
        var y3 = curY + p3HeaderH;
        var firstColX = x3 + (p3CardW - 3 * p3ColPitch) / 2 + 16;
        var tokStartY = y3 + 126;
        var cols3 = [];
        for (var k = 0; k < 4; k++) {
          var colX = firstColX + k * p3ColPitch;
          var tokens = [];
          // Hàng 0: dấu '-' chỉ ở cột 0 (theo chuẩn Bộ)
          if (k === 0) tokens.push({ val: '-', row: 0, cx: colX, cy: tokStartY, r: r3 });
          // Hàng 1: dấu ',' chỉ ở cột 1 và 2
          if (k === 1 || k === 2) tokens.push({ val: ',', row: 1, cx: colX, cy: tokStartY + p3RowPitch, r: r3 });
          // Hàng 2..11: số 0..9 ở cả 4 cột
          for (var num = 0; num <= 9; num++) {
            tokens.push({ val: String(num), row: 2 + num, cx: colX, cy: tokStartY + (2 + num) * p3RowPitch, r: r3 });
          }
          cols3.push({ col: k, x: colX, tokens: tokens });
        }
        layout.part3.push({ q: q3, box: { x: x3, y: y3, w: p3CardW, h: 678 }, tokStartY: tokStartY, rowPitch: p3RowPitch, cols: cols3 });
      }
      curY += p3H + sectionGap;
    }

    // PHẦN IV (Tự luận) — đặt riêng ở mặt 2 tràn kín cả trang A4
    if (p4Lines > 0 || (cfg.showWorkLines && cfg.sheetMode !== 'write' && (p2 > 0 || p3 > 0))) {
      layout.hasPage2 = true;
    }

    return layout;
  }

  /* ==========================================================================
   * 2. VECTOR SVG GENERATOR — Thẩm mỹ chuẩn Bộ, sạch đẹp, KHÔNG có 4 ô đen
   * ========================================================================== */
  function renderBubbleSVG(cx, cy, r, label) {
    return '<g>' +
      '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="#ffffff" stroke="#64748b" stroke-width="2.1"/>' +
      (label ? '<text x="' + cx.toFixed(1) + '" y="' + (cy + r * 0.36).toFixed(1) + '" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="' + (r * 1.02).toFixed(1) + '" font-weight="600" fill="#64748b">' + esc(label) + '</text>' : '') +
      '</g>';
  }

  function fmtExamDateLabel(iso) {
    if (!iso) return 'Ngày: ...../...../202...';
    var parts = String(iso).split('-');
    if (parts.length === 3) return 'Ngày ' + parts[2] + '/' + parts[1] + '/' + parts[0];
    return String(iso);
  }

  function renderSheetSVG(layout) {
    var cfg = layout.cfg;
    var out = [];
    out.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + PAGE_W + ' ' + PAGE_H + '" width="100%" style="display:block;background:#fff;font-family:\'Times New Roman\',\'Liberation Serif\',Georgia,serif">');
    out.push('<style>text{font-family:\'Times New Roman\',\'Liberation Serif\',Georgia,serif !important;}</style>');
    // Nền trắng
    out.push('<rect x="0" y="0" width="' + PAGE_W + '" height="' + PAGE_H + '" fill="#ffffff"/>');
    // Khung viền chữ nhật mảnh duy nhất bao quanh phiếu (mốc định vị quang học)
    out.push('<rect x="' + BX + '" y="' + BY + '" width="' + BW + '" height="' + BH + '" fill="none" stroke="#1e293b" stroke-width="5.2"/>');

    // --- KHUNG THÔNG TIN TRÁI (Kiểu A tối giản chuẩn Bộ GD&ĐT) ---
    var ib = layout.boxes.info;
    out.push('<rect x="' + ib.x + '" y="' + ib.y + '" width="' + ib.w + '" height="' + ib.h + '" rx="8" fill="#ffffff" stroke="#334155" stroke-width="2"/>');
    // Dải accent thanh mảnh đầu khung
    out.push('<rect x="' + ib.x + '" y="' + ib.y + '" width="' + ib.w + '" height="8" rx="4" fill="#0f766e"/>');

    var mainHeading = (cfg.examName && String(cfg.examName).trim())
      ? String(cfg.examName).trim().toUpperCase()
      : String(cfg.title || 'PHIẾU TRẢ LỜI TRẮC NGHIỆM').trim().toUpperCase();

    if (cfg.showBrand !== false) {
      out.push('<text x="' + (ib.x + ib.w / 2) + '" y="' + (ib.y + 52) + '" text-anchor="middle" font-size="27" font-weight="700" fill="#0f766e" letter-spacing="1.6">LỚP HỌC THẦY THỌ</text>');
    }
    out.push('<text x="' + (ib.x + ib.w / 2) + '" y="' + (ib.y + (cfg.showBrand !== false ? 114 : 88)) + '" text-anchor="middle" font-size="48" font-weight="700" fill="#0f172a" letter-spacing="0.4">' + esc(mainHeading) + '</text>');
    out.push('<line x1="' + (ib.x + 28) + '" y1="' + (ib.y + 144) + '" x2="' + (ib.x + ib.w - 28) + '" y2="' + (ib.y + 144) + '" stroke="#64748b" stroke-width="1.6"/>');

    // Dòng thông tin thí sinh (gọn đẹp, không dòng chữ ký)
    var lineX1 = ib.x + 30;
    var lineX2 = ib.x + ib.w - 30;
    var dateText = cfg.examDate ? fmtExamDateLabel(cfg.examDate) : (cfg.examNote ? String(cfg.examNote) : fmtExamDateLabel(''));
    var rowsInfo = [
      { label: 'Môn thi: ' + (cfg.subject || '..................'), right: dateText, y: ib.y + 186, dotted: false },
      { label: 'Họ và tên thí sinh:', y: ib.y + 248, dotted: true, lx: lineX1 + 225 },
      { label: 'Lớp:', right: 'Phòng thi: ..............', y: ib.y + 310, dotted: true, lx: lineX1 + 68, rx: lineX2 - 265 }
    ];
    rowsInfo.forEach(function (ri) {
      out.push('<text x="' + lineX1 + '" y="' + ri.y + '" font-size="28" font-weight="700" fill="#0f172a">' + esc(ri.label) + '</text>');
      if (ri.right) {
        out.push('<text x="' + (ri.right.indexOf('Ngày') === 0 || ri.right.indexOf('Năm') === 0 || ri.right.indexOf('Phòng') === 0 ? (lineX2) : (lineX1 + ib.w * 0.52)) + '" y="' + ri.y + '" text-anchor="' + (ri.right.indexOf('Chữ ký') === 0 ? 'start' : 'end') + '" font-size="26" font-weight="700" fill="#1e293b">' + esc(ri.right) + '</text>');
      }
      if (ri.dotted) {
        var dx2 = ri.rx ? (ri.rx - 20) : lineX2;
        out.push('<line x1="' + ri.lx + '" y1="' + (ri.y + 4) + '" x2="' + dx2 + '" y2="' + (ri.y + 4) + '" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4,5"/>');
      }
    });

    // Helper vẽ bảng điểm có điểm nhấn nổi bật ở cột TỔNG ĐIỂM
    function drawScoreTableSVG(x, y, w, h, cols) {
      var units = cols.length - 1 + 1.32;
      var unitW = w / units;
      var totalX = x + (cols.length - 1) * unitW;
      var totalW = unitW * 1.32;
      var hdrH = 42;
      var o = [];
      // Khung tổng
      o.push('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>');
      // Header xanh ngọc cho các phần thường
      o.push('<rect x="' + x + '" y="' + y + '" width="' + (totalX - x) + '" height="' + hdrH + '" rx="6" fill="#0f766e"/>');
      o.push('<rect x="' + x + '" y="' + (y + hdrH - 16) + '" width="' + (totalX - x) + '" height="16" fill="#0f766e"/>');
      // Nền nhấn nhẹ + header đỏ nổi bật cho cột TỔNG ĐIỂM
      o.push('<rect x="' + totalX + '" y="' + y + '" width="' + totalW + '" height="' + h + '" rx="6" fill="#fff1f2"/>');
      o.push('<rect x="' + totalX + '" y="' + y + '" width="' + totalW + '" height="' + hdrH + '" rx="6" fill="#b91c1c"/>');
      o.push('<rect x="' + totalX + '" y="' + (y + hdrH - 16) + '" width="' + totalW + '" height="16" fill="#b91c1c"/>');
      // Vạch ngăn & nhãn
      for (var i = 0; i < cols.length - 1; i++) {
        var cx = x + i * unitW;
        if (i > 0) o.push('<line x1="' + cx + '" y1="' + y + '" x2="' + cx + '" y2="' + (y + h) + '" stroke="#cbd5e1" stroke-width="1.6"/>');
        o.push('<text x="' + (cx + unitW / 2) + '" y="' + (y + 28) + '" text-anchor="middle" font-size="' + (cols.length === 5 ? 17.5 : 19.5) + '" font-weight="700" fill="#ffffff">' + cols[i] + '</text>');
      }
      // Viền nhấn riêng cho ô TỔNG ĐIỂM
      o.push('<rect x="' + totalX + '" y="' + y + '" width="' + totalW + '" height="' + h + '" rx="6" fill="none" stroke="#b91c1c" stroke-width="2.4"/>');
      o.push('<text x="' + (totalX + totalW / 2) + '" y="' + (y + 29) + '" text-anchor="middle" font-size="' + (cols.length === 5 ? 19.5 : 21) + '" font-weight="700" fill="#ffffff" letter-spacing="0.5">' + cols[cols.length - 1] + '</text>');
      return o.join('');
    }

    // Bảng điểm tổng hợp gọn đẹp (TỔNG ĐIỂM nổi bật, ô cao dễ ghi điểm)
    var scX = ib.x + 28;
    var scY = ib.y + 358;
    var scW = ib.w - 56;
    var scH = 134;
    var scCols = layout.p4Lines > 0 ? ['PHẦN I', 'PHẦN II', 'PHẦN III', 'TỰ LUẬN', 'TỔNG ĐIỂM'] : ['PHẦN I', 'PHẦN II', 'PHẦN III', 'TỔNG ĐIỂM'];
    out.push(drawScoreTableSVG(scX, scY, scW, scH, scCols));
    // Ô Nhận xét của giáo viên ngay dưới bảng điểm (giãn dòng rộng dễ viết)
    var cmY = scY + scH + 18;
    var cmH = (ib.y + ib.h - 12) - cmY;
    out.push('<rect x="' + scX + '" y="' + cmY + '" width="' + scW + '" height="' + cmH + '" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.6"/>');
    out.push('<text x="' + (scX + 14) + '" y="' + (cmY + 26) + '" font-size="20" font-weight="700" fill="#0f766e">Nhận xét của giáo viên:</text>');
    out.push('<line x1="' + (scX + 14) + '" y1="' + (cmY + 66) + '" x2="' + (scX + scW - 14) + '" y2="' + (cmY + 66) + '" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4,5"/>');
    if (cmH >= 116) {
      out.push('<line x1="' + (scX + 14) + '" y1="' + (cmY + 112) + '" x2="' + (scX + scW - 14) + '" y2="' + (cmY + 112) + '" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4,5"/>');
    }

    // --- KHUNG SBD ---
    function drawDigitBox(box, title, cols) {
      out.push('<rect x="' + box.x + '" y="' + box.y + '" width="' + box.w + '" height="' + box.h + '" rx="10" fill="#ffffff" stroke="#334155" stroke-width="2.2"/>');
      out.push('<rect x="' + box.x + '" y="' + box.y + '" width="' + box.w + '" height="48" rx="8" fill="#1e293b"/>');
      out.push('<rect x="' + box.x + '" y="' + (box.y + 28) + '" width="' + box.w + '" height="20" fill="#1e293b"/>');
      out.push('<text x="' + (box.x + box.w / 2) + '" y="' + (box.y + 33) + '" text-anchor="middle" font-size="22" font-weight="800" fill="#ffffff" letter-spacing="0.8">' + esc(title) + '</text>');
      // Ô viết số phía trên
      var wBoxSize = 48;
      cols.forEach(function (col) {
        out.push('<rect x="' + (col.x - wBoxSize / 2) + '" y="' + (col.writeY - 22) + '" width="' + wBoxSize + '" height="54" rx="4" fill="#f8fafc" stroke="#475569" stroke-width="2"/>');
        col.digits.forEach(function (dig) {
          out.push(renderBubbleSVG(dig.cx, dig.cy, dig.r, dig.val));
        });
      });
    }
    drawDigitBox(layout.boxes.sbd, 'SỐ BÁO DANH', layout.sbd);
    drawDigitBox(layout.boxes.code, 'MÃ ĐỀ THI', layout.code);

    // --- PHẦN I ---
    if (layout.boxes.p1) {
      var b1 = layout.boxes.p1;
      out.push('<rect x="' + b1.x + '" y="' + b1.y + '" width="' + b1.w + '" height="' + b1.h + '" rx="10" fill="#ffffff" stroke="#334155" stroke-width="2"/>');
      out.push('<rect x="' + b1.x + '" y="' + b1.y + '" width="' + b1.w + '" height="50" rx="8" fill="#f1f5f9"/>');
      out.push('<rect x="' + b1.x + '" y="' + (b1.y + 30) + '" width="' + b1.w + '" height="20" fill="#f1f5f9"/>');
      out.push('<line x1="' + b1.x + '" y1="' + (b1.y + 50) + '" x2="' + (b1.x + b1.w) + '" y2="' + (b1.y + 50) + '" stroke="#cbd5e1" stroke-width="2"/>');
      out.push('<text x="' + (b1.x + 22) + '" y="' + (b1.y + 33) + '" font-size="24" font-weight="900" fill="#0f172a">PHẦN I. <tspan font-weight="700" font-size="21" fill="#334155">Câu hỏi nhiều phương án lựa chọn (' + layout.p1 + ' câu • ' + fmtNum(cfg.ptsP1) + ' đ/câu)</tspan></text>');

      var colW1 = b1.w / b1.cols;
      for (var ci = 0; ci < b1.cols; ci++) {
        if (ci > 0) out.push('<line x1="' + (b1.x + ci * colW1) + '" y1="' + (b1.y + 50) + '" x2="' + (b1.x + ci * colW1) + '" y2="' + (b1.y + b1.h) + '" stroke="#cbd5e1" stroke-width="1.6"/>');
        // Nhãn cột A B C D
        var sampleItem = layout.part1.find(function (it) { return it.colIdx === ci; });
        if (sampleItem) {
          out.push('<text x="' + sampleItem.labelX + '" y="' + (b1.y + 82) + '" text-anchor="middle" font-size="18.5" font-weight="800" fill="#475569">Câu</text>');
          sampleItem.opts.forEach(function (op) {
            out.push('<text x="' + op.cx.toFixed(1) + '" y="' + (b1.y + 82) + '" text-anchor="middle" font-size="20" font-weight="800" fill="#0f766e">' + op.val + '</text>');
          });
        }
      }
      layout.part1.forEach(function (item) {
        if (item.rowIdx % 2 === 1) {
          var rx = b1.x + item.colIdx * colW1 + 4;
          var ry = item.cy - b1.rowPitch / 2;
          out.push('<rect x="' + rx + '" y="' + ry + '" width="' + (colW1 - 8) + '" height="' + b1.rowPitch + '" fill="#f8fafc"/>');
        }
        out.push('<text x="' + item.labelX + '" y="' + (item.cy + 7.5) + '" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a">' + item.q + '</text>');
        item.opts.forEach(function (op) {
          out.push(renderBubbleSVG(op.cx, op.cy, op.r, op.val));
        });
      });
    }

    // --- PHẦN II ---
    if (layout.boxes.p2) {
      var b2 = layout.boxes.p2;
      out.push('<rect x="' + b2.x + '" y="' + b2.y + '" width="' + b2.w + '" height="50" rx="8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.6"/>');
      out.push('<text x="' + (b2.x + 22) + '" y="' + (b2.y + 33) + '" font-size="24" font-weight="900" fill="#0f172a">PHẦN II. <tspan font-weight="700" font-size="21" fill="#334155">Câu trắc nghiệm đúng sai (' + layout.p2 + ' câu • Thang điểm Bộ 2025: 0,1 – 0,25 – 0,5 – 1,0)</tspan></text>');
      layout.part2.forEach(function (item) {
        var bx = item.box;
        out.push('<rect x="' + bx.x + '" y="' + bx.y + '" width="' + bx.w + '" height="' + bx.h + '" rx="8" fill="#ffffff" stroke="#334155" stroke-width="2"/>');
        out.push('<rect x="' + bx.x + '" y="' + bx.y + '" width="' + bx.w + '" height="42" rx="6" fill="#0f766e" fill-opacity="0.1"/>');
        out.push('<line x1="' + bx.x + '" y1="' + (bx.y + 42) + '" x2="' + (bx.x + bx.w) + '" y2="' + (bx.y + 42) + '" stroke="#94a3b8" stroke-width="1.6"/>');
        out.push('<text x="' + (bx.x + bx.w / 2) + '" y="' + (bx.y + 29) + '" text-anchor="middle" font-size="22" font-weight="900" fill="#0f766e">Câu ' + item.q + '</text>');
        out.push('<text x="' + (bx.x + bx.w * 0.24) + '" y="' + (bx.y + 66) + '" text-anchor="middle" font-size="18" font-weight="800" fill="#475569">Ý</text>');
        out.push('<text x="' + item.dx + '" y="' + (bx.y + 66) + '" text-anchor="middle" font-size="19" font-weight="800" fill="#0f766e">Đúng</text>');
        out.push('<text x="' + item.sx + '" y="' + (bx.y + 66) + '" text-anchor="middle" font-size="19" font-weight="800" fill="#be123c">Sai</text>');
        item.subs.forEach(function (sb, sIdx) {
          if (sIdx % 2 === 1) {
            out.push('<rect x="' + (bx.x + 3) + '" y="' + (sb.cy - 22) + '" width="' + (bx.w - 6) + '" height="44" fill="#f8fafc"/>');
          }
          out.push('<text x="' + sb.labelX + '" y="' + (sb.cy + 7) + '" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a">' + sb.sub + ')</text>');
          sb.opts.forEach(function (op) {
            out.push(renderBubbleSVG(op.cx, op.cy, op.r, op.val));
          });
        });
      });
    }

    // --- PHẦN III ---
    if (layout.boxes.p3) {
      var b3 = layout.boxes.p3;
      out.push('<rect x="' + b3.x + '" y="' + b3.y + '" width="' + b3.w + '" height="50" rx="8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.6"/>');
      out.push('<text x="' + (b3.x + 22) + '" y="' + (b3.y + 33) + '" font-size="24" font-weight="900" fill="#0f172a">PHẦN III. <tspan font-weight="700" font-size="21" fill="#334155">Câu trắc nghiệm trả lời ngắn (' + layout.p3 + ' câu • ' + fmtNum(cfg.ptsP3) + ' đ/câu)</tspan></text>');
      layout.part3.forEach(function (item) {
        var bx = item.box;
        out.push('<rect x="' + bx.x + '" y="' + bx.y + '" width="' + bx.w + '" height="' + bx.h + '" rx="8" fill="#ffffff" stroke="#334155" stroke-width="2"/>');
        out.push('<rect x="' + bx.x + '" y="' + bx.y + '" width="' + bx.w + '" height="42" rx="6" fill="#0f766e" fill-opacity="0.1"/>');
        out.push('<line x1="' + bx.x + '" y1="' + (bx.y + 42) + '" x2="' + (bx.x + bx.w) + '" y2="' + (bx.y + 42) + '" stroke="#94a3b8" stroke-width="1.6"/>');
        out.push('<text x="' + (bx.x + bx.w / 2) + '" y="' + (bx.y + 29) + '" text-anchor="middle" font-size="22" font-weight="900" fill="#0f766e">Câu ' + item.q + '</text>');
        // 4 ô điền số phía trên
        item.cols.forEach(function (col) {
          out.push('<rect x="' + (col.x - 22) + '" y="' + (bx.y + 52) + '" width="44" height="44" rx="4" fill="#f8fafc" stroke="#475569" stroke-width="1.8"/>');
        });
        // Nhãn hàng bên trái (chỉ dấu -, ,)
        out.push('<text x="' + (bx.x + 14) + '" y="' + (item.tokStartY + 6) + '" font-size="22" font-weight="900" fill="#64748b">–</text>');
        out.push('<text x="' + (bx.x + 15) + '" y="' + (item.tokStartY + item.rowPitch + 6) + '" font-size="24" font-weight="900" fill="#64748b">,</text>');
        // Đường ngăn nhỏ giữa hàng dấu và hàng số
        out.push('<line x1="' + (bx.x + 8) + '" y1="' + (item.tokStartY + item.rowPitch * 1.5) + '" x2="' + (bx.x + bx.w - 8) + '" y2="' + (item.tokStartY + item.rowPitch * 1.5) + '" stroke="#e2e8f0" stroke-width="1.4"/>');
        // Bubbles
        item.cols.forEach(function (col) {
          col.tokens.forEach(function (tk) {
            out.push(renderBubbleSVG(tk.cx, tk.cy, tk.r, tk.val));
          });
        });
      });
    }

    // Ghi chú mặt sau nếu có Tự luận (Trang 2)
    if (layout.hasPage2) {
      out.push('<text x="' + (PAGE_W / 2) + '" y="' + (BY + BH - 18) + '" text-anchor="middle" font-size="19" font-weight="800" fill="#0f766e">→ Phần IV (Tự luận) trình bày ở mặt sau (Trang 2)</text>');
    }

    out.push('</svg>');
    return out.join('');
  }

  function drawScoreTableShared(x, y, w, h, cols) {
    var units = cols.length - 1 + 1.32;
    var unitW = w / units;
    var totalX = x + (cols.length - 1) * unitW;
    var totalW = unitW * 1.32;
    var hdrH = 42;
    var o = [];
    o.push('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>');
    o.push('<rect x="' + x + '" y="' + y + '" width="' + (totalX - x) + '" height="' + hdrH + '" rx="6" fill="#0f766e"/>');
    o.push('<rect x="' + x + '" y="' + (y + hdrH - 16) + '" width="' + (totalX - x) + '" height="16" fill="#0f766e"/>');
    o.push('<rect x="' + totalX + '" y="' + y + '" width="' + totalW + '" height="' + h + '" rx="6" fill="#fff1f2"/>');
    o.push('<rect x="' + totalX + '" y="' + y + '" width="' + totalW + '" height="' + hdrH + '" rx="6" fill="#b91c1c"/>');
    o.push('<rect x="' + totalX + '" y="' + (y + hdrH - 16) + '" width="' + totalW + '" height="16" fill="#b91c1c"/>');
    for (var i = 0; i < cols.length - 1; i++) {
      var cx = x + i * unitW;
      if (i > 0) o.push('<line x1="' + cx + '" y1="' + y + '" x2="' + cx + '" y2="' + (y + h) + '" stroke="#cbd5e1" stroke-width="1.6"/>');
      o.push('<text x="' + (cx + unitW / 2) + '" y="' + (y + 28) + '" text-anchor="middle" font-size="' + (cols.length === 5 ? 17.5 : 19.5) + '" font-weight="700" fill="#ffffff">' + cols[i] + '</text>');
    }
    o.push('<rect x="' + totalX + '" y="' + y + '" width="' + totalW + '" height="' + h + '" rx="6" fill="none" stroke="#b91c1c" stroke-width="2.4"/>');
    o.push('<text x="' + (totalX + totalW / 2) + '" y="' + (y + 29) + '" text-anchor="middle" font-size="' + (cols.length === 5 ? 19.5 : 21) + '" font-weight="700" fill="#ffffff" letter-spacing="0.5">' + cols[cols.length - 1] + '</text>');
    return o.join('');
  }

  // Phiếu GHI đáp án (tự động tách sang trang mới nếu P.II/P.III không đủ chỗ, tuyệt đối KHÔNG đè khung!)
  function renderWriteSheetPagesSVG(layout) {
    var cfg = layout.cfg;
    var innerX = BX + 36;
    var innerW = BW - 72;
    var workOnAll = Boolean(cfg.showWorkLines);

    function openPage() {
      return [
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + PAGE_W + ' ' + PAGE_H + '" width="100%" style="display:block;background:#fff;font-family:\'Times New Roman\',\'Liberation Serif\',Georgia,serif">',
        '<style>text{font-family:\'Times New Roman\',\'Liberation Serif\',Georgia,serif !important;}</style>',
        '<rect x="0" y="0" width="' + PAGE_W + '" height="' + PAGE_H + '" fill="#ffffff"/>',
        '<rect x="' + BX + '" y="' + BY + '" width="' + BW + '" height="' + BH + '" fill="none" stroke="#1e293b" stroke-width="5.2"/>'
      ];
    }

    function drawContinuationHeader(out) {
      var topY = BY + 34;
      out.push('<rect x="' + innerX + '" y="' + topY + '" width="' + innerW + '" height="86" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.8"/>');
      out.push('<rect x="' + innerX + '" y="' + topY + '" width="' + innerW + '" height="7" rx="3" fill="#0f766e"/>');
      out.push('<text x="' + (innerX + 24) + '" y="' + (topY + 54) + '" font-size="26" font-weight="700" fill="#0f172a">Họ và tên: ..............................................................  SBD: ..............  Lớp: ...........</text>');
      return topY + 112;
    }

    var pages = [];
    var out = openPage();
    var curY = BY + 36;

    // --- KHUNG ĐẦU PHIẾU ĐỒNG BỘ ---
    var ib = layout.boxes.info;
    var mainHeading = (cfg.examName && String(cfg.examName).trim())
      ? String(cfg.examName).trim().toUpperCase()
      : String(cfg.title || 'PHIẾU GHI ĐÁP ÁN').trim().toUpperCase();

    out.push('<rect x="' + ib.x + '" y="' + ib.y + '" width="' + ib.w + '" height="' + ib.h + '" rx="8" fill="#ffffff" stroke="#334155" stroke-width="2"/>');
    out.push('<rect x="' + ib.x + '" y="' + ib.y + '" width="' + ib.w + '" height="8" rx="4" fill="#0f766e"/>');
    if (cfg.showBrand !== false) {
      out.push('<text x="' + (ib.x + ib.w / 2) + '" y="' + (ib.y + 52) + '" text-anchor="middle" font-size="27" font-weight="700" fill="#0f766e" letter-spacing="1.6">LỚP HỌC THẦY THỌ</text>');
    }
    out.push('<text x="' + (ib.x + ib.w / 2) + '" y="' + (ib.y + (cfg.showBrand !== false ? 114 : 88)) + '" text-anchor="middle" font-size="48" font-weight="700" fill="#0f172a">' + esc(mainHeading) + '</text>');
    out.push('<line x1="' + (ib.x + 28) + '" y1="' + (ib.y + 144) + '" x2="' + (ib.x + ib.w - 28) + '" y2="' + (ib.y + 144) + '" stroke="#64748b" stroke-width="1.6"/>');

    var dateText = cfg.examDate ? fmtExamDateLabel(cfg.examDate) : (cfg.examNote ? String(cfg.examNote) : fmtExamDateLabel(''));
    var lx1 = ib.x + 30;
    var lx2 = ib.x + ib.w - 30;
    out.push('<text x="' + lx1 + '" y="' + (ib.y + 186) + '" font-size="28" font-weight="700" fill="#0f172a">Môn thi: ' + esc(cfg.subject || '..................') + '</text>');
    out.push('<text x="' + lx2 + '" y="' + (ib.y + 186) + '" text-anchor="end" font-size="26" font-weight="700" fill="#1e293b">' + esc(dateText) + '</text>');
    out.push('<text x="' + lx1 + '" y="' + (ib.y + 248) + '" font-size="28" font-weight="700" fill="#0f172a">Họ và tên thí sinh:</text>');
    out.push('<line x1="' + (lx1 + 225) + '" y1="' + (ib.y + 252) + '" x2="' + lx2 + '" y2="' + (ib.y + 252) + '" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4,5"/>');
    out.push('<text x="' + lx1 + '" y="' + (ib.y + 310) + '" font-size="28" font-weight="700" fill="#0f172a">Lớp:</text>');
    out.push('<line x1="' + (lx1 + 68) + '" y1="' + (ib.y + 314) + '" x2="' + (lx2 - 265) + '" y2="' + (ib.y + 314) + '" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4,5"/>');
    out.push('<text x="' + lx2 + '" y="' + (ib.y + 310) + '" text-anchor="end" font-size="26" font-weight="700" fill="#1e293b">Phòng thi: ..............</text>');

    var scX = ib.x + 28, scY = ib.y + 358, scW = ib.w - 56, scH = 134;
    var scCols = layout.p4Lines > 0 ? ['PHẦN I', 'PHẦN II', 'PHẦN III', 'TỰ LUẬN', 'TỔNG ĐIỂM'] : ['PHẦN I', 'PHẦN II', 'PHẦN III', 'TỔNG ĐIỂM'];
    out.push(drawScoreTableShared(scX, scY, scW, scH, scCols));
    var cmY = scY + scH + 18;
    var cmH = (ib.y + ib.h - 12) - cmY;
    out.push('<rect x="' + scX + '" y="' + cmY + '" width="' + scW + '" height="' + cmH + '" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.6"/>');
    out.push('<text x="' + (scX + 14) + '" y="' + (cmY + 26) + '" font-size="20" font-weight="700" fill="#0f766e">Nhận xét của giáo viên:</text>');
    out.push('<line x1="' + (scX + 14) + '" y1="' + (cmY + 66) + '" x2="' + (scX + scW - 14) + '" y2="' + (cmY + 66) + '" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4,5"/>');
    if (cmH >= 116) out.push('<line x1="' + (scX + 14) + '" y1="' + (cmY + 112) + '" x2="' + (scX + scW - 14) + '" y2="' + (cmY + 112) + '" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4,5"/>');

    function drawDigitBoxW(box, title, cols) {
      out.push('<rect x="' + box.x + '" y="' + box.y + '" width="' + box.w + '" height="' + box.h + '" rx="10" fill="#ffffff" stroke="#334155" stroke-width="2.2"/>');
      out.push('<rect x="' + box.x + '" y="' + box.y + '" width="' + box.w + '" height="48" rx="8" fill="#1e293b"/>');
      out.push('<rect x="' + box.x + '" y="' + (box.y + 28) + '" width="' + box.w + '" height="20" fill="#1e293b"/>');
      out.push('<text x="' + (box.x + box.w / 2) + '" y="' + (box.y + 33) + '" text-anchor="middle" font-size="22" font-weight="700" fill="#ffffff" letter-spacing="0.8">' + esc(title) + '</text>');
      var wBoxSize = 48;
      cols.forEach(function (col) {
        out.push('<rect x="' + (col.x - wBoxSize / 2) + '" y="' + (col.writeY - 22) + '" width="' + wBoxSize + '" height="54" rx="4" fill="#f8fafc" stroke="#475569" stroke-width="2"/>');
        col.digits.forEach(function (dig) { out.push(renderBubbleSVG(dig.cx, dig.cy, dig.r, dig.val)); });
      });
    }
    drawDigitBoxW(layout.boxes.sbd, 'SỐ BÁO DANH', layout.sbd);
    drawDigitBoxW(layout.boxes.code, 'MÃ ĐỀ THI', layout.code);

    // Tính chiều cao ước lượng các phần để chừa khoảng cách thoáng đẹp dưới khung đầu phiếu (1-2 dòng)
    var bottomLimit = BY + BH - 44;
    var topGap = 36;
    if (!workOnAll) {
      var estP1 = layout.p1 > 0 ? (58 + Math.ceil(layout.p1 / (layout.p1 <= 10 ? Math.min(5, layout.p1) : (layout.p1 <= 12 ? 6 : (layout.p1 <= 20 ? 5 : 8)))) * (layout.p1 <= 12 ? 120 : 104) + 46) : 0;
      var estP2 = layout.p2 > 0 ? (68 + Math.ceil(layout.p2 / 4) * 300 + Math.max(0, Math.ceil(layout.p2 / 4) - 1) * 18 + 30) : 0;
      var estP3c = (layout.p3 === 4 || layout.p3 === 2) ? 2 : (layout.p3 === 1 ? 1 : 3);
      var estP3 = layout.p3 > 0 ? (68 + Math.ceil(layout.p3 / estP3c) * 140 + Math.max(0, Math.ceil(layout.p3 / estP3c) - 1) * 18) : 0;
      var slack = (bottomLimit - (ib.y + ib.h)) - (estP1 + estP2 + estP3);
      if (slack > 140) topGap = Math.min(116, 48 + Math.floor(slack * 0.22));
      else if (slack > 70) topGap = 68;
    } else {
      topGap = 54;
    }
    curY = ib.y + ib.h + topGap;

    function pushNewPage() {
      out.push('</svg>');
      pages.push(out.join(''));
      out = openPage();
      curY = drawContinuationHeader(out);
    }

    // --- PHẦN I ---
    if (layout.p1 > 0) {
      var p1Cols = layout.p1 <= 10 ? Math.min(5, layout.p1) : (layout.p1 <= 12 ? 6 : (layout.p1 <= 20 ? 5 : 8));
      var p1Rows = Math.ceil(layout.p1 / p1Cols);
      var p1RowH = p1Rows <= 2 ? 120 : (p1Rows <= 4 ? 104 : 92);
      var p1H = 58 + p1Rows * p1RowH + 16;
      out.push('<rect x="' + innerX + '" y="' + curY + '" width="' + innerW + '" height="' + p1H + '" rx="8" fill="#ffffff" stroke="#334155" stroke-width="2"/>');
      out.push('<rect x="' + innerX + '" y="' + curY + '" width="' + innerW + '" height="54" rx="6" fill="#f1f5f9"/>');
      out.push('<rect x="' + innerX + '" y="' + (curY + 34) + '" width="' + innerW + '" height="20" fill="#f1f5f9"/>');
      out.push('<line x1="' + innerX + '" y1="' + (curY + 54) + '" x2="' + (innerX + innerW) + '" y2="' + (curY + 54) + '" stroke="#cbd5e1" stroke-width="1.8"/>');
      out.push('<text x="' + (innerX + 24) + '" y="' + (curY + 36) + '" font-size="27" font-weight="700" fill="#0f172a">PHẦN I. <tspan font-size="23" font-weight="400" fill="#334155">Câu hỏi nhiều phương án lựa chọn (ghi chữ cái A, B, C hoặc D vào ô)</tspan></text>');
      var cw1 = (innerW - 28) / p1Cols;
      for (var q = 1; q <= layout.p1; q++) {
        var r = Math.floor((q - 1) / p1Cols), c = (q - 1) % p1Cols;
        var cellX = innerX + 14 + c * cw1 + 6, cellY = curY + 64 + r * p1RowH + 6;
        var cellW = cw1 - 12, cellH = p1RowH - 12;
        out.push('<rect x="' + cellX.toFixed(1) + '" y="' + cellY.toFixed(1) + '" width="' + cellW.toFixed(1) + '" height="' + cellH.toFixed(1) + '" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="1.6"/>');
        out.push('<rect x="' + cellX.toFixed(1) + '" y="' + cellY.toFixed(1) + '" width="' + cellW.toFixed(1) + '" height="34" rx="5" fill="#f8fafc"/>');
        out.push('<line x1="' + cellX.toFixed(1) + '" y1="' + (cellY + 34).toFixed(1) + '" x2="' + (cellX + cellW).toFixed(1) + '" y2="' + (cellY + 34).toFixed(1) + '" stroke="#cbd5e1" stroke-width="1.4"/>');
        out.push('<text x="' + (cellX + cellW / 2).toFixed(1) + '" y="' + (cellY + 25).toFixed(1) + '" text-anchor="middle" font-size="22" font-weight="700" fill="#0f766e">Câu ' + q + '</text>');
      }
      curY += p1H + (workOnAll ? 32 : 44);
    }

    // --- PHẦN II ---
    if (layout.p2 > 0) {
      var p2PerRow = workOnAll ? (layout.p2 <= 2 ? layout.p2 : 2) : (layout.p2 <= 4 ? layout.p2 : 4);
      var p2Rows = Math.ceil(layout.p2 / p2PerRow);
      var p2Gap = 18;
      var p2CardH = workOnAll ? 420 : (layout.p2 <= 4 ? 380 : 340);
      var p2NeedH = 68 + p2Rows * p2CardH + Math.max(0, p2Rows - 1) * p2Gap;
      if (curY + p2NeedH > bottomLimit && curY > BY + 250) {
        pushNewPage();
      }
      out.push('<rect x="' + innerX + '" y="' + curY + '" width="' + innerW + '" height="54" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.6"/>');
      out.push('<text x="' + (innerX + 24) + '" y="' + (curY + 36) + '" font-size="27" font-weight="700" fill="#0f172a">PHẦN II. <tspan font-size="23" font-weight="400" fill="#334155">' + (workOnAll ? 'Đúng / Sai (ghi Đ hoặc S &amp; trình bày ngắn bên phải)' : 'Câu trắc nghiệm đúng sai (ghi Đ hoặc S vào ô tương ứng)') + '</tspan></text>');
      if (workOnAll) {
        var cardW2 = (innerW - (p2PerRow - 1) * p2Gap) / p2PerRow;
        for (var q2w = 1; q2w <= layout.p2; q2w++) {
          var rrw = Math.floor((q2w - 1) / p2PerRow), ccw = (q2w - 1) % p2PerRow;
          var bxw = innerX + ccw * (cardW2 + p2Gap), byw = curY + 68 + rrw * (p2CardH + p2Gap);
          out.push('<rect x="' + bxw.toFixed(1) + '" y="' + byw.toFixed(1) + '" width="' + cardW2.toFixed(1) + '" height="' + p2CardH.toFixed(1) + '" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>');
          out.push('<rect x="' + bxw.toFixed(1) + '" y="' + byw.toFixed(1) + '" width="' + cardW2.toFixed(1) + '" height="42" rx="6" fill="#0f766e" fill-opacity="0.1"/>');
          out.push('<line x1="' + bxw.toFixed(1) + '" y1="' + (byw + 42).toFixed(1) + '" x2="' + (bxw + cardW2).toFixed(1) + '" y2="' + (byw + 42).toFixed(1) + '" stroke="#94a3b8" stroke-width="1.5"/>');
          out.push('<text x="' + (bxw + 18).toFixed(1) + '" y="' + (byw + 29).toFixed(1) + '" font-size="24" font-weight="700" fill="#0f766e">Câu ' + q2w + '</text>');
          out.push('<text x="' + (bxw + 111).toFixed(1) + '" y="' + (byw + 28).toFixed(1) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#475569">Đ/S</text>');
          out.push('<text x="' + (bxw + cardW2 * 0.58).toFixed(1) + '" y="' + (byw + 28).toFixed(1) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#475569">Trình bày ngắn</text>');
          var rHw = (p2CardH - 46) / 4;
          var subLines = Math.max(2, Math.floor((rHw - 6) / 46));
          P2_SUBS.forEach(function (sbw, siw) {
            var syw = byw + 44 + siw * rHw;
            if (siw > 0) out.push('<line x1="' + (bxw + 10).toFixed(1) + '" y1="' + syw.toFixed(1) + '" x2="' + (bxw + cardW2 - 10).toFixed(1) + '" y2="' + syw.toFixed(1) + '" stroke="#cbd5e1" stroke-width="1.4"/>');
            out.push('<text x="' + (bxw + 24).toFixed(1) + '" y="' + (syw + rHw / 2 + 8).toFixed(1) + '" font-size="24" font-weight="700" fill="#0f172a">' + sbw + ')</text>');
            var boxH2 = Math.min(62, rHw - 16);
            out.push('<rect x="' + (bxw + 68).toFixed(1) + '" y="' + (syw + (rHw - boxH2) / 2).toFixed(1) + '" width="86" height="' + boxH2.toFixed(1) + '" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>');
            var slPitch = rHw / (subLines + 0.2);
            for (var sl = 1; sl <= subLines; sl++) {
              var sly = syw + sl * slPitch;
              if (sly < syw + rHw - 6) out.push('<line x1="' + (bxw + 174).toFixed(1) + '" y1="' + sly.toFixed(1) + '" x2="' + (bxw + cardW2 - 16).toFixed(1) + '" y2="' + sly.toFixed(1) + '" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="5,5"/>');
            }
          });
        }
      } else {
        var cardW2b = layout.p2 <= 2
          ? Math.min(760, (innerW - (p2PerRow - 1) * p2Gap) / p2PerRow)
          : Math.min(460, (innerW - (p2PerRow - 1) * p2Gap) / p2PerRow);
        for (var q2 = 1; q2 <= layout.p2; q2++) {
          var rr = Math.floor((q2 - 1) / 4), cc = (q2 - 1) % 4;
          var inRow = (rr === p2Rows - 1) ? (layout.p2 - rr * 4) : 4;
          var offX = (innerW - (inRow * cardW2b + (inRow - 1) * p2Gap)) / 2;
          var bx = innerX + offX + cc * (cardW2b + p2Gap), by = curY + 68 + rr * (p2CardH + p2Gap);
          out.push('<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + cardW2b.toFixed(1) + '" height="' + p2CardH.toFixed(1) + '" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>');
          out.push('<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + cardW2b.toFixed(1) + '" height="48" rx="6" fill="#0f766e" fill-opacity="0.1"/>');
          out.push('<line x1="' + bx.toFixed(1) + '" y1="' + (by + 48).toFixed(1) + '" x2="' + (bx + cardW2b).toFixed(1) + '" y2="' + (by + 48).toFixed(1) + '" stroke="#94a3b8" stroke-width="1.5"/>');
          out.push('<text x="' + (bx + cardW2b / 2).toFixed(1) + '" y="' + (by + 33).toFixed(1) + '" text-anchor="middle" font-size="27" font-weight="700" fill="#0f766e">Câu ' + q2 + '</text>');
          var rowH2 = (p2CardH - 54) / 4;
          P2_SUBS.forEach(function (sb, si) {
            var sy = by + 51 + si * rowH2;
            if (si > 0) out.push('<line x1="' + (bx + 16).toFixed(1) + '" y1="' + sy.toFixed(1) + '" x2="' + (bx + cardW2b - 16).toFixed(1) + '" y2="' + sy.toFixed(1) + '" stroke="#e2e8f0" stroke-width="1.4"/>');
            out.push('<text x="' + (bx + Math.max(38, cardW2b * 0.14)).toFixed(1) + '" y="' + (sy + rowH2 / 2 + 10).toFixed(1) + '" font-size="28" font-weight="700" fill="#0f172a">' + sb + ')</text>');
            out.push('<rect x="' + (bx + cardW2b * 0.36).toFixed(1) + '" y="' + (sy + 9).toFixed(1) + '" width="' + (cardW2b * 0.56).toFixed(1) + '" height="' + (rowH2 - 18).toFixed(1) + '" rx="7" fill="#f8fafc" stroke="#64748b" stroke-width="1.6"/>');
          });
        }
      }
      curY += p2NeedH + (workOnAll ? 30 : 44);
    }

    // --- PHẦN III (Chia cột cân xứng: 4 câu -> 2x2, 5 câu -> 3+2 căn giữa, 6 câu -> 3x2 — TUYỆT ĐỐI KHÔNG tràn khung!) ---
    if (layout.p3 > 0) {
      var p3Cols = workOnAll ? 2 : (layout.p3 === 1 ? 1 : (layout.p3 === 2 || layout.p3 === 4 ? 2 : 3));
      var p3Rows = Math.ceil(layout.p3 / p3Cols);
      var p3Gap = 20;
      var p3CardH = workOnAll ? 340 : 148;
      var p3NeedH = 68 + p3Rows * p3CardH + Math.max(0, p3Rows - 1) * p3Gap;
      if (curY + p3NeedH > bottomLimit && curY > BY + 250) {
        pushNewPage();
        var availP3 = bottomLimit - curY - 68 - Math.max(0, p3Rows - 1) * p3Gap;
        if (workOnAll && availP3 > p3Rows * p3CardH) {
          p3CardH = Math.min(540, Math.floor(availP3 / p3Rows));
        }
      } else if (curY + p3NeedH < bottomLimit - 120 && !layout.hasPage2) {
        var extra3 = bottomLimit - (curY + p3NeedH);
        p3CardH = Math.min(workOnAll ? 460 : 210, p3CardH + Math.floor(extra3 / p3Rows));
      }
      out.push('<rect x="' + innerX + '" y="' + curY + '" width="' + innerW + '" height="54" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.6"/>');
      out.push('<text x="' + (innerX + 24) + '" y="' + (curY + 36) + '" font-size="27" font-weight="700" fill="#0f172a">PHẦN III. <tspan font-size="23" font-weight="400" fill="#334155">Trả lời ngắn ' + (workOnAll ? '(trình bày lời giải &amp; ghi đáp số)' : '(ghi kết quả vào ô tương ứng)') + '</tspan></text>');
      var cw3 = (innerW - (p3Cols - 1) * p3Gap) / p3Cols;
      for (var q3 = 1; q3 <= layout.p3; q3++) {
        var r3 = Math.floor((q3 - 1) / p3Cols), c3 = (q3 - 1) % p3Cols;
        var itemsInRow3 = (r3 === p3Rows - 1) ? (layout.p3 - r3 * p3Cols) : p3Cols;
        var rowOff3 = (innerW - (itemsInRow3 * cw3 + (itemsInRow3 - 1) * p3Gap)) / 2;
        var x3 = innerX + rowOff3 + c3 * (cw3 + p3Gap), y3 = curY + 68 + r3 * (p3CardH + p3Gap);
        if (workOnAll) {
          out.push('<rect x="' + x3.toFixed(1) + '" y="' + y3.toFixed(1) + '" width="' + cw3.toFixed(1) + '" height="' + p3CardH.toFixed(1) + '" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>');
          out.push('<rect x="' + x3.toFixed(1) + '" y="' + y3.toFixed(1) + '" width="' + cw3.toFixed(1) + '" height="44" rx="6" fill="#0f766e" fill-opacity="0.1"/>');
          out.push('<line x1="' + x3.toFixed(1) + '" y1="' + (y3 + 44).toFixed(1) + '" x2="' + (x3 + cw3).toFixed(1) + '" y2="' + (y3 + 44).toFixed(1) + '" stroke="#94a3b8" stroke-width="1.4"/>');
          out.push('<text x="' + (x3 + 18).toFixed(1) + '" y="' + (y3 + 30).toFixed(1) + '" font-size="23" font-weight="700" fill="#0f766e">Câu ' + q3 + '</text>');
          out.push('<text x="' + (x3 + cw3 - 18).toFixed(1) + '" y="' + (y3 + 30).toFixed(1) + '" text-anchor="end" font-size="21" font-weight="700" fill="#0f172a">Đáp số: ....................</text>');
          var wLines = Math.max(4, Math.floor((p3CardH - 54) / 54));
          var wPitch = (p3CardH - 50) / (wLines + 0.25);
          for (var wl = 1; wl <= wLines; wl++) {
            var wly = y3 + 44 + wl * wPitch;
            if (wly < y3 + p3CardH - 8) out.push('<line x1="' + (x3 + 18).toFixed(1) + '" y1="' + wly.toFixed(1) + '" x2="' + (x3 + cw3 - 18).toFixed(1) + '" y2="' + wly.toFixed(1) + '" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="5,5"/>');
          }
        } else {
          out.push('<rect x="' + x3.toFixed(1) + '" y="' + y3.toFixed(1) + '" width="' + cw3.toFixed(1) + '" height="' + p3CardH.toFixed(1) + '" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>');
          out.push('<rect x="' + x3.toFixed(1) + '" y="' + y3.toFixed(1) + '" width="128" height="' + p3CardH.toFixed(1) + '" rx="6" fill="#0f766e" fill-opacity="0.1"/>');
          out.push('<line x1="' + (x3 + 128).toFixed(1) + '" y1="' + y3.toFixed(1) + '" x2="' + (x3 + 128).toFixed(1) + '" y2="' + (y3 + p3CardH).toFixed(1) + '" stroke="#94a3b8" stroke-width="1.5"/>');
          out.push('<text x="' + (x3 + 64).toFixed(1) + '" y="' + (y3 + p3CardH / 2 + 9).toFixed(1) + '" text-anchor="middle" font-size="26" font-weight="700" fill="#0f766e">Câu ' + q3 + '</text>');
          out.push('<line x1="' + (x3 + 150).toFixed(1) + '" y1="' + (y3 + p3CardH - 28).toFixed(1) + '" x2="' + (x3 + cw3 - 22).toFixed(1) + '" y2="' + (y3 + p3CardH - 28).toFixed(1) + '" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,5"/>');
        }
      }
    }

    if (layout.hasPage2) {
      out.push('<text x="' + (PAGE_W / 2) + '" y="' + (BY + BH - 18) + '" text-anchor="middle" font-size="21" font-weight="700" fill="#0f766e">→ Phần IV (Tự luận) trình bày ở trang tiếp theo</text>');
    }
    out.push('</svg>');
    pages.push(out.join(''));
    return pages;
  }

  function renderAllPagesSVG(layout) {
    var pages = layout.cfg.sheetMode === 'write' ? renderWriteSheetPagesSVG(layout) : [renderSheetSVG(layout)];
    if (layout.hasPage2) {
      var essayPages = Math.max(1, Math.min(6, parseInt(layout.cfg.p4Pages, 10) || 3));
      for (var ep = 1; ep <= essayPages; ep++) {
        pages.push(renderEssayPage2SVG(layout, ep, essayPages));
      }
    }
    return pages;
  }

  // Mặt 2+ (A4): PHẦN IV Tự luận (mặc định để trắng thoáng không kẻ ô/kẻ dòng; có tùy chọn kẻ dòng nếu cần)
  function renderEssayPage2SVG(layout, pageIdx, totalEssayPages) {
    var cfg = layout.cfg;
    var pIdx = pageIdx || 1;
    var pTot = totalEssayPages || 1;
    var out = [];
    out.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + PAGE_W + ' ' + PAGE_H + '" width="100%" style="display:block;background:#fff;font-family:\'Times New Roman\',\'Liberation Serif\',Georgia,serif">');
    out.push('<style>text{font-family:\'Times New Roman\',\'Liberation Serif\',Georgia,serif !important;}</style>');
    out.push('<rect x="0" y="0" width="' + PAGE_W + '" height="' + PAGE_H + '" fill="#ffffff"/>');
    // Khung viền mảnh ngoài đồng bộ với Mặt 1
    out.push('<rect x="' + BX + '" y="' + BY + '" width="' + BW + '" height="' + BH + '" fill="none" stroke="#1e293b" stroke-width="5.2"/>');

    var innerX = BX + 36;
    var innerW = BW - 72;
    var topY = BY + 34;

    if (pIdx === 1) {
      // Header gọn đẹp Mặt 2 (chuẩn Times New Roman)
      out.push('<rect x="' + innerX + '" y="' + topY + '" width="' + innerW + '" height="128" rx="8" fill="#ffffff" stroke="#334155" stroke-width="2"/>');
      out.push('<rect x="' + innerX + '" y="' + topY + '" width="' + innerW + '" height="8" rx="4" fill="#0f766e"/>');
      out.push('<text x="' + (innerX + 26) + '" y="' + (topY + 50) + '" font-size="34" font-weight="700" fill="#0f172a">PHẦN IV. TỰ LUẬN' + (pTot > 1 ? ' <tspan font-size="22" font-weight="400" fill="#475569">(Trang ' + pIdx + '/' + pTot + ')</tspan>' : '') + '</text>');
      out.push('<text x="' + (innerX + 26) + '" y="' + (topY + 98) + '" font-size="27" font-weight="700" fill="#1e293b">Họ và tên: ......................................................  SBD: ..............  Lớp: ...........</text>');

      // Ô Điểm Tự luận góc phải
      var sbx = innerX + innerW - 266;
      out.push('<rect x="' + sbx + '" y="' + (topY + 18) + '" width="244" height="92" rx="8" fill="#ffffff" stroke="#0f766e" stroke-width="2.2"/>');
      out.push('<text x="' + (sbx + 122) + '" y="' + (topY + 46) + '" text-anchor="middle" font-size="21" font-weight="700" fill="#0f766e">ĐIỂM TỰ LUẬN</text>');
      out.push('<line x1="' + (sbx + 16) + '" y1="' + (topY + 56) + '" x2="' + (sbx + 228) + '" y2="' + (topY + 56) + '" stroke="#cbd5e1" stroke-width="1.4"/>');
    } else {
      // Header gọn cho các trang tự luận tiếp theo
      out.push('<rect x="' + innerX + '" y="' + topY + '" width="' + innerW + '" height="96" rx="8" fill="#ffffff" stroke="#334155" stroke-width="2"/>');
      out.push('<rect x="' + innerX + '" y="' + topY + '" width="' + innerW + '" height="7" rx="4" fill="#0f766e"/>');
      out.push('<text x="' + (innerX + 26) + '" y="' + (topY + 40) + '" font-size="28" font-weight="700" fill="#0f172a">PHẦN IV. TỰ LUẬN (tiếp theo)</text>');
      out.push('<text x="' + (innerX + innerW - 26) + '" y="' + (topY + 40) + '" text-anchor="end" font-size="22" font-weight="700" fill="#0f766e">Trang ' + pIdx + '/' + pTot + '</text>');
      out.push('<text x="' + (innerX + 26) + '" y="' + (topY + 78) + '" font-size="25" font-weight="700" fill="#1e293b">Họ và tên: ..............................................................  SBD: ..............  Lớp: ...........</text>');
    }

    var areaY = topY + (pIdx === 1 ? 150 : 116);
    var areaH = (BY + BH - 34) - areaY;
    if (cfg.p4Ruled !== false) {
      var lineCount = Math.max(18, Math.min(44, parseInt(cfg.p4Lines, 10) || 31));
      var pitch = areaH / (lineCount + 0.5);
      for (var i = 1; i <= lineCount; i++) {
        var ly = areaY + i * pitch;
        if (ly < areaY + areaH - 10) {
          out.push('<line x1="' + (innerX + 12) + '" y1="' + ly.toFixed(1) + '" x2="' + (innerX + innerW - 12) + '" y2="' + ly.toFixed(1) + '" stroke="#94a3b8" stroke-width="1.4"/>');
        }
      }
    }

    out.push('</svg>');
    return out.join('');
  }

  function loadJsPdf() {
    if (window.jspdf && window.jspdf.jsPDF) return Promise.resolve(window.jspdf.jsPDF);
    if (jspdfLoading) return jspdfLoading;
    jspdfLoading = new Promise(function (resolve, reject) {
      var sc = document.createElement('script');
      sc.src = JSPDF_CDN;
      sc.onload = function () {
        if (window.jspdf && window.jspdf.jsPDF) resolve(window.jspdf.jsPDF);
        else reject(new Error('Không nạp được jsPDF'));
      };
      sc.onerror = function () { reject(new Error('Lỗi tải thư viện xuất PDF (kiểm tra mạng)')); };
      document.head.appendChild(sc);
    });
    return jspdfLoading;
  }

  function svgToCanvasDataUrl(svgStr, widthPx, heightPx) {
    return new Promise(function (resolve, reject) {
      var blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var img = new Image();
      img.onload = function () {
        var c = document.createElement('canvas');
        c.width = widthPx;
        c.height = heightPx;
        var ctx = c.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, widthPx, heightPx);
        ctx.drawImage(img, 0, 0, widthPx, heightPx);
        URL.revokeObjectURL(url);
        resolve(c.toDataURL('image/jpeg', 0.96));
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error('Không chuyển được SVG sang ảnh'));
      };
      img.src = url;
    });
  }

  function safeFileName(s) {
    return String(s || 'PhieuTo').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_+|_+$/g, '') || 'PhieuTo';
  }

  async function downloadSheetPDF() {
    var btn = document.getElementById('omr-btn-download-pdf');
    var oldTxt = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = '⏳ Đang tạo file PDF...'; }
    try {
      var layout = buildLayout(state.cfg);
      var JsPDF = await loadJsPdf();
      var allSvgs = renderAllPagesSVG(layout);
      var pdf = new JsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      for (var pi = 0; pi < allSvgs.length; pi++) {
        if (pi > 0) pdf.addPage('a4', 'portrait');
        var imgP = await svgToCanvasDataUrl(allSvgs[pi], 1654, 2339);
        pdf.addImage(imgP, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
      }
      var fName = 'Phieu_' + safeFileName(state.cfg.examName || state.cfg.title) + '_' + safeFileName(state.cfg.subject) + '.pdf';
      pdf.save(fName);
    } catch (err) {
      alert('Không tạo được file PDF trực tiếp (' + (err && err.message ? err.message : err) + '). Thầy dùng nút IN -> chọn "Lưu dưới dạng PDF" nhé!');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = oldTxt || '📥 TẢI PHIẾU VỀ (PDF)'; }
    }
  }

  function printSheet() {
    var layout = buildLayout(state.cfg);
    var allPages = renderAllPagesSVG(layout);
    var pagesHtml = allPages.map(function (svg) { return '<div class="page">' + svg + '</div>'; }).join('');
    var w = window.open('', '_blank');
    if (!w) {
      alert('Trình duyệt đã chặn cửa sổ in. Hãy cho phép popup rồi thử lại!');
      return;
    }
    w.document.open();
    w.document.write(
      '<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>Phiếu trả lời trắc nghiệm</title>' +
      '<style>@page{size:A4 portrait;margin:0}html,body{margin:0;padding:0;background:#fff}.page{width:210mm;height:297mm;overflow:hidden;page-break-after:always;break-after:page}.page:last-child{page-break-after:auto;break-after:auto}svg{width:210mm;height:297mm;display:block}</style>' +
      '</head><body>' + pagesHtml +
      '<script>window.onload=function(){setTimeout(function(){window.print();},250);};<\/script></body></html>'
    );
    w.document.close();
  }

  /* ==========================================================================
   * 3. CHẤM & ĐỌC OMR — Phát hiện khung viền mảnh ngoài + Homography + Đọc ô
   * ========================================================================== */
  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (pdfJsLoading) return pdfJsLoading;
    pdfJsLoading = new Promise(function (resolve, reject) {
      var sc = document.createElement('script');
      sc.src = PDFJS_CDN;
      sc.onload = function () {
        if (window.pdfjsLib) {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
          resolve(window.pdfjsLib);
        } else reject(new Error('Không nạp được PDF.js'));
      };
      sc.onerror = function () { reject(new Error('Lỗi tải thư viện PDF.js (kiểm tra mạng)')); };
      document.head.appendChild(sc);
    });
    return pdfJsLoading;
  }

  function fitLine(pts) {
    // pts: [{x, y}] -> returns { a, b, c } where a*x + b*y + c = 0
    if (!pts || pts.length < 2) return null;
    var mx = 0, my = 0;
    pts.forEach(function (p) { mx += p.x; my += p.y; });
    mx /= pts.length; my /= pts.length;
    var sxx = 0, syy = 0, sxy = 0;
    pts.forEach(function (p) {
      var dx = p.x - mx, dy = p.y - my;
      sxx += dx * dx; syy += dy * dy; sxy += dx * dy;
    });
    // Vector chỉ phương (chọn trục có phương sai lớn hơn)
    var vx, vy;
    if (sxx >= syy) {
      vx = 1; vy = sxx > 1e-6 ? sxy / sxx : 0;
    } else {
      vy = 1; vx = syy > 1e-6 ? sxy / syy : 0;
    }
    var len = Math.hypot(vx, vy) || 1;
    vx /= len; vy /= len;
    // Pháp tuyến
    var a = -vy, b = vx;
    return { a: a, b: b, c: -(a * mx + b * my) };
  }

  function intersectLines(L1, L2) {
    if (!L1 || !L2) return null;
    var det = L1.a * L2.b - L2.a * L1.b;
    if (Math.abs(det) < 1e-6) return null;
    return {
      x: (L1.b * L2.c - L2.b * L1.c) / det,
      y: (L2.a * L1.c - L1.a * L2.c) / det
    };
  }

  function filterInliers(pts, isHoriz) {
    if (pts.length < 5) return pts;
    var vals = pts.map(function (p) { return isHoriz ? p.y : p.x; }).sort(function (a, b) { return a - b; });
    var med = vals[Math.floor(vals.length / 2)];
    var tol = Math.max(8, vals[vals.length - 1] - vals[0]) * 0.18;
    tol = Math.max(6, Math.min(28, tol));
    var out = pts.filter(function (p) { return Math.abs((isHoriz ? p.y : p.x) - med) <= tol; });
    return out.length >= 4 ? out : pts;
  }

  // Phát hiện 4 góc của khung viền chữ nhật mảnh ngoài cùng (KHÔNG cần 4 ô đen!)
  function findOuterBorderQuad(srcCanvas) {
    var w = srcCanvas.width, h = srcCanvas.height;
    var scale = Math.min(1, 900 / w);
    var sw = Math.round(w * scale), sh = Math.round(h * scale);
    var tmp = document.createElement('canvas');
    tmp.width = sw; tmp.height = sh;
    var tctx = tmp.getContext('2d');
    tctx.drawImage(srcCanvas, 0, 0, sw, sh);
    var img = tctx.getImageData(0, 0, sw, sh).data;

    function lum(x, y) {
      var idx = (y * sw + x) * 4;
      return 0.299 * img[idx] + 0.587 * img[idx + 1] + 0.114 * img[idx + 2];
    }

    var darkThr = 165;
    var topPts = [], botPts = [], leftPts = [], rightPts = [];
    var samples = 24;
    var maxScanY = Math.round(sh * 0.14);
    var maxScanX = Math.round(sw * 0.14);

    // Quét cạnh trên & dưới trong khoảng 18% -> 82% chiều ngang
    for (var i = 0; i < samples; i++) {
      var sx = Math.round(sw * (0.18 + 0.64 * (i / (samples - 1))));
      for (var y = 2; y < maxScanY; y++) {
        if (lum(sx, y) < darkThr) { topPts.push({ x: sx, y: y }); break; }
      }
      for (var y2 = sh - 3; y2 > sh - maxScanY; y2--) {
        if (lum(sx, y2) < darkThr) { botPts.push({ x: sx, y: y2 }); break; }
      }
    }
    // Quét cạnh trái & phải trong khoảng 16% -> 84% chiều dọc
    for (var j = 0; j < samples; j++) {
      var sy = Math.round(sh * (0.16 + 0.68 * (j / (samples - 1))));
      for (var x = 2; x < maxScanX; x++) {
        if (lum(x, sy) < darkThr) { leftPts.push({ x: x, y: sy }); break; }
      }
      for (var x2 = sw - 3; x2 > sw - maxScanX; x2--) {
        if (lum(x2, sy) < darkThr) { rightPts.push({ x: x2, y: sy }); break; }
      }
    }

    // Fallback về tỉ lệ A4 chuẩn nếu file scan bị mất viền
    var fallback = {
      tl: { x: w * (BX / PAGE_W), y: h * (BY / PAGE_H) },
      tr: { x: w * ((BX + BW) / PAGE_W), y: h * (BY / PAGE_H) },
      br: { x: w * ((BX + BW) / PAGE_W), y: h * ((BY + BH) / PAGE_H) },
      bl: { x: w * (BX / PAGE_W), y: h * ((BY + BH) / PAGE_H) },
      detected: false
    };

    if (topPts.length < 8 || botPts.length < 8 || leftPts.length < 8 || rightPts.length < 8) return fallback;
    var LT = fitLine(filterInliers(topPts, true));
    var LB = fitLine(filterInliers(botPts, true));
    var LL = fitLine(filterInliers(leftPts, false));
    var LR = fitLine(filterInliers(rightPts, false));
    var tl = intersectLines(LT, LL);
    var tr = intersectLines(LT, LR);
    var br = intersectLines(LB, LR);
    var bl = intersectLines(LB, LL);
    if (!tl || !tr || !br || !bl) return fallback;

    var inv = 1 / scale;
    tl.x *= inv; tl.y *= inv;
    tr.x *= inv; tr.y *= inv;
    br.x *= inv; br.y *= inv;
    bl.x *= inv; bl.y *= inv;

    var qW = Math.hypot(tr.x - tl.x, tr.y - tl.y);
    var qH = Math.hypot(bl.x - tl.x, bl.y - tl.y);
    if (qW < w * 0.65 || qH < h * 0.65) return fallback;

    return { tl: tl, tr: tr, br: br, bl: bl, detected: true };
  }

  // Giải hệ phương trình tuyến tính 8x8 tìm ma trận Homography (dst -> src)
  function solveHomography(dstPts, srcPts) {
    var A = [], b = [];
    for (var i = 0; i < 4; i++) {
      var x = dstPts[i].x, y = dstPts[i].y;
      var u = srcPts[i].x, v = srcPts[i].y;
      A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u);
      A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v);
    }
    var n = 8;
    for (var i2 = 0; i2 < n; i2++) {
      var maxRow = i2;
      for (var r = i2 + 1; r < n; r++) if (Math.abs(A[r][i2]) > Math.abs(A[maxRow][i2])) maxRow = r;
      var tmpA = A[i2]; A[i2] = A[maxRow]; A[maxRow] = tmpA;
      var tmpB = b[i2]; b[i2] = b[maxRow]; b[maxRow] = tmpB;
      var piv = A[i2][i2];
      if (Math.abs(piv) < 1e-12) return null;
      for (var r2 = i2 + 1; r2 < n; r2++) {
        var f = A[r2][i2] / piv;
        for (var c = i2; c < n; c++) A[r2][c] -= f * A[i2][c];
        b[r2] -= f * b[i2];
      }
    }
    var h = new Array(n);
    for (var i3 = n - 1; i3 >= 0; i3--) {
      var sum = b[i3];
      for (var c2 = i3 + 1; c2 < n; c2++) sum -= A[i3][c2] * h[c2];
      h[i3] = sum / A[i3][i3];
    }
    h.push(1);
    return h;
  }

  function warpBorderToCanonical(srcCanvas, quad) {
    var outW = BW / 2; // 970 px
    var outH = BH / 2; // 1405 px
    var dst = document.createElement('canvas');
    dst.width = outW; dst.height = outH;
    var dctx = dst.getContext('2d');

    var H = solveHomography(
      [{ x: 0, y: 0 }, { x: outW, y: 0 }, { x: outW, y: outH }, { x: 0, y: outH }],
      [quad.tl, quad.tr, quad.br, quad.bl]
    );
    if (!H) {
      dctx.drawImage(srcCanvas, 0, 0, outW, outH);
      return dst;
    }

    var sw = srcCanvas.width, sh = srcCanvas.height;
    var sData = srcCanvas.getContext('2d').getImageData(0, 0, sw, sh).data;
    var outImg = dctx.createImageData(outW, outH);
    var dData = outImg.data;

    for (var y = 0; y < outH; y++) {
      for (var x = 0; x < outW; x++) {
        var denom = H[6] * x + H[7] * y + 1;
        var sx = Math.round((H[0] * x + H[1] * y + H[2]) / denom);
        var sy = Math.round((H[3] * x + H[4] * y + H[5]) / denom);
        var di = (y * outW + x) * 4;
        if (sx >= 0 && sx < sw && sy >= 0 && sy < sh) {
          var si = (sy * sw + sx) * 4;
          dData[di] = sData[si];
          dData[di + 1] = sData[si + 1];
          dData[di + 2] = sData[si + 2];
          dData[di + 3] = 255;
        } else {
          dData[di] = dData[di + 1] = dData[di + 2] = 255;
          dData[di + 3] = 255;
        }
      }
    }
    dctx.putImageData(outImg, 0, 0);
    return dst;
  }

  // Đo độ đậm mực bên trong 1 ô tròn (0 = trắng tinh, 1 = đen đặc)
  function sampleBubbleDarkness(imgData, w, h, cxSvg, cySvg, rSvg) {
    var cx = (cxSvg - BX) / 2;
    var cy = (cySvg - BY) / 2;
    var r = (rSvg / 2) * 0.72; // chỉ lấy lõi trong, tránh viền in sẵn
    var r2 = r * r;
    var x0 = Math.max(0, Math.floor(cx - r));
    var x1 = Math.min(w - 1, Math.ceil(cx + r));
    var y0 = Math.max(0, Math.floor(cy - r));
    var y1 = Math.min(h - 1, Math.ceil(cy + r));
    var sum = 0, cnt = 0;
    for (var y = y0; y <= y1; y++) {
      for (var x = x0; x <= x1; x++) {
        var dx = x - cx, dy = y - cy;
        if (dx * dx + dy * dy <= r2) {
          var idx = (y * w + x) * 4;
          var g = 0.299 * imgData[idx] + 0.587 * imgData[idx + 1] + 0.114 * imgData[idx + 2];
          sum += g;
          cnt++;
        }
      }
    }
    if (!cnt) return 0;
    var mean = sum / cnt;
    return Math.max(0, Math.min(1, 1 - mean / 255));
  }

  function pickFilledBubble(items, imgData, w, h, thr) {
    var scores = items.map(function (it) {
      return { val: it.val, cx: it.cx, cy: it.cy, r: it.r, d: sampleBubbleDarkness(imgData, w, h, it.cx, it.cy, it.r) };
    });
    var sorted = scores.slice().sort(function (a, b) { return b.d - a.d; });
    var top = sorted[0];
    var second = sorted[1];
    // Lấy nền trung vị của nhóm để bù giấy hơi tối
    var med = sorted[Math.floor(sorted.length * 0.65)].d;
    var topRel = top.d - med;
    var secRel = second ? (second.d - med) : 0;

    if (topRel < thr) {
      return { val: '', state: 'blank', chosen: null, scores: scores };
    }
    if (second && secRel >= thr && secRel > topRel * 0.72) {
      return { val: '?', state: 'double', chosen: null, scores: scores };
    }
    return { val: top.val, state: 'ok', chosen: top, scores: scores };
  }

  function readAndGradeCanvas(srcCanvas, fileName, pageNo) {
    var layout = buildLayout(state.cfg);
    var quad = findOuterBorderQuad(srcCanvas);
    var warp = warpBorderToCanonical(srcCanvas, quad);
    var w = warp.width, h = warp.height;
    var imgData = warp.getContext('2d').getImageData(0, 0, w, h).data;
    var thr = state.threshold || 0.22;

    var raw = { sbd: [], code: [], p1: {}, p2: {}, p3: {} };
    var issues = 0;

    // 1. SBD
    var sbdStr = '';
    layout.sbd.forEach(function (col) {
      var res = pickFilledBubble(col.digits, imgData, w, h, thr);
      raw.sbd.push(res);
      sbdStr += (res.state === 'ok' ? res.val : '?');
      if (res.state !== 'ok') issues++;
    });

    // 2. Mã đề
    var codeStr = '';
    layout.code.forEach(function (col) {
      var res = pickFilledBubble(col.digits, imgData, w, h, thr);
      raw.code.push(res);
      codeStr += (res.state === 'ok' ? res.val : '?');
      if (res.state !== 'ok') issues++;
    });

    // 3. Phần I
    layout.part1.forEach(function (item) {
      var res = pickFilledBubble(item.opts, imgData, w, h, thr);
      raw.p1[item.q] = res;
      if (res.state !== 'ok') issues++;
    });

    // 4. Phần II
    layout.part2.forEach(function (item) {
      raw.p2[item.q] = {};
      item.subs.forEach(function (sb) {
        var res = pickFilledBubble(sb.opts, imgData, w, h, thr);
        raw.p2[item.q][sb.sub] = res;
        if (res.state !== 'ok') issues++;
      });
    });

    // 5. Phần III
    layout.part3.forEach(function (item) {
      var colRes = [];
      var str = '';
      item.cols.forEach(function (col) {
        var res = pickFilledBubble(col.tokens, imgData, w, h, thr * 0.92);
        colRes.push(res);
        if (res.state === 'ok') str += res.val;
        else if (res.state === 'double') str += '?';
      });
      raw.p3[item.q] = { val: str, cols: colRes };
    });

    var sbdClean = sbdStr.replace(/\?/g, '');
    var codeClean = codeStr.replace(/\?/g, '');
    var stu = lookupStudentByCode(sbdClean);

    var rec = {
      id: 'omr_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      fileName: fileName || 'scan',
      pageNo: pageNo || 1,
      borderDetected: quad.detected,
      warpCanvas: warp,
      layout: layout,
      sbd: sbdStr,
      code: codeStr,
      stuName: stu ? stu.name : '',
      stuCls: stu ? stu.cls : '',
      raw: raw,
      issues: issues,
      essayScore: 0,
      score: { p1: 0, p2: 0, p3: 0, p4: 0, total: 0, keyUsed: '' },
      overlayUrl: ''
    };
    gradeRecord(rec);
    return rec;
  }

  function gradeRecord(rec) {
    var layout = rec.layout;
    var cfg = layout.cfg;
    var codeKey = rec.code && state.keys[rec.code] ? rec.code : (state.keys[state.activeCode] ? state.activeCode : Object.keys(state.keys)[0]);
    var key = state.keys[codeKey] || { p1: {}, p2: {}, p3: {} };
    var p1Pts = 0, p2Pts = 0, p3Pts = 0;

    // Phần I
    layout.part1.forEach(function (item) {
      var ans = String((key.p1 && key.p1[item.q]) || '').toUpperCase();
      var stuAns = rec.raw.p1[item.q] ? rec.raw.p1[item.q].val : '';
      rec.raw.p1[item.q].key = ans;
      rec.raw.p1[item.q].correct = Boolean(ans && stuAns === ans);
      if (rec.raw.p1[item.q].correct) p1Pts += Number(cfg.ptsP1) || 0;
    });

    // Phần II (thang Bộ 2025: 0,1 / 0,25 / 0,5 / 1,0)
    layout.part2.forEach(function (item) {
      var subRight = 0;
      item.subs.forEach(function (sb) {
        var ans = String((key.p2 && key.p2[item.q] && key.p2[item.q][sb.sub]) || '').toUpperCase();
        var r = rec.raw.p2[item.q][sb.sub];
        r.key = ans;
        r.correct = Boolean(ans && r.val === ans);
        if (r.correct) subRight++;
      });
      rec.raw.p2[item.q]._right = subRight;
      rec.raw.p2[item.q]._pts = P2_STAIR[subRight] || 0;
      p2Pts += rec.raw.p2[item.q]._pts;
    });

    // Phần III
    layout.part3.forEach(function (item) {
      var ans = normShortAns((key.p3 && key.p3[item.q]) || '');
      var stuAns = normShortAns(rec.raw.p3[item.q] ? rec.raw.p3[item.q].val : '');
      rec.raw.p3[item.q].key = ans;
      rec.raw.p3[item.q].correct = Boolean(ans && stuAns === ans);
      if (rec.raw.p3[item.q].correct) p3Pts += Number(cfg.ptsP3) || 0;
    });

    var p4Pts = Math.max(0, Number(rec.essayScore) || 0);
    rec.score = {
      p1: Math.round(p1Pts * 100) / 100,
      p2: Math.round(p2Pts * 100) / 100,
      p3: Math.round(p3Pts * 100) / 100,
      p4: Math.round(p4Pts * 100) / 100,
      total: Math.round((p1Pts + p2Pts + p3Pts + p4Pts) * 100) / 100,
      keyUsed: codeKey || ''
    };
    rec.overlayUrl = renderOverlayDataUrl(rec);
  }

  function renderOverlayDataUrl(rec) {
    var c = document.createElement('canvas');
    c.width = rec.warpCanvas.width;
    c.height = rec.warpCanvas.height;
    var ctx = c.getContext('2d');
    ctx.drawImage(rec.warpCanvas, 0, 0);

    function drawRing(cxSvg, cySvg, rSvg, color, width, fillAlpha) {
      var cx = (cxSvg - BX) / 2;
      var cy = (cySvg - BY) / 2;
      var r = (rSvg / 2) * 1.15;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      if (fillAlpha) {
        ctx.fillStyle = fillAlpha;
        ctx.fill();
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = width || 2.5;
      ctx.stroke();
    }

    // SBD & Mã đề overlay (xanh dương cho ok, vàng cho nghi ngờ)
    rec.layout.sbd.forEach(function (col, ci) {
      var r = rec.raw.sbd[ci];
      if (r.chosen) drawRing(r.chosen.cx, r.chosen.cy, r.chosen.r, '#0284c7', 2.2, 'rgba(2,132,199,0.18)');
      else if (r.state !== 'ok') drawRing(col.x, col.digits[0].cy - 18, 18, '#d97706', 2.4, 'rgba(245,158,11,0.2)');
    });
    rec.layout.code.forEach(function (col, ci) {
      var r = rec.raw.code[ci];
      if (r.chosen) drawRing(r.chosen.cx, r.chosen.cy, r.chosen.r, '#0284c7', 2.2, 'rgba(2,132,199,0.18)');
      else if (r.state !== 'ok') drawRing(col.x, col.digits[0].cy - 18, 18, '#d97706', 2.4, 'rgba(245,158,11,0.2)');
    });

    // Phần I
    rec.layout.part1.forEach(function (item) {
      var r = rec.raw.p1[item.q];
      if (r.chosen) {
        if (!r.key) drawRing(r.chosen.cx, r.chosen.cy, r.chosen.r, '#0284c7', 2.4, 'rgba(2,132,199,0.15)');
        else if (r.correct) drawRing(r.chosen.cx, r.chosen.cy, r.chosen.r, '#16a34a', 2.8, 'rgba(22,163,74,0.22)');
        else drawRing(r.chosen.cx, r.chosen.cy, r.chosen.r, '#dc2626', 2.8, 'rgba(220,38,38,0.22)');
      }
      if (r.key && !r.correct) {
        var ko = item.opts.find(function (o) { return o.val === r.key; });
        if (ko) drawRing(ko.cx, ko.cy, ko.r, '#2563eb', 2.2, null);
      }
      if (r.state === 'double') {
        item.opts.forEach(function (o) { drawRing(o.cx, o.cy, o.r * 0.85, '#d97706', 1.4, null); });
      }
    });

    // Phần II
    rec.layout.part2.forEach(function (item) {
      item.subs.forEach(function (sb) {
        var r = rec.raw.p2[item.q][sb.sub];
        if (r.chosen) {
          if (!r.key) drawRing(r.chosen.cx, r.chosen.cy, r.chosen.r, '#0284c7', 2.2, 'rgba(2,132,199,0.16)');
          else if (r.correct) drawRing(r.chosen.cx, r.chosen.cy, r.chosen.r, '#16a34a', 2.6, 'rgba(22,163,74,0.22)');
          else drawRing(r.chosen.cx, r.chosen.cy, r.chosen.r, '#dc2626', 2.6, 'rgba(220,38,38,0.22)');
        }
        if (r.key && !r.correct) {
          var ko = sb.opts.find(function (o) { return o.val === r.key; });
          if (ko) drawRing(ko.cx, ko.cy, ko.r, '#2563eb', 2.0, null);
        }
      });
    });

    // Phần III
    rec.layout.part3.forEach(function (item) {
      var pr = rec.raw.p3[item.q];
      pr.cols.forEach(function (cr) {
        if (cr.chosen) {
          var colColor = !pr.key ? '#0284c7' : (pr.correct ? '#16a34a' : '#dc2626');
          drawRing(cr.chosen.cx, cr.chosen.cy, cr.chosen.r, colColor, 2.2, pr.correct ? 'rgba(22,163,74,0.18)' : 'rgba(220,38,38,0.16)');
        }
      });
    });

    return c.toDataURL('image/jpeg', 0.85);
  }

  async function processFiles(fileList) {
    if (!fileList || !fileList.length) return;
    var status = document.getElementById('omr-scan-status');
    var setStatus = function (msg) { if (status) status.textContent = msg; };

    for (var fi = 0; fi < fileList.length; fi++) {
      var file = fileList[fi];
      var isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
      if (isPdf) {
        try {
          setStatus('⏳ Đang nạp trình đọc PDF...');
          var pdfjs = await loadPdfJs();
          var buf = await file.arrayBuffer();
          var pdf = await pdfjs.getDocument({ data: buf }).promise;
          for (var p = 1; p <= pdf.numPages; p++) {
            setStatus('⏳ Đang quét ' + file.name + ' — trang ' + p + '/' + pdf.numPages + '...');
            var page = await pdf.getPage(p);
            var vp = page.getViewport({ scale: 2.0 });
            var c = document.createElement('canvas');
            c.width = vp.width; c.height = vp.height;
            await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
            var rec = readAndGradeCanvas(c, file.name, p);
            scanResults.push(rec);
          }
        } catch (err) {
          alert('Lỗi đọc PDF "' + file.name + '": ' + (err && err.message ? err.message : err));
        }
      } else if (/^image\//.test(file.type)) {
        setStatus('⏳ Đang quét ảnh ' + file.name + '...');
        await new Promise(function (resolve) {
          var img = new Image();
          var url = URL.createObjectURL(file);
          img.onload = function () {
            var c = document.createElement('canvas');
            var scale = Math.min(1, 1800 / img.width);
            c.width = Math.round(img.width * scale);
            c.height = Math.round(img.height * scale);
            c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
            URL.revokeObjectURL(url);
            scanResults.push(readAndGradeCanvas(c, file.name, 1));
            resolve();
          };
          img.onerror = function () { URL.revokeObjectURL(url); resolve(); };
          img.src = url;
        });
      }
    }
    if (scanResults.length && activeResultIdx < 0) activeResultIdx = 0;
    setStatus('✅ Đã quét xong ' + scanResults.length + ' phiếu!');
    renderBody();
  }

  function exportCSV() {
    if (!scanResults.length) { alert('Chưa có kết quả nào để xuất!'); return; }
    var rows = [['STT', 'SBD / Mã HS', 'Họ và tên', 'Lớp', 'Mã đề', 'Điểm P.I', 'Điểm P.II', 'Điểm P.III', 'Tự luận (P.IV)', 'Tổng điểm', 'File scan', 'Trang', 'Ghi chú']];
    scanResults.forEach(function (r, idx) {
      var note = r.borderDetected ? '' : 'Căn theo tỉ lệ A4';
      if (r.issues > 0) note = (note ? note + ' | ' : '') + r.issues + ' ô nghi ngờ';
      rows.push([idx + 1, r.sbd, r.stuName, r.stuCls, r.code, fmtNum(r.score.p1), fmtNum(r.score.p2), fmtNum(r.score.p3), fmtNum(r.score.p4), fmtNum(r.score.total), r.fileName, r.pageNo, note]);
    });
    var csv = '\uFEFF' + rows.map(function (row) {
      return row.map(function (cell) {
        var s = String(cell == null ? '' : cell);
        return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      }).join(',');
    }).join('\r\n');
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    a.download = 'BangDiem_OMR_' + (state.cfg.subject || 'KT').replace(/\s+/g, '_') + '.csv';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  }

  /* ==========================================================================
   * 4. GIAO DIỆN QUẢN LÝ OMR (3 tab: Thiết kế & In | Đáp án | Quét & Chấm)
   * ========================================================================== */
  function ensureModal() {
    var m = document.getElementById('omr-modal');
    if (m) return m;
    m = document.createElement('div');
    m.id = 'omr-modal';
    m.className = 'hidden';
    m.style.cssText = 'position:fixed;inset:0;z-index:9990;background:#f1f5f9;display:flex;flex-direction:column;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;';
    m.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 18px;background:linear-gradient(135deg,#0f766e 0%,#0d9488 55%,#0284c7 100%);color:#fff;box-shadow:0 4px 14px rgba(15,23,42,.18);flex-wrap:wrap">' +
        '<div style="display:flex;align-items:center;gap:10px">' +
          '<button type="button" onclick="OMRModule.close()" style="padding:7px 14px;border-radius:999px;border:none;background:rgba(255,255,255,.2);color:#fff;font-weight:800;font-size:13px;cursor:pointer">← Đóng</button>' +
          '<div><div style="font-size:17px;font-weight:900;letter-spacing:.2px">📝 PHIẾU TÔ CHUẨN BỘ &amp; CHẤM SCAN</div><div style="font-size:11.5px;opacity:.9;font-weight:600">Không ô đen ở góc • In A4 sắc nét • Quét PDF/Ảnh tự chấm ngay trên web</div></div>' +
        '</div>' +
        '<div id="omr-tabs" style="display:flex;gap:6px;background:rgba(15,23,42,.18);padding:4px;border-radius:999px"></div>' +
      '</div>' +
      '<div id="omr-body" style="flex:1;overflow:auto;padding:16px"></div>';
    document.body.appendChild(m);
    return m;
  }

  function renderTabs() {
    var el = document.getElementById('omr-tabs');
    if (!el) return;
    var tabs = [
      ['design', '📄 1. Mẫu & In phiếu'],
      ['keys', '🔑 2. Đáp án'],
      ['scan', '📷 3. Quét & Chấm (' + scanResults.length + ')']
    ];
    el.innerHTML = tabs.map(function (t) {
      var on = state.activeTab === t[0];
      return '<button type="button" onclick="OMRModule.setTab(\'' + t[0] + '\')" style="padding:7px 14px;border-radius:999px;border:none;font-weight:800;font-size:13px;cursor:pointer;background:' + (on ? '#ffffff' : 'transparent') + ';color:' + (on ? '#0f766e' : '#ffffff') + '">' + t[1] + '</button>';
    }).join('');
  }

  function renderDesignTab() {
    var cfg = state.cfg;
    var layout = buildLayout(cfg);
    var tplBtns = Object.keys(TEMPLATES).map(function (k) {
      var t = TEMPLATES[k];
      var on = cfg.id === k;
      return '<button type="button" onclick="OMRModule.applyTemplate(\'' + k + '\')" style="text-align:left;padding:10px 12px;border-radius:12px;border:2px solid ' + (on ? '#0f766e' : '#e2e8f0') + ';background:' + (on ? '#f0fdfa' : '#ffffff') + ';cursor:pointer">' +
        '<div style="font-weight:900;font-size:13.5px;color:' + (on ? '#0f766e' : '#0f172a') + '">' + esc(t.name) + '</div>' +
        '<div style="font-size:11.5px;color:#64748b;font-weight:600;margin-top:2px">' + esc(t.desc) + '</div>' +
      '</button>';
    }).join('');

    var inpStyle = 'width:100%;box-sizing:border-box;padding:8px 10px;border-radius:10px;border:1px solid #cbd5e1;font-size:13.5px;font-weight:700;color:#0f172a;background:#fff;';
    var lblStyle = 'display:block;font-size:11.5px;font-weight:800;color:#475569;margin-bottom:4px;text-transform:uppercase;';

    return '<div style="display:grid;grid-template-columns:minmax(310px,380px) 1fr;gap:16px;align-items:start;max-width:1440px;margin:0 auto">' +
      '<div style="background:#fff;border-radius:16px;padding:16px;border:1px solid #e2e8f0;box-shadow:0 4px 12px rgba(15,23,42,.05);display:flex;flex-direction:column;gap:12px">' +
        '<div style="font-weight:900;font-size:14px;color:#0f172a">KIỂU PHIẾU</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
          '<button type="button" onclick="OMRModule.setCfg(\'sheetMode\',\'bubble\',true)" style="padding:9px 8px;border-radius:10px;border:2px solid ' + (cfg.sheetMode !== 'write' ? '#0f766e' : '#e2e8f0') + ';background:' + (cfg.sheetMode !== 'write' ? '#f0fdfa' : '#fff') + ';color:' + (cfg.sheetMode !== 'write' ? '#0f766e' : '#334155') + ';font-weight:800;font-size:12.5px;cursor:pointer">🔘 Phiếu tô (OMR)</button>' +
          '<button type="button" onclick="OMRModule.setCfg(\'sheetMode\',\'write\',true)" style="padding:9px 8px;border-radius:10px;border:2px solid ' + (cfg.sheetMode === 'write' ? '#0f766e' : '#e2e8f0') + ';background:' + (cfg.sheetMode === 'write' ? '#f0fdfa' : '#fff') + ';color:' + (cfg.sheetMode === 'write' ? '#0f766e' : '#334155') + ';font-weight:800;font-size:12.5px;cursor:pointer">✍️ Phiếu ghi đáp án</button>' +
        '</div>' +
        '<hr style="border:none;border-top:1px solid #e2e8f0;margin:2px 0">' +
        '<div style="font-weight:900;font-size:14px;color:#0f172a">CHỌN MẪU PHIẾU SẴN CÓ</div>' +
        '<div style="display:flex;flex-direction:column;gap:8px">' + tplBtns + '</div>' +
        '<hr style="border:none;border-top:1px solid #e2e8f0;margin:2px 0">' +
        '<div style="font-weight:900;font-size:14px;color:#0f172a">ĐIỀU CHỈNH SỐ CÂU &amp; TIÊU ĐỀ</div>' +
        '<div><label style="' + lblStyle + '">Tiêu đề phiếu</label><input style="' + inpStyle + '" value="' + esc(cfg.title) + '" oninput="OMRModule.setCfg(\'title\',this.value)"></div>' +
        '<div><label style="' + lblStyle + '">Kì thi / Bài kiểm tra (bấm chọn nhanh)</label>' +
          '<div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:6px">' +
            EXAM_PRESETS.map(function (ep) {
              var on = String(cfg.examName || '') === ep;
              return '<button type="button" onclick="OMRModule.setCfg(\'examName\',' + JSON.stringify(ep).replace(/"/g, '&quot;') + ',true)" style="padding:4px 9px;border-radius:999px;border:1.5px solid ' + (on ? '#0f766e' : '#cbd5e1') + ';background:' + (on ? '#0f766e' : '#f8fafc') + ';color:' + (on ? '#fff' : '#334155') + ';font-size:11.5px;font-weight:700;cursor:pointer">' + esc(ep) + '</button>';
            }).join('') +
            '<button type="button" onclick="OMRModule.setCfg(\'examName\',\'\',true)" style="padding:4px 9px;border-radius:999px;border:1.5px solid #cbd5e1;background:#fff;color:#64748b;font-size:11.5px;font-weight:700;cursor:pointer">Ẩn</button>' +
          '</div>' +
          '<input style="' + inpStyle + '" value="' + esc(cfg.examName || '') + '" placeholder="Hoặc tự gõ tên kì thi..." oninput="OMRModule.setCfg(\'examName\',this.value)">' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
          '<div><label style="' + lblStyle + '">Môn học</label><input style="' + inpStyle + '" value="' + esc(cfg.subject) + '" oninput="OMRModule.setCfg(\'subject\',this.value)">' +
            '<div style="display:flex;gap:4px;margin-top:4px">' +
              '<button type="button" onclick="OMRModule.setCfg(\'subject\',\'Toán học\',true)" style="flex:1;padding:3px 6px;border-radius:6px;border:1px solid ' + (String(cfg.subject || '').trim().toLowerCase() === 'toán học' ? '#0f766e' : '#cbd5e1') + ';background:' + (String(cfg.subject || '').trim().toLowerCase() === 'toán học' ? '#0f766e' : '#f8fafc') + ';color:' + (String(cfg.subject || '').trim().toLowerCase() === 'toán học' ? '#fff' : '#334155') + ';font-size:11px;font-weight:700;cursor:pointer">Toán học</button>' +
              '<button type="button" onclick="OMRModule.setCfg(\'subject\',\'Hóa học\',true)" style="flex:1;padding:3px 6px;border-radius:6px;border:1px solid ' + (String(cfg.subject || '').trim().toLowerCase() === 'hóa học' ? '#0f766e' : '#cbd5e1') + ';background:' + (String(cfg.subject || '').trim().toLowerCase() === 'hóa học' ? '#0f766e' : '#f8fafc') + ';color:' + (String(cfg.subject || '').trim().toLowerCase() === 'hóa học' ? '#fff' : '#334155') + ';font-size:11px;font-weight:700;cursor:pointer">Hóa học</button>' +
            '</div>' +
          '</div>' +
          '<div><label style="' + lblStyle + '">Ngày kiểm tra</label>' +
            '<input type="date" style="' + inpStyle + '" value="' + esc(cfg.examDate || '') + '" onchange="OMRModule.setCfg(\'examDate\',this.value,true)">' +
            '<div style="display:flex;gap:4px;margin-top:4px">' +
              '<button type="button" onclick="OMRModule.setToday()" style="flex:1;padding:3px 6px;border-radius:6px;border:1px solid #cbd5e1;background:#f0fdfa;color:#0f766e;font-size:11px;font-weight:700;cursor:pointer">Hôm nay</button>' +
              '<button type="button" onclick="OMRModule.setCfg(\'examDate\',\'\',true)" style="flex:1;padding:3px 6px;border-radius:6px;border:1px solid #cbd5e1;background:#fff;color:#64748b;font-size:11px;font-weight:700;cursor:pointer">Để trống</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:8px">' +
          '<div><label style="' + lblStyle + '">P.I (0–40)</label><input type="number" min="0" max="40" style="' + inpStyle + '" value="' + cfg.p1 + '" onchange="OMRModule.setCfg(\'p1\',+this.value,true)"></div>' +
          '<div><label style="' + lblStyle + '">P.II (0–8)</label><input type="number" min="0" max="8" style="' + inpStyle + '" value="' + cfg.p2 + '" onchange="OMRModule.setCfg(\'p2\',+this.value,true)"></div>' +
          '<div><label style="' + lblStyle + '">P.III (0–6)</label><input type="number" min="0" max="6" style="' + inpStyle + '" value="' + cfg.p3 + '" onchange="OMRModule.setCfg(\'p3\',+this.value,true)"></div>' +
          '<div><label style="' + lblStyle + '">Trang TL</label><input type="number" min="0" max="6" title="0 = không có Tự luận; 1–6 = số trang Tự luận (mặc định 3 trang)" style="' + inpStyle + '" value="' + ((cfg.p4Lines || 0) > 0 ? (cfg.p4Pages || 3) : 0) + '" onchange="OMRModule.setEssayPages(+this.value)"></div>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:8px">' +
          '<div><label style="' + lblStyle + '">Ô SBD</label><input type="number" min="4" max="6" style="' + inpStyle + '" value="' + cfg.sbdDigits + '" onchange="OMRModule.setCfg(\'sbdDigits\',+this.value,true)"></div>' +
          '<div><label style="' + lblStyle + '">Ô Mã đề</label><input type="number" min="3" max="4" style="' + inpStyle + '" value="' + cfg.codeDigits + '" onchange="OMRModule.setCfg(\'codeDigits\',+this.value,true)"></div>' +
          '<div><label style="' + lblStyle + '">Đ.P1</label><input type="number" step="0.05" style="' + inpStyle + '" value="' + cfg.ptsP1 + '" onchange="OMRModule.setCfg(\'ptsP1\',+this.value,true)"></div>' +
          '<div><label style="' + lblStyle + '">Đ.P3</label><input type="number" step="0.05" style="' + inpStyle + '" value="' + cfg.ptsP3 + '" onchange="OMRModule.setCfg(\'ptsP3\',+this.value,true)"></div>' +
        '</div>' +
        '<label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;color:#334155;cursor:pointer"><input type="checkbox" ' + (cfg.showBrand !== false ? 'checked' : '') + ' onchange="OMRModule.setCfg(\'showBrand\',this.checked,true)"> Hiện dòng "LỚP HỌC THẦY THỌ"</label>' +
        '<label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;color:#0f766e;cursor:pointer"><input type="checkbox" ' + (cfg.showWorkLines ? 'checked' : '') + ' onchange="OMRModule.setCfg(\'showWorkLines\',this.checked,true)"> ✍️ Thêm dòng trình bày cho P.II &amp; P.III</label>' +
        '<label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;color:#475569;cursor:pointer"><input type="checkbox" ' + (cfg.p4Ruled !== false ? 'checked' : '') + ' onchange="OMRModule.setCfg(\'p4Ruled\',this.checked,true)"> 📏 Hiện dòng kẻ ngang phần tự luận</label>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
          '<button id="omr-btn-download-pdf" type="button" onclick="OMRModule.downloadPDF()" style="padding:12px 10px;border-radius:12px;border:none;background:linear-gradient(135deg,#0f766e,#0d9488);color:#fff;font-weight:900;font-size:13.5px;cursor:pointer;box-shadow:0 6px 16px rgba(15,118,110,.26)">📥 TẢI PHIẾU (PDF)</button>' +
          '<button type="button" onclick="OMRModule.print()" style="padding:12px 10px;border-radius:12px;border:none;background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;font-weight:900;font-size:13.5px;cursor:pointer;box-shadow:0 6px 16px rgba(2,132,199,.26)">🖨️ IN PHIẾU A4</button>' +
        '</div>' +
      '</div>' +
      '<div style="background:#cbd5e1;border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:18px;align-items:center;min-height:600px">' +
        '<div id="omr-preview-box" style="width:100%;max-width:680px;display:flex;flex-direction:column;gap:18px">' +
          renderAllPagesSVG(layout).map(function (svg) { return '<div style="box-shadow:0 18px 42px rgba(15,23,42,.22);background:#fff;border-radius:4px;overflow:hidden">' + svg + '</div>'; }).join('') +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderKeysTab() {
    var cfg = state.cfg;
    var codes = Object.keys(state.keys);
    if (!state.keys[state.activeCode]) state.activeCode = codes[0] || '101';
    var key = state.keys[state.activeCode] || { p1: {}, p2: {}, p3: {} };

    var codePills = codes.map(function (c) {
      var on = c === state.activeCode;
      return '<div style="display:inline-flex;align-items:center;gap:4px;background:' + (on ? '#0f766e' : '#f1f5f9') + ';color:' + (on ? '#fff' : '#0f172a') + ';border-radius:999px;padding:4px 6px 4px 12px">' +
        '<button type="button" onclick="OMRModule.selectCode(\'' + esc(c) + '\')" style="border:none;background:transparent;color:inherit;font-weight:800;font-size:13px;cursor:pointer">Mã ' + esc(c) + '</button>' +
        (codes.length > 1 ? '<button type="button" onclick="OMRModule.deleteCode(\'' + esc(c) + '\')" style="border:none;background:rgba(255,255,255,.25);color:inherit;border-radius:999px;width:20px;height:20px;cursor:pointer;font-size:11px;line-height:1">×</button>' : '') +
      '</div>';
    }).join('');

    var h = '<div style="max-width:1200px;margin:0 auto;display:flex;flex-direction:column;gap:14px">' +
      '<div style="background:#fff;border-radius:16px;padding:14px 16px;border:1px solid #e2e8f0;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px"><b style="font-size:14px;color:#0f172a">Mã đề:</b>' + codePills +
          '<button type="button" onclick="OMRModule.addCode()" style="padding:6px 12px;border-radius:999px;border:1.5px dashed #0f766e;background:#f0fdfa;color:#0f766e;font-weight:800;font-size:12.5px;cursor:pointer">+ Thêm mã đề</button>' +
        '</div>' +
        '<div style="font-size:12px;color:#64748b;font-weight:700">Tự lưu ngay khi bấm • Có thể dùng nhiều mã đề cùng lúc</div>' +
      '</div>';

    if (cfg.p1 > 0) {
      h += '<div style="background:#fff;border-radius:16px;padding:16px;border:1px solid #e2e8f0">' +
        '<div style="font-weight:900;font-size:14.5px;color:#0f172a;margin-bottom:10px">PHẦN I — Nhiều lựa chọn (' + cfg.p1 + ' câu • ' + fmtNum(cfg.ptsP1) + ' đ/câu)</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px">';
      for (var q = 1; q <= cfg.p1; q++) {
        var cur = (key.p1 && key.p1[q]) || '';
        h += '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 10px;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0"><b style="font-size:13px;min-width:28px">C' + q + '</b><div style="display:flex;gap:4px">' +
          P1_OPTS.map(function (o) {
            var on = cur === o;
            return '<button type="button" onclick="OMRModule.setKeyP1(' + q + ',\'' + o + '\')" style="width:30px;height:30px;border-radius:999px;border:1.5px solid ' + (on ? '#0f766e' : '#cbd5e1') + ';background:' + (on ? '#0f766e' : '#fff') + ';color:' + (on ? '#fff' : '#334155') + ';font-weight:800;font-size:12.5px;cursor:pointer">' + o + '</button>';
          }).join('') +
        '</div></div>';
      }
      h += '</div></div>';
    }

    if (cfg.p2 > 0) {
      h += '<div style="background:#fff;border-radius:16px;padding:16px;border:1px solid #e2e8f0">' +
        '<div style="font-weight:900;font-size:14.5px;color:#0f172a;margin-bottom:10px">PHẦN II — Đúng / Sai (' + cfg.p2 + ' câu • Thang Bộ 2025)</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px">';
      for (var q2 = 1; q2 <= cfg.p2; q2++) {
        var qObj = (key.p2 && key.p2[q2]) || {};
        h += '<div style="padding:10px;border-radius:12px;background:#f8fafc;border:1px solid #e2e8f0"><div style="font-weight:900;color:#0f766e;font-size:13px;margin-bottom:6px">Câu ' + q2 + '</div>';
        P2_SUBS.forEach(function (sb) {
          var cur2 = qObj[sb] || '';
          h += '<div style="display:flex;align-items:center;justify-content:space-between;margin-top:4px"><b style="font-size:13px">' + sb + ')</b><div style="display:flex;gap:6px">' +
            ['Đ', 'S'].map(function (o) {
              var on = cur2 === o;
              var bg = on ? (o === 'Đ' ? '#0f766e' : '#be123c') : '#fff';
              return '<button type="button" onclick="OMRModule.setKeyP2(' + q2 + ',\'' + sb + '\',\'' + o + '\')" style="width:42px;height:28px;border-radius:999px;border:1.5px solid ' + (on ? bg : '#cbd5e1') + ';background:' + bg + ';color:' + (on ? '#fff' : '#334155') + ';font-weight:800;font-size:12px;cursor:pointer">' + o + '</button>';
            }).join('') +
          '</div></div>';
        });
        h += '</div>';
      }
      h += '</div></div>';
    }

    if (cfg.p3 > 0) {
      h += '<div style="background:#fff;border-radius:16px;padding:16px;border:1px solid #e2e8f0">' +
        '<div style="font-weight:900;font-size:14.5px;color:#0f172a;margin-bottom:10px">PHẦN III — Trả lời ngắn (' + cfg.p3 + ' câu • ' + fmtNum(cfg.ptsP3) + ' đ/câu, dùng dấu phẩy `,`)</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px">';
      for (var q3 = 1; q3 <= cfg.p3; q3++) {
        var cur3 = (key.p3 && key.p3[q3]) || '';
        h += '<div style="padding:10px;border-radius:12px;background:#f8fafc;border:1px solid #e2e8f0"><label style="display:block;font-weight:900;color:#0f766e;font-size:12.5px;margin-bottom:4px">Câu ' + q3 + '</label>' +
          '<input value="' + esc(cur3) + '" placeholder="VD: -2,5" oninput="OMRModule.setKeyP3(' + q3 + ',this.value)" style="width:100%;box-sizing:border-box;padding:7px 10px;border-radius:8px;border:1.5px solid #cbd5e1;font-weight:800;font-size:14px;text-align:center"></div>';
      }
      h += '</div></div>';
    }

    h += '</div>';
    return h;
  }

  function renderScanTab() {
    var active = (activeResultIdx >= 0 && scanResults[activeResultIdx]) ? scanResults[activeResultIdx] : null;
    var listHtml = scanResults.map(function (r, idx) {
      var on = idx === activeResultIdx;
      return '<div onclick="OMRModule.selectResult(' + idx + ')" style="padding:10px 12px;border-radius:12px;border:2px solid ' + (on ? '#0f766e' : '#e2e8f0') + ';background:' + (on ? '#f0fdfa' : '#fff') + ';cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:8px">' +
        '<div style="min-width:0">' +
          '<div style="font-weight:900;font-size:13.5px;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(r.stuName || ('SBD: ' + r.sbd)) + '</div>' +
          '<div style="font-size:11.5px;color:#64748b;font-weight:700">SBD: ' + esc(r.sbd) + ' • MĐ: ' + esc(r.code) + (r.issues ? ' • <span style="color:#d97706">⚠ ' + r.issues + '</span>' : '') + '</div>' +
        '</div>' +
        '<div style="font-weight:900;font-size:17px;color:#0f766e">' + fmtNum(r.score.total) + '</div>' +
      '</div>';
    }).join('');

    var detailHtml = '';
    if (active) {
      detailHtml =
        '<div style="display:grid;grid-template-columns:1fr minmax(260px,330px);gap:14px;align-items:start">' +
          '<div style="background:#cbd5e1;border-radius:14px;padding:12px;text-align:center"><img src="' + active.overlayUrl + '" style="max-width:100%;border-radius:4px;box-shadow:0 8px 24px rgba(15,23,42,.2)"></div>' +
          '<div style="background:#fff;border-radius:14px;padding:14px;border:1px solid #e2e8f0;display:flex;flex-direction:column;gap:10px">' +
            '<div style="font-weight:900;font-size:15px;color:#0f172a">' + esc(active.stuName || 'Chưa khớp tên HS') + '</div>' +
            '<div style="font-size:12px;color:#64748b;font-weight:700">' + esc(active.fileName) + ' (Trang ' + active.pageNo + ') • ' + (active.borderDetected ? '<span style="color:#15803d">Đã tự căn viền chuẩn</span>' : '<span style="color:#d97706">Căn theo tỉ lệ A4</span>') + '</div>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
              '<div><label style="font-size:11px;font-weight:800;color:#64748b">SBD / Mã HS</label><input value="' + esc(active.sbd) + '" onchange="OMRModule.updateResultField(' + activeResultIdx + ',\'sbd\',this.value)" style="width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid #cbd5e1;border-radius:8px;font-weight:800"></div>' +
              '<div><label style="font-size:11px;font-weight:800;color:#64748b">Mã đề</label><input value="' + esc(active.code) + '" onchange="OMRModule.updateResultField(' + activeResultIdx + ',\'code\',this.value)" style="width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid #cbd5e1;border-radius:8px;font-weight:800"></div>' +
            '</div>' +
            '<div><label style="font-size:11px;font-weight:800;color:#0f766e">Điểm Tự luận (Phần IV)</label><input type="number" step="0.25" min="0" max="10" value="' + (active.essayScore || 0) + '" onchange="OMRModule.updateEssayScore(' + activeResultIdx + ',this.value)" style="width:100%;box-sizing:border-box;padding:7px 10px;border:1.5px solid #0f766e;border-radius:8px;font-weight:900;font-size:15px;color:#0f766e"></div>' +
            '<div style="padding:10px;border-radius:12px;background:#f0fdfa;border:1px solid #99f6e4;display:grid;grid-template-columns:repeat(5,1fr);text-align:center">' +
              '<div><div style="font-size:10px;color:#475569;font-weight:800">P.I</div><b style="font-size:14px">' + fmtNum(active.score.p1) + '</b></div>' +
              '<div><div style="font-size:10px;color:#475569;font-weight:800">P.II</div><b style="font-size:14px">' + fmtNum(active.score.p2) + '</b></div>' +
              '<div><div style="font-size:10px;color:#475569;font-weight:800">P.III</div><b style="font-size:14px">' + fmtNum(active.score.p3) + '</b></div>' +
              '<div><div style="font-size:10px;color:#475569;font-weight:800">P.IV</div><b style="font-size:14px">' + fmtNum(active.score.p4) + '</b></div>' +
              '<div><div style="font-size:10px;color:#0f766e;font-weight:800">TỔNG</div><b style="font-size:17px;color:#0f766e">' + fmtNum(active.score.total) + '</b></div>' +
            '</div>' +
            '<div style="font-size:11.5px;color:#475569;font-weight:700">Chú thích: <span style="color:#16a34a">● Đúng</span> &nbsp; <span style="color:#dc2626">● Sai</span> &nbsp; <span style="color:#2563eb">○ Đáp án đúng</span> &nbsp; <span style="color:#d97706">● Nghi ngờ</span></div>' +
            '<div style="font-size:12px;font-weight:700;color:#64748b">Độ nhạy đọc tô (kéo nếu bút mờ): <b>' + state.threshold.toFixed(2) + '</b><input type="range" min="0.12" max="0.38" step="0.02" value="' + state.threshold + '" onchange="OMRModule.setThreshold(+this.value)" style="width:100%"></div>' +
          '</div>' +
        '</div>';
    } else {
      detailHtml = '<div style="background:#fff;border-radius:16px;padding:48px 20px;border:2px dashed #cbd5e1;text-align:center;color:#64748b;font-weight:700">' +
        '<div style="font-size:38px;margin-bottom:8px">📄</div>' +
        'Tải lên file <b>Scan PDF nhiều trang</b> hoặc <b>nhiều ảnh JPG/PNG</b> để web tự động căn viền, đọc đáp án và chấm điểm!' +
      '</div>';
    }

    return '<div style="max-width:1440px;margin:0 auto;display:flex;flex-direction:column;gap:14px">' +
      '<div style="background:#fff;border-radius:16px;padding:14px 16px;border:1px solid #e2e8f0;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px">' +
          '<label style="padding:10px 18px;border-radius:12px;background:linear-gradient(135deg,#0f766e,#0284c7);color:#fff;font-weight:900;font-size:13.5px;cursor:pointer">📤 Tải file Scan (PDF / Ảnh)<input type="file" accept="application/pdf,image/*" multiple style="display:none" onchange="OMRModule.handleFiles(this.files);this.value=\'\'"></label>' +
          '<span id="omr-scan-status" style="font-size:13px;font-weight:700;color:#475569">' + (scanResults.length ? 'Đã quét ' + scanResults.length + ' phiếu' : 'Chưa tải file scan nào') + '</span>' +
        '</div>' +
        '<div style="display:flex;gap:8px">' +
          (scanResults.length ? '<button type="button" onclick="OMRModule.clearResults()" style="padding:9px 14px;border-radius:10px;border:1px solid #cbd5e1;background:#f8fafc;color:#475569;font-weight:800;font-size:13px;cursor:pointer">🗑 Xóa danh sách</button>' : '') +
          '<button type="button" onclick="OMRModule.exportCSV()" style="padding:9px 16px;border-radius:10px;border:none;background:#16a34a;color:#fff;font-weight:800;font-size:13px;cursor:pointer">📥 Xuất Excel (CSV)</button>' +
        '</div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:minmax(240px,290px) 1fr;gap:14px;align-items:start">' +
        '<div style="display:flex;flex-direction:column;gap:8px;max-height:72vh;overflow:auto">' + (listHtml || '<div style="padding:14px;border-radius:12px;background:#fff;border:1px solid #e2e8f0;color:#94a3b8;font-size:13px;font-weight:700;text-align:center">Danh sách bài đã quét</div>') + '</div>' +
        '<div>' + detailHtml + '</div>' +
      '</div>' +
    '</div>';
  }

  function renderBody() {
    renderTabs();
    var body = document.getElementById('omr-body');
    if (!body) return;
    if (state.activeTab === 'design') body.innerHTML = renderDesignTab();
    else if (state.activeTab === 'keys') body.innerHTML = renderKeysTab();
    else body.innerHTML = renderScanTab();
  }

  window.OMRModule = {
    open: function () {
      var m = ensureModal();
      m.classList.remove('hidden');
      m.style.display = 'flex';
      renderBody();
    },
    close: function () {
      var m = document.getElementById('omr-modal');
      if (m) { m.classList.add('hidden'); m.style.display = 'none'; }
    },
    setTab: function (tab) { state.activeTab = tab; saveState(); renderBody(); },
    applyTemplate: function (id) {
      if (!TEMPLATES[id]) return;
      state.cfg = Object.assign({}, TEMPLATES[id], { sheetMode: state.cfg.sheetMode || 'bubble', showWorkLines: Boolean(state.cfg.showWorkLines), p4Pages: TEMPLATES[id].p4Pages || 3, p4Ruled: TEMPLATES[id].p4Ruled !== false, examName: state.cfg.examName || 'Kiểm tra thường xuyên', examDate: state.cfg.examDate || '', examNote: '' });
      saveState(); renderBody();
    },
    setEssayPages: function (n) {
      var pages = Math.max(0, Math.min(6, parseInt(n, 10) || 0));
      state.cfg.p4Pages = pages;
      state.cfg.p4Lines = pages > 0 ? (state.cfg.p4Lines || 31) : 0;
      saveState(); renderBody();
    },
    setToday: function () {
      var d = new Date();
      var iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      state.cfg.examDate = iso;
      saveState(); renderBody();
    },
    setCfg: function (k, v, fullRerender) {
      state.cfg[k] = v;
      if (k === 'p1' || k === 'p2' || k === 'p3' || k === 'sbdDigits' || k === 'codeDigits') state.cfg.id = 'custom';
      saveState();
      if (fullRerender) { renderBody(); return; }
      var pv = document.getElementById('omr-preview-box');
      if (pv) {
        var lay = buildLayout(state.cfg);
        pv.innerHTML = renderAllPagesSVG(lay).map(function (svg) {
          return '<div style="box-shadow:0 18px 42px rgba(15,23,42,.22);background:#fff;border-radius:4px;overflow:hidden">' + svg + '</div>';
        }).join('');
      }
    },
    print: printSheet,
    downloadPDF: downloadSheetPDF,
    selectCode: function (c) { state.activeCode = c; saveState(); renderBody(); },
    addCode: function () {
      var nc = prompt('Nhập mã đề mới (VD: 102, 103...):', '');
      if (!nc) return;
      nc = nc.trim();
      if (!state.keys[nc]) state.keys[nc] = { p1: {}, p2: {}, p3: {} };
      state.activeCode = nc;
      saveState(); renderBody();
    },
    deleteCode: function (c) {
      if (!confirm('Xóa đáp án mã đề ' + c + '?')) return;
      delete state.keys[c];
      state.activeCode = Object.keys(state.keys)[0] || '101';
      saveState(); renderBody();
    },
    setKeyP1: function (q, v) {
      if (!state.keys[state.activeCode]) state.keys[state.activeCode] = { p1: {}, p2: {}, p3: {} };
      state.keys[state.activeCode].p1[q] = (state.keys[state.activeCode].p1[q] === v) ? '' : v;
      saveState(); scanResults.forEach(gradeRecord); renderBody();
    },
    setKeyP2: function (q, sub, v) {
      if (!state.keys[state.activeCode]) state.keys[state.activeCode] = { p1: {}, p2: {}, p3: {} };
      if (!state.keys[state.activeCode].p2[q]) state.keys[state.activeCode].p2[q] = {};
      state.keys[state.activeCode].p2[q][sub] = (state.keys[state.activeCode].p2[q][sub] === v) ? '' : v;
      saveState(); scanResults.forEach(gradeRecord); renderBody();
    },
    setKeyP3: function (q, v) {
      if (!state.keys[state.activeCode]) state.keys[state.activeCode] = { p1: {}, p2: {}, p3: {} };
      state.keys[state.activeCode].p3[q] = v;
      saveState(); scanResults.forEach(gradeRecord);
    },
    handleFiles: processFiles,
    selectResult: function (i) { activeResultIdx = i; renderBody(); },
    updateResultField: function (i, f, v) {
      var r = scanResults[i]; if (!r) return;
      r[f] = String(v || '').trim();
      if (f === 'sbd') {
        var stu = lookupStudentByCode(r.sbd);
        r.stuName = stu ? stu.name : '';
        r.stuCls = stu ? stu.cls : '';
      }
      gradeRecord(r); renderBody();
    },
    updateEssayScore: function (i, v) {
      var r = scanResults[i]; if (!r) return;
      var num = parseFloat(String(v || '0').replace(',', '.'));
      r.essayScore = (isFinite(num) && num >= 0) ? num : 0;
      gradeRecord(r); renderBody();
    },
    setThreshold: function (v) { state.threshold = v; saveState(); renderBody(); },
    clearResults: function () { scanResults = []; activeResultIdx = -1; renderBody(); },
    exportCSV: exportCSV
  };
})();
