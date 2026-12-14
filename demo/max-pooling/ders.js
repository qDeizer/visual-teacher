VT.ders({
  baslik: "Max Pooling: 4×4 tablodan 2×2 tabloya",
  zemin: "#0F1714",
  koyu: true,
  vurgu: "#FFB224",
  girdi: { tablo: [[1, 3, 2, 4], [5, 8, 1, 0], [2, 1, 9, 3], [0, 5, 4, 6]] },
  yeniGirdi() { return { tablo: [[4, 1, 0, 2], [2, 7, 3, 1], [6, 0, 5, 5], [1, 2, 8, 4]] }; },
  kur({ sahne, tl, girdi, bolum, adim, metin }) {
    /* ============ MODEL (dersin bütün değerleri) ============ */
    const T = girdi.tablo;
    const N = T.length;                 // girdi kenarı: 4
    const F = 2, S = 2;                 // pencere kenarı, stride
    const OUT = Math.floor((N - F) / S) + 1;  // çıktı kenarı: 2
    const quadMax = [];                 // dört kadranın en büyükleri
    for (let qr = 0; qr < OUT; qr++) for (let qc = 0; qc < OUT; qc++) {
      let m = -Infinity;
      for (let r = 0; r < F; r++) for (let c = 0; c < F; c++)
        m = Math.max(m, T[qr * F + r][qc * F + c]);
      quadMax.push(m);
    }

    /* ============ Yardımcılar (sonraki bölümler de bunları kullanır) ============ */
    const NS = "http://www.w3.org/2000/svg";
    const INK = "#F4F6F1", PANEL = "#1C2B26", CELLF = "#182420",
          GRID = "#2A3D36", AMBER = "#FFB224", TEAL = "#2DD4BF", DIM = "#9DB3AA";
    const SAYI = "Consolas, 'Courier New', monospace";
    const YAZI = "Verdana, Geneva, sans-serif";
    // Ana tablo geometrisi: x120-684, y150-714
    const GX = 120, GY = 150, CELL = 132, GAP = 12, STP = CELL + GAP;
    const cellX = c => GX + c * STP, cellY = r => GY + r * STP;
    const cellCX = c => cellX(c) + CELL / 2, cellCY = r => cellY(r) + CELL / 2;
    // Çıktı alanı geometrisi: x1090-1402, y270-582
    const OX = 1090, OY = 270, OCELL = 150, OGAP = 12, OSTP = OCELL + OGAP;
    const outCX = c => OX + c * OSTP + OCELL / 2, outCY = r => OY + r * OSTP + OCELL / 2;
    function E(tag, attrs, parent) {
      const n = document.createElementNS(NS, tag);
      for (const k in attrs) n.setAttribute(k, attrs[k]);
      if (parent) parent.appendChild(n);
      return n;
    }
    function TX(parent, x, y, str, size, fill, anchor) {
      const t = E("text", { x, y, "text-anchor": anchor || "middle",
        "font-size": size, fill, "font-family": YAZI }, parent);
      t.textContent = str;
      return t;
    }
    function NUM(parent, x, y, str, size) {
      const t = E("text", { x, y, "text-anchor": "middle",
        "dominant-baseline": "central", "font-size": size,
        fill: INK, "font-family": SAYI, "font-weight": "bold" }, parent);
      t.textContent = str;
      return t;
    }

    /* ============ SAHNE ============ */
    const svg = E("svg", { width: 1600, height: 900, viewBox: "0 0 1600 900" }, sahne);

    // ---- Fotoğraf çerçevesi (zaman 0: açılış karesi) ----
    const frame = E("rect", { x: GX, y: GY, width: 564, height: 564,
      rx: 14, fill: "none", stroke: TEAL, "stroke-width": 3 }, svg);
    const phLabel = TX(svg, GX + 282, GY + 292, "kedi fotoğrafı", 26, DIM);
    // Fotoğrafın kendisi: geometrik gece-kedisi (panel tonlarında)
    const photoArt = E("g", {}, svg);
    E("rect", { x: GX + 3, y: GY + 3, width: 558, height: 558, rx: 11, fill: PANEL }, photoArt);
    E("circle", { cx: 540, cy: 250, r: 38, fill: INK, opacity: 0.92 }, photoArt);
    E("circle", { cx: 220, cy: 230, r: 4, fill: INK, opacity: 0.7 }, photoArt);
    E("circle", { cx: 450, cy: 420, r: 4, fill: INK, opacity: 0.7 }, photoArt);
    E("circle", { cx: 300, cy: 300, r: 3, fill: INK, opacity: 0.6 }, photoArt);
    E("ellipse", { cx: 330, cy: 632, rx: 150, ry: 74, fill: "#0B1210" }, photoArt);
    E("circle", { cx: 330, cy: 470, r: 95, fill: "#0B1210", stroke: INK, "stroke-width": 3 }, photoArt);
    E("polygon", { points: "252,410 238,322 314,366", fill: "#0B1210", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, photoArt);
    E("polygon", { points: "408,410 422,322 346,366", fill: "#0B1210", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, photoArt);
    E("circle", { cx: 296, cy: 462, r: 11, fill: AMBER }, photoArt);
    E("circle", { cx: 364, cy: 462, r: 11, fill: AMBER }, photoArt);
    E("line", { x1: 240, y1: 500, x2: 180, y2: 488, stroke: INK, "stroke-width": 2, opacity: 0.7 }, photoArt);
    E("line", { x1: 240, y1: 512, x2: 182, y2: 516, stroke: INK, "stroke-width": 2, opacity: 0.7 }, photoArt);
    E("line", { x1: 420, y1: 500, x2: 480, y2: 488, stroke: INK, "stroke-width": 2, opacity: 0.7 }, photoArt);
    E("line", { x1: 420, y1: 512, x2: 478, y2: 516, stroke: INK, "stroke-width": 2, opacity: 0.7 }, photoArt);

    // ---- Izgara çizgileri (foto üstüne iner) ----
    const gridG = E("g", {}, svg);
    const gridLines = [];
    for (let k = 1; k <= 3; k++) {
      gridLines.push(E("line", { x1: GX + k * STP - GAP / 2, y1: GY,
        x2: GX + k * STP - GAP / 2, y2: GY + 564, stroke: TEAL, "stroke-width": 4 }, gridG));
      gridLines.push(E("line", { x1: GX, y1: GY + k * STP - GAP / 2,
        x2: GX + 564, y2: GY + k * STP - GAP / 2, stroke: TEAL, "stroke-width": 4 }, gridG));
    }
    gridLines.forEach(l => { l.style.strokeDasharray = "564"; l.style.strokeDashoffset = "564"; });

    // ---- Büyüyen kare + içinden çıkan sayı (zoomG/zoomNum ana tablodan SONRA kurulur) ----

    // ---- Ana tablo (16 hücre; 8'in sayısı zoomNum düğümünün ta kendisidir) ----
    const mainG = E("g", {}, svg);
    const cellRect = [], cellNum = [];
    for (let r = 0; r < N; r++) { cellRect.push([]); cellNum.push([]); }
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      const rc = E("rect", { x: cellX(c), y: cellY(r), width: CELL, height: CELL,
        rx: 8, fill: CELLF, stroke: GRID, "stroke-width": 2 }, mainG);
      cellRect[r][c] = rc;
      cellNum[r][c] = (r === 1 && c === 1) ? null
        : NUM(mainG, cellCX(c), cellCY(r) + 2, String(T[r][c]), 40);
    }
    // Etiketler
    const convLabel = TX(mainG, GX + 282, 100, "konvolüsyon çıktısı", 30, INK);
    const girdiTab = E("g", {}, mainG);
    E("rect", { x: GX, y: 118, width: 132, height: 32, rx: 8, fill: AMBER }, girdiTab);
    TX(girdiTab, GX + 66, 142, "GİRDİ", 22, "#0F1714", "middle").setAttribute("font-weight", "bold");
    const matrisTag = E("g", {}, mainG);
    E("rect", { x: GX, y: 748, width: 14, height: 34, rx: 4, fill: TEAL }, matrisTag);
    TX(matrisTag, GX + 30, 775, "matris = sayıların düzgün tablosu", 24, INK, "start");
    // Zoom karesi ve 8 sayısı: tablonun ÜSTÜNDE yaşar, 5. adımda tabloya kaynaşır
    const zoomG = E("g", {}, svg);
    const zoomRect = E("rect", { x: cellX(1), y: cellY(1), width: CELL, height: CELL,
      rx: 8, fill: CELLF, stroke: TEAL, "stroke-width": 6 }, zoomG);
    const zoomNum = NUM(zoomG, cellCX(1), cellCY(1) + 2, String(T[1][1]), 76);

    // ---- Satır / sütun / hücre vurguları + yan etiketler ----
    const rowG = E("g", {}, svg);
    E("rect", { x: GX, y: GY, width: 564, height: CELL, rx: 8,
      fill: TEAL, opacity: 0.16, stroke: TEAL, "stroke-width": 3 }, rowG);
    const rowT1 = TX(rowG, 712, 206, "satır", 28, INK, "start");
    rowT1.setAttribute("font-weight", "bold");
    TX(rowG, 712, 238, "soldan sağa • 4 tane", 22, DIM, "start");
    const colG = E("g", {}, svg);
    E("rect", { x: GX, y: GY, width: CELL, height: 564, rx: 8,
      fill: TEAL, opacity: 0.16, stroke: TEAL, "stroke-width": 3 }, colG);
    const colT1 = TX(colG, 712, 436, "sütun", 28, INK, "start");
    colT1.setAttribute("font-weight", "bold");
    TX(colG, 712, 468, "yukarıdan aşağı • 4 tane", 22, DIM, "start");
    const hcrG = E("g", {}, svg);
    E("rect", { x: cellX(1), y: cellY(1), width: CELL, height: CELL, rx: 8,
      fill: "none", stroke: INK, "stroke-width": 4 }, hcrG);
    const hcrT1 = TX(hcrG, 712, 636, "hücre", 28, INK, "start");
    hcrT1.setAttribute("font-weight", "bold");
    TX(hcrG, 712, 668, "1 kutu • 1 sayı", 22, DIM, "start");

    // ---- Güç çubukları (8: yüksek, 0: alçak) ----
    const barH = v => 10 + v * 14;
    const bar8 = E("rect", { x: cellCX(1) - 28, y: cellY(1) - barH(T[1][1]),
      width: 56, height: barH(T[1][1]), rx: 8, fill: AMBER }, svg);
    const bar0 = E("rect", { x: cellCX(3) - 28, y: cellY(1) - barH(T[1][3]),
      width: 56, height: barH(T[1][3]), rx: 6, fill: AMBER, opacity: 0.85 }, svg);
    const ring = E("circle", { cx: cellCX(1), cy: cellY(1) - barH(T[1][1]),
      r: 10, fill: "none", stroke: AMBER, "stroke-width": 4 }, svg);

    // ---- Çıktı alanı (boş 2×2) ----
    const outG = E("g", {}, svg);
    const outLabel = TX(outG, OX, 230, "çıktı", 28, INK, "start");
    outLabel.setAttribute("font-weight", "bold");
    const outSlot = [];
    for (let r = 0; r < OUT; r++) for (let c = 0; c < OUT; c++) {
      const s = E("rect", { x: OX + c * OSTP, y: OY + r * OSTP, width: OCELL, height: OCELL,
        rx: 10, fill: "none", stroke: DIM, "stroke-width": 3, "stroke-dasharray": "14 10" }, outG);
      outSlot.push(s);
    }
    // Çıktı sayıları: şimdilik boş yuvalar (3. bölümde değerler buraya uçacak)
    const outNum = [];
    for (let i = 0; i < OUT * OUT; i++)
      outNum.push(NUM(outG, outCX(i % OUT), outCY(Math.floor(i / OUT)) + 2, "", 44));

    // ---- Kocaman duvar tablosu (14. adım) ----
    const wallG = E("g", {}, svg);
    const wallLabel = TX(wallG, 120, 700, "gerçek fotoğraf → milyonlarca sayı", 24, INK, "start");
    const WC = 12, WR = 8, WW = 64, WH = 52, WG = 6;
    const wallCells = [];
    for (let r = 0; r < WR; r++) for (let c = 0; c < WC; c++) {
      const x = 120 + c * (WW + WG), y = 170 + r * (WH + WG);
      wallCells.push(E("rect", { x, y, width: WW, height: WH, rx: 5,
        fill: CELLF, stroke: GRID, "stroke-width": 1.5 }, wallG));
      const v = ((r * WC + c) * 7 + 3) % 10;
      const t = NUM(wallG, x + WW / 2, y + WH / 2 + 1, String(v), 18);
      wallCells.push(t);
    }

    // ---- Bölüm 3: bölen çizgiler, kadran rozeti, pencere, uçuş kopyaları, çözüm tablosu ----
    const quadX = GX + 2 * STP - GAP / 2, quadY = GY + 2 * STP - GAP / 2;
    const divG = E("g", {}, svg);
    const divV = E("line", { x1: quadX, y1: GY, x2: quadX, y2: GY + 564,
      stroke: TEAL, "stroke-width": 4 }, divG);
    const divH = E("line", { x1: GX, y1: quadY, x2: GX + 564, y2: quadY,
      stroke: TEAL, "stroke-width": 4 }, divG);
    [divV, divH].forEach(l => { l.style.strokeDasharray = "564"; l.style.strokeDashoffset = "564"; });
    const kadrTag = E("g", {}, svg);
    E("rect", { x: GX, y: 76, width: 120, height: 32, rx: 8, fill: TEAL }, kadrTag);
    const kadrTx = TX(kadrTag, GX + 60, 99, "kadran", 22, "#0F1714", "middle");
    kadrTx.setAttribute("font-weight", "bold");
    const pencere = E("g", {}, svg);
    E("rect", { x: 0, y: 0, width: 2 * CELL + GAP, height: 2 * CELL + GAP, rx: 10,
      fill: TEAL, "fill-opacity": 0.12, stroke: TEAL, "stroke-width": 5 }, pencere);
    const quadAd = ["sol üst", "sağ üst", "sol alt", "sağ alt"];
    const quads = [];
    for (let qr = 0; qr < OUT; qr++) for (let qc = 0; qc < OUT; qc++) {
      const cells = [];
      for (let r = 0; r < F; r++) for (let c = 0; c < F; c++)
        cells.push({ r: qr * F + r, c: qc * F + c, v: T[qr * F + r][qc * F + c] });
      let mx = cells[0];
      cells.forEach(o => { if (o.v > mx.v) mx = o; });
      quads.push({ qr, qc, cells, max: mx, los: cells.filter(o => o !== mx), ad: quadAd[qr * OUT + qc] });
    }
    const dugum = o => cellNum[o.r][o.c];
    const liste = a => a.slice(0, -1).join(", ") + " ve " + a[a.length - 1];
    const flyG = E("g", {}, svg);
    const flies = quads.map(q => NUM(flyG, cellCX(q.max.c), cellCY(q.max.r) + 2, String(q.max.v), 40));
    const cozumG = E("g", {}, svg);
    const CZX = 850, CZY = 300, CZC = 90, CZS = 98;
    const cozLabel = TX(cozumG, CZX + 94, 262, "ders notu çözümü", 22, INK, "middle");
    const cozRect = [], cozNum = [];
    quads.forEach((q, i) => {
      const x0 = CZX + (i % OUT) * CZS, y0 = CZY + Math.floor(i / OUT) * CZS;
      cozRect.push(E("rect", { x: x0, y: y0, width: CZC, height: CZC, rx: 8,
        fill: CELLF, stroke: AMBER, "stroke-width": 2.5 }, cozumG));
      cozNum.push(NUM(cozumG, x0 + CZC / 2, y0 + CZC / 2 + 1, String(q.max.v), 34));
    });
    // ---- Bölüm 4: tarif paneli (bitmiş tablolar solar, panel üstte açılır) ----
    const tarifG = E("g", {}, svg);
    E("rect", { x: 340, y: 90, width: 920, height: 720, rx: 16,
      fill: PANEL, stroke: TEAL, "stroke-width": 3 }, tarifG);
    const tarifBas = TX(tarifG, 800, 170, "max pooling tarifi", 34, INK, "middle");
    tarifBas.setAttribute("font-weight", "bold");
    const satir = [];
    function tarifSatiri(ny, no, ana, form) {
      const g = E("g", {}, tarifG);
      E("circle", { cx: 430, cy: ny, r: 26, fill: form ? AMBER : TEAL }, g);
      const n = TX(g, 430, ny + 1, String(no), 26, "#0F1714", "middle");
      n.setAttribute("font-weight", "bold");
      TX(g, 476, ny + 10, ana, 27, INK, "start");
      if (form) {
        const f = NUM(g, 476, ny + 50, form, 27);
        f.setAttribute("text-anchor", "start");
        f.setAttribute("fill", AMBER);
      }
      satir.push(g);
    }
    tarifSatiri(280, 1, "çıktı boyutunu formülle hesapla", "(girdi − pencere) ÷ stride + 1");
    tarifSatiri(430, 2, "o boyutta boş tablo hazırla");
    tarifSatiri(550, 3, "çerçeveyi kaydırarak gezdir");
    tarifSatiri(670, 4, "her durakta en büyüğü yerine yaz");
    const tumSayi = [];
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (cellNum[r][c]) tumSayi.push(cellNum[r][c]);

    // ---- Başlangıç gizlilikleri ----
    gsap.set(photoArt, { autoAlpha: 0, scale: 0.92, transformOrigin: "50% 50%" });
    gsap.set(gridG, { autoAlpha: 0 });
    gsap.set(zoomG, { autoAlpha: 0 });
    gsap.set(zoomRect, { scale: 0.6, transformOrigin: "50% 50%" });
    gsap.set(zoomNum, { scale: 0, transformOrigin: "50% 50%" });
    gsap.set(mainG, { autoAlpha: 0 });
    const allCellRects = [];
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) allCellRects.push(cellRect[r][c]);
    gsap.set(allCellRects, { scale: 0, transformOrigin: "50% 50%" });
    const allCellNums = [];
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++)
      if (cellNum[r][c]) allCellNums.push(cellNum[r][c]);
    gsap.set(allCellNums, { autoAlpha: 0 });
    gsap.set([rowG, colG, hcrG], { autoAlpha: 0 });
    gsap.set([bar8, bar0, ring], { autoAlpha: 0 });
    gsap.set(bar8, { scaleY: 0, transformOrigin: "50% 100%" });
    gsap.set(bar0, { scaleY: 0, transformOrigin: "50% 100%" });
    gsap.set(outG, { autoAlpha: 0 });
    gsap.set(outSlot, { scale: 0.6, transformOrigin: "50% 50%" });
    gsap.set(wallG, { autoAlpha: 0 });
    gsap.set(wallCells, { autoAlpha: 0, scale: 0.5, transformOrigin: "50% 50%" });
    gsap.set(divG, { autoAlpha: 0 });
    gsap.set(kadrTag, { autoAlpha: 0, scale: 0.8, transformOrigin: "50% 50%" });
    gsap.set(pencere, { autoAlpha: 0, scale: 0.85, transformOrigin: "50% 50%" });
    gsap.set(flies, { autoAlpha: 0, scale: 0.4, transformOrigin: "50% 50%" });
    gsap.set(outNum, { autoAlpha: 0, scale: 0.4, transformOrigin: "50% 50%" });
    gsap.set(cozumG, { autoAlpha: 0 });
    gsap.set(cozRect, { scale: 0, transformOrigin: "50% 50%" });
    gsap.set(cozNum, { autoAlpha: 0 });
    gsap.set(tarifG, { autoAlpha: 0, x: -40 });
    gsap.set(satir, { autoAlpha: 0, x: -24 });

    /* ============ ZAMAN — Bölüm 1 ============ */
    bolum("Bölüm 1: Büyük resim — fotoğraftan sayı tablosuna");

    adim("Telefonun bir fotoğraftaki kediyi tanıması gibi işler, aslında sayılarla yapılan bir hesaptır. Bu derste o hesabın küçültme adımını göreceksin.");
    tl.to(phLabel, { autoAlpha: 0, duration: 0.3, ease: "power2.in" });
    tl.to(photoArt, { autoAlpha: 1, scale: 1, duration: 0.8, ease: "back.out(1.3)" }, "-=0.1");
    tl.to({}, { duration: 0.4 });

    adim("Bilgisayar fotoğrafı renkli bir resim gibi değil, küçük karelerden oluşmuş bir tablo gibi görür.");
    tl.to(gridG, { autoAlpha: 1, duration: 0.25, ease: "power2.out" });
    tl.to(gridLines, { strokeDashoffset: 0, duration: 0.6, stagger: 0.06, ease: "power2.inOut" }, "<");
    tl.to({}, { duration: 0.35 });

    adim("Sayıların böyle düzgün bir tablo gibi dizilmiş hâline matris denir.");
    tl.to(zoomG, { autoAlpha: 1, duration: 0.2, ease: "power2.out" });
    tl.to(zoomRect, { scale: 1.65, duration: 0.7, ease: "power3.out" }, "<");
    tl.to({}, { duration: 0.3 });

    adim("Her karenin bir sayısı vardır.");
    tl.to(zoomNum, { scale: 1, duration: 0.55, ease: "back.out(1.6)" });
    tl.to({}, { duration: 0.35 });

    adim("Bizim çalışacağımız matris, on altı sayıdan oluşan şu tablodur.");
    tl.to([photoArt, gridG, frame, phLabel], { autoAlpha: 0, scale: 0.96,
      transformOrigin: "50% 50%", duration: 0.5, ease: "power2.in" });
    tl.to(mainG, { autoAlpha: 1, duration: 0.2, ease: "power2.out" });
    tl.to(allCellRects, { scale: 1, duration: 0.5, stagger: 0.022, ease: "power2.out" }, "<");
    tl.to(allCellNums, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.022,
      ease: "power2.out", startAt: { y: 14 } }, "<+=0.1");
    tl.to(zoomRect, { scale: 1, duration: 0.6, ease: "power2.inOut" }, "<");
    tl.to(zoomNum, { attr: { x: cellCX(1), y: cellCY(1) + 2 }, fontSize: 40,
      scale: 1, duration: 0.7, ease: "power2.inOut" }, "<");
    tl.to(zoomRect, { autoAlpha: 0, duration: 0.3, ease: "power2.in" }, "-=0.25");
    tl.to({}, { duration: 0.4 });
    // zoomNum artık tablonun 8 hücresinin sayısıdır (aynı düğüm, tablonun üstünde yaşar)
    cellNum[1][1] = zoomNum;
    // matris etiketi için zoomG gizlendi; etiket ana tabloda zaten duruyor

    adim("Tablonun soldan sağa uzanan yatay dizilerinden her birine satır denir. Bu tabloda dört satır vardır.");
    tl.fromTo(rowG, { autoAlpha: 0, x: -30 }, { autoAlpha: 1, x: 0,
      duration: 0.55, ease: "power2.out" });
    tl.to({}, { duration: 0.35 });

    adim("Tablonun yukarıdan aşağı uzanan dikey dizilerinden her birine sütun denir. Bu tabloda dört sütun vardır.");
    tl.fromTo(colG, { autoAlpha: 0, y: -30 }, { autoAlpha: 1, y: 0,
      duration: 0.55, ease: "power2.out" });
    tl.to({}, { duration: 0.35 });

    adim("Bir satırla bir sütunun kesiştiği tek kutuya hücre denir. Her hücrenin içinde bir tane sayı durur.");
    tl.fromTo(hcrG, { autoAlpha: 0, scale: 0.85, transformOrigin: "50% 50%" },
      { autoAlpha: 1, scale: 1, duration: 0.55, ease: "back.out(1.5)" });
    tl.to({}, { duration: 0.35 });

    adim("Bu tablo, fotoğrafın taranıp aranan şekillerin gücünün sayılara çevrilmesiyle oluşmuştur. Böyle bir tabloya konvolüsyon çıktısı denir.");
    tl.fromTo(convLabel, { autoAlpha: 0, y: -16 }, { autoAlpha: 1, y: 0,
      duration: 0.5, ease: "power2.out" });
    tl.to([rowG, colG, hcrG], { autoAlpha: 0, duration: 0.35,
      stagger: 0.06, ease: "power2.in" }, "-=0.1");
    tl.to({}, { duration: 0.3 });

    adim("Bu tabloda büyük sayı, aranan şeklin o bölgede güçlü olduğu anlamına gelir.");
    tl.to(cellNum[0][1], { autoAlpha: 0.25, duration: 0.3, ease: "power2.out" });
    tl.to(bar8, { autoAlpha: 1, scaleY: 1, duration: 0.7, ease: "power2.out" }, "<");
    tl.set(ring, { autoAlpha: 0.8, scale: 0.6, transformOrigin: "50% 50%" });
    tl.to(ring, { autoAlpha: 0, scale: 3.2, duration: 0.55, ease: "power2.out" }, "-=0.3");
    tl.to({}, { duration: 0.35 });

    adim("Küçük sayı ise şeklin zayıf olduğu anlamına gelir.");
    tl.to(cellNum[0][3], { autoAlpha: 0.25, duration: 0.3, ease: "power2.out" });
    tl.to(bar0, { autoAlpha: 0.85, scaleY: 1, duration: 0.6, ease: "power2.out" }, "<");
    tl.to({}, { duration: 0.35 });

    adim("Bu işte giren şeye girdi denir. Girdi, on altı sayılı büyük tablodur.");
    tl.fromTo(girdiTab, { autoAlpha: 0, y: -14 }, { autoAlpha: 1, y: 0,
      duration: 0.5, ease: "back.out(1.6)" });
    tl.to([bar8, bar0], { autoAlpha: 0, duration: 0.4, ease: "power2.in" }, "-=0.2");
    tl.to([cellNum[0][1], cellNum[0][3]], { autoAlpha: 1, duration: 0.3,
      ease: "power2.out" }, "<");
    tl.to({}, { duration: 0.3 });

    adim("İşin sonunda elde edilen küçük tabloya ise çıktı denir.");
    tl.to(outG, { autoAlpha: 1, duration: 0.25, ease: "power2.out" });
    tl.to(outSlot, { scale: 1, duration: 0.5, stagger: 0.07, ease: "back.out(1.5)" }, "<");
    tl.to({}, { duration: 0.35 });

    adim("Gerçek fotoğraflardan milyonlarca sayı çıkar ve hepsiyle çalışmak bilgisayarı yavaşlatır. Bu yüzden tablo, önemli bilgi kaybolmadan küçültülür.");
    tl.to([cellNum[0][0], cellNum[0][1], cellNum[0][2], cellNum[0][3],
           cellNum[1][0], cellNum[1][1], cellNum[1][2], cellNum[1][3],
           cellNum[2][0], cellNum[2][1], cellNum[2][2], cellNum[2][3],
           cellNum[3][0], cellNum[3][1], cellNum[3][2], cellNum[3][3]],
      { autoAlpha: 0, duration: 0.4, ease: "power2.in" });
    tl.to(allCellRects, { opacity: 0.25, duration: 0.5, ease: "power2.out" }, "<");
    tl.to([convLabel, matrisTag], { opacity: 0.25, duration: 0.5, ease: "power2.out" }, "<");
    tl.to(outG, { opacity: 0.25, duration: 0.5, ease: "power2.out" }, "<");
    tl.to(wallG, { autoAlpha: 1, duration: 0.3, ease: "power2.out" }, "-=0.3");
    tl.to(wallCells, { autoAlpha: 1, scale: 1, duration: 0.45,
      stagger: { each: 0.004, from: "center" }, ease: "power2.out" }, "<");
    tl.to({}, { duration: 0.4 });

    /* ============ ZAMAN — Bölüm 3 ============ */
    bolum("Bölüm 3: Uygulama — dört kadran, dört en büyük");

    const qx = i => cellX(quads[i].qc * F), qy = i => cellY(quads[i].qr * F);
    const oku = i => quads[i].cells.map(dugum);
    const elenen = i => quads[i].los.map(dugum);

    adim("Stride pencereye eşit olduğu için çerçeve hiç üst üste binmeden tabloyu dört bölgeye ayırır.");
    tl.to(wallG, { autoAlpha: 0, duration: 0.4, ease: "power2.in" });
    tl.to(tumSayi, { autoAlpha: 1, duration: 0.4, ease: "power2.out" }, "<");
    tl.to(allCellRects, { opacity: 1, duration: 0.5, ease: "power2.out" }, "<");
    tl.to([convLabel, matrisTag], { opacity: 1, duration: 0.5, ease: "power2.out" }, "<");
    tl.to(outG, { opacity: 1, duration: 0.5, ease: "power2.out" }, "<");
    tl.to(divG, { autoAlpha: 1, duration: 0.2, ease: "power2.out" }, "-=0.2");
    tl.to([divV, divH], { strokeDashoffset: 0, duration: 0.6, ease: "power2.inOut" }, "<");
    tl.to({}, { duration: 0.35 });

    adim("Bu dört bölgeden her birine kadran denir.");
    tl.to(kadrTag, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(1.6)" });
    tl.to({}, { duration: 0.35 });

    adim("Çerçeve ilk olarak sol üst kadrana konur.");
    tl.fromTo(pencere, { x: qx(0), y: qy(0), autoAlpha: 0, scale: 0.85, transformOrigin: "50% 50%" },
      { autoAlpha: 1, scale: 1, duration: 0.6, ease: "back.out(1.4)" });
    tl.to({}, { duration: 0.35 });

    adim(`Çerçevenin içindeki sayılar okunur: ${liste(quads[0].cells.map(o => o.v))}.`);
    tl.to(oku(0), { fill: AMBER, scale: 1.25, transformOrigin: "50% 50%",
      duration: 0.45, stagger: 0.16, ease: "power2.out" });
    tl.to({}, { duration: 0.3 });

    adim(`Bu dört sayı karşılaştırılır; ${liste(quads[0].los.map(o => o.v))} elenir.`);
    tl.to(elenen(0), { fill: INK, autoAlpha: 0.25, scale: 1,
      duration: 0.45, stagger: 0.08, ease: "power2.in" });
    tl.to({}, { duration: 0.3 });

    adim(`Elenenlerin arasından ${quads[0].max.v} tek başına kalır.`);
    tl.to(dugum(quads[0].max), { scale: 1.55, duration: 0.35, ease: "back.out(2)" });
    tl.to({}, { duration: 0.35 });

    adim(`Seçilen ${quads[0].max.v}, çıktı tablosunun ${quads[0].ad} hücresine yazılır.`);
    tl.to(flies[0], { autoAlpha: 1, scale: 1, duration: 0.2, ease: "power2.out" });
    tl.to(flies[0], { x: outCX(0) - cellCX(quads[0].max.c), y: outCY(0) - cellCY(quads[0].max.r),
      duration: 0.7, ease: "power2.inOut" });
    tl.to(outSlot[0], { stroke: TEAL, duration: 0.3, ease: "power2.out" }, "-=0.2");
    tl.to({}, { duration: 0.3 });

    adim("Çerçeve aynı kuralla sağ üst kadrana kayar.");
    tl.to(pencere, { x: qx(1), y: qy(1), duration: 0.7, ease: "power2.inOut" });
    tl.to(oku(0), { fill: INK, autoAlpha: 0.35, scale: 1,
      duration: 0.45, ease: "power2.in" }, "<+=0.1");
    tl.to({}, { duration: 0.3 });

    adim(`Bu kadranın sayıları okunur: ${liste(quads[1].cells.map(o => o.v))}.`);
    tl.to(oku(1), { fill: AMBER, scale: 1.25, transformOrigin: "50% 50%",
      duration: 0.45, stagger: 0.16, ease: "power2.out" });
    tl.to({}, { duration: 0.3 });

    adim(`Karşılaştırmada ${liste(quads[1].los.map(o => o.v))} elenir; bu kadranın en büyüğü ${quads[1].max.v}'tür.`);
    tl.to(elenen(1), { fill: INK, autoAlpha: 0.25, scale: 1,
      duration: 0.45, stagger: 0.08, ease: "power2.in" });
    tl.to(dugum(quads[1].max), { scale: 1.55, duration: 0.35, ease: "back.out(2)" }, "-=0.2");
    tl.to({}, { duration: 0.3 });

    adim(`Seçilen ${quads[1].max.v}, çıktı tablosunun ${quads[1].ad} hücresine yazılır.`);
    tl.to(flies[1], { autoAlpha: 1, scale: 1, duration: 0.2, ease: "power2.out" });
    tl.to(flies[1], { x: outCX(1) - cellCX(quads[1].max.c), y: outCY(0) - cellCY(quads[1].max.r),
      duration: 0.7, ease: "power2.inOut" });
    tl.to(outSlot[1], { stroke: TEAL, duration: 0.3, ease: "power2.out" }, "-=0.2");
    tl.to({}, { duration: 0.3 });

    adim("Çerçeve sol alt kadrana kayar.");
    tl.to(pencere, { x: qx(2), y: qy(2), duration: 0.7, ease: "power2.inOut" });
    tl.to(oku(1), { fill: INK, autoAlpha: 0.35, scale: 1,
      duration: 0.45, ease: "power2.in" }, "<+=0.1");
    tl.to({}, { duration: 0.3 });

    adim(`Bu kadranın sayıları okunur: ${liste(quads[2].cells.map(o => o.v))}.`);
    tl.to(oku(2), { fill: AMBER, scale: 1.25, transformOrigin: "50% 50%",
      duration: 0.45, stagger: 0.16, ease: "power2.out" });
    tl.to({}, { duration: 0.3 });

    adim(`Karşılaştırmada ${liste(quads[2].los.map(o => o.v))} elenir; bu kadranın en büyüğü ${quads[2].max.v}'tir.`);
    tl.to(elenen(2), { fill: INK, autoAlpha: 0.25, scale: 1,
      duration: 0.45, stagger: 0.08, ease: "power2.in" });
    tl.to(dugum(quads[2].max), { scale: 1.55, duration: 0.35, ease: "back.out(2)" }, "-=0.2");
    tl.to({}, { duration: 0.3 });

    adim(`Seçilen ${quads[2].max.v}, çıktı tablosunun ${quads[2].ad} hücresine yazılır.`);
    tl.to(flies[2], { autoAlpha: 1, scale: 1, duration: 0.2, ease: "power2.out" });
    tl.to(flies[2], { x: outCX(0) - cellCX(quads[2].max.c), y: outCY(1) - cellCY(quads[2].max.r),
      duration: 0.7, ease: "power2.inOut" });
    tl.to(outSlot[2], { stroke: TEAL, duration: 0.3, ease: "power2.out" }, "-=0.2");
    tl.to({}, { duration: 0.3 });

    adim("Çerçeve son olarak sağ alt kadrana kayar.");
    tl.to(pencere, { x: qx(3), y: qy(3), duration: 0.7, ease: "power2.inOut" });
    tl.to(oku(2), { fill: INK, autoAlpha: 0.35, scale: 1,
      duration: 0.45, ease: "power2.in" }, "<+=0.1");
    tl.to({}, { duration: 0.3 });

    adim(`Bu kadranın sayıları okunur: ${liste(quads[3].cells.map(o => o.v))}.`);
    tl.to(oku(3), { fill: AMBER, scale: 1.25, transformOrigin: "50% 50%",
      duration: 0.45, stagger: 0.16, ease: "power2.out" });
    tl.to({}, { duration: 0.3 });

    adim(`Karşılaştırmada ${liste(quads[3].los.map(o => o.v))} elenir; bu kadranın en büyüğü ${quads[3].max.v}'dur.`);
    tl.to(elenen(3), { fill: INK, autoAlpha: 0.25, scale: 1,
      duration: 0.45, stagger: 0.08, ease: "power2.in" });
    tl.to(dugum(quads[3].max), { scale: 1.55, duration: 0.35, ease: "back.out(2)" }, "-=0.2");
    tl.to({}, { duration: 0.3 });

    adim(`Seçilen ${quads[3].max.v}, çıktı tablosunun ${quads[3].ad} hücresine yazılır.`);
    tl.to(flies[3], { autoAlpha: 1, scale: 1, duration: 0.2, ease: "power2.out" });
    tl.to(flies[3], { x: outCX(1) - cellCX(quads[3].max.c), y: outCY(1) - cellCY(quads[3].max.r),
      duration: 0.7, ease: "power2.inOut" });
    tl.to(outSlot[3], { stroke: TEAL, duration: 0.3, ease: "power2.out" }, "-=0.2");
    tl.to({}, { duration: 0.3 });

    adim(`Çıktı tablosu tamamlanır: üstte ${quads[0].max.v} ve ${quads[1].max.v}, altta ${quads[2].max.v} ve ${quads[3].max.v}.`);
    tl.to([pencere, divG, kadrTag], { autoAlpha: 0, duration: 0.4, ease: "power2.in" });
    tl.to(flies, { fill: AMBER, scale: 1.12, transformOrigin: "50% 50%",
      duration: 0.5, ease: "power2.out" }, "-=0.1");
    tl.to(outSlot, { stroke: AMBER, duration: 0.4, ease: "power2.out" }, "<");
    tl.to(tumSayi, { fill: INK, autoAlpha: 1, scale: 1, duration: 0.4, ease: "power2.out" }, "<");
    tl.to({}, { duration: 0.4 });

    adim("Bu sonuç, kodla tek tek doğrulanmıştır ve ders notundaki çözümle birebir aynıdır.");
    tl.to(cozumG, { autoAlpha: 1, duration: 0.25, ease: "power2.out" });
    tl.to(cozRect, { scale: 1, duration: 0.45, stagger: 0.09, ease: "back.out(1.5)" }, "<");
    tl.to(cozNum, { autoAlpha: 1, duration: 0.35, stagger: 0.09, ease: "power2.out" }, "<+=0.15");
    tl.to({}, { duration: 0.4 });

    /* ============ ZAMAN — Bölüm 4 ============ */
    bolum("Bölüm 4: Tekrar kullanılacak tarif");

    adim("Bu işin her seferinde aynı tarifle yapıldığını unutma. Birinci adım: çıktı boyutunu formülle hesapla.");
    tl.to([cozumG, mainG, outG, flyG, zoomG], { autoAlpha: 0, duration: 0.4, ease: "power2.in" });
    tl.to(tarifG, { autoAlpha: 1, x: 0, duration: 0.55, ease: "back.out(1.3)" }, "-=0.15");
    tl.to(satir[0], { autoAlpha: 1, x: 0, duration: 0.5, ease: "power2.out" }, "-=0.2");
    tl.to({}, { duration: 0.35 });

    adim("İkinci adım: o boyutta boş bir tablo hazırla.");
    tl.to(satir[1], { autoAlpha: 1, x: 0, duration: 0.5, ease: "power2.out" });
    tl.to({}, { duration: 0.35 });

    adim("Üçüncü adım: çerçeveyi kaydırarak gezdir.");
    tl.to(satir[2], { autoAlpha: 1, x: 0, duration: 0.5, ease: "power2.out" });
    tl.to({}, { duration: 0.35 });

    adim("Dördüncü adım: her durakta en büyük sayıyı çıktıdaki yerine yaz.");
    tl.to(satir[3], { autoAlpha: 1, x: 0, duration: 0.5, ease: "power2.out" });
    tl.to({}, { duration: 0.5 });
  }
});
