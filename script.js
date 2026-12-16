(() => {
  // 1. Scroll-aware Navbar (swaps logo.svg -> LogoWithText.svg like Gonceng) & Hero Parallax Blobs
  const nav = document.getElementById("site-nav");
  const navLogo = document.getElementById("nav-logo-img");
  const blob1 = document.querySelector(".hero-blob-1");
  const blob2 = document.querySelector(".hero-blob-2");
  const navAnchors = document.querySelectorAll(".nav-links a");
  const sections = Array.from(document.querySelectorAll("section[id]"));
  const progressBar = document.getElementById("scroll-progress");
  const backToTopBtn = document.getElementById("back-to-top");

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  let ticking = false;
  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    const isScrolled = y > 36;
    if (nav) {
      nav.classList.toggle("scrolled", isScrolled);
    }
    if (navLogo) {
      const wantSrc = isScrolled
        ? "assets/LogoWithText.svg"
        : "assets/logo.svg";
      if (navLogo.getAttribute("src") !== wantSrc) {
        navLogo.setAttribute("src", wantSrc);
        navLogo.style.height = isScrolled ? "40px" : "40px";
      }
    }
    if (blob1 && y < 1200) {
      blob1.style.transform = `translate3d(0, ${y * 0.22}px, 0)`;
    }
    if (blob2 && y < 1200) {
      blob2.style.transform = `translate3d(0, ${-y * 0.16}px, 0)`;
    }

    if (progressBar) {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
      progressBar.style.width = `${pct}%`;
    }

    if (backToTopBtn) {
      backToTopBtn.hidden = y < 480;
    }

    const probeY = y + 160;
    let activeId = "";
    for (const sec of sections) {
      if (sec.offsetTop <= probeY) activeId = sec.id;
    }
    navAnchors.forEach((a) => {
      const href = a.getAttribute("href") || "";
      a.classList.toggle("active", href === `#${activeId}`);
    });
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true },
  );
  onScroll();

  // 2. Mobile Menu Drawer
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.textContent = open ? "✕" : "☰";
    });
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰";
      });
    });
  }

  // 3. Scroll-Reveal Animations (Fallback if GSAP is unavailable)
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = Boolean(window.gsap && window.ScrollTrigger);

  if (!hasGsap || prefersReducedMotion) {
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -36px 0px" },
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("visible"));
    }
  }

  // 4. Live Figma Canvas Section Jump Switcher (Section 3.3 live Figma node focus)
  const canvasFrame = document.getElementById("live-canvas-embed");
  const nodeBtns = document.querySelectorAll("[data-figma-node]");
  nodeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nodeId = btn.getAttribute("data-figma-node");
      nodeBtns.forEach((b) => b.classList.toggle("active", b === btn));
      if (canvasFrame && nodeId) {
        canvasFrame.src = `https://embed.figma.com/design/UyNc5po3NsMeBML1Lm1Gzh/Project-UAS?node-id=${nodeId}&embed-host=share`;
      }
    });
  });

  // 5. Interactive Main Scenario Walkthrough (Panduan UAS B.5 — matching Galang's 13-module prototype)
  const scenarioSteps = [
    {
      code: "Tahap 1 · 04 Dasbor & Laporan Laba Otomatis",
      title: "Pantauan Omzet, Stok Kritis & Laba Otomatis (Jual − Modal)",
      img: "assets/hero-1-dasbor.svg",
      desc: "Pemilik Usaha (Pak Hendra) masuk menggunakan PIN 4 digit dan langsung memantau Omzet hari ini (Rp 3.730.000), Pengeluaran (Rp 520.000), 6 stok hampir habis, grafik 7 hari, serta Laporan Laba Otomatis yang menyajikan Laba Kotor (Rp 1.620.000) dan Laba Bersih (Rp 1.100.000).",
      rationale:
        "Alasan Keputusan Desain: Menjawab langsung sticky note ideasi HMW 10 — pelaku UMKM dapat melihat keuntungan riil dari selisih harga jual dan modal beli (HPP) tanpa menghitung rumus akuntansi manual.",
    },
    {
      code: "Tahap 2 · 05–06 Pemisahan Dana Toko vs Uang Pribadi",
      title: "Pencatatan Dana Operasional Terpisah dari Uang Pribadi",
      img: "assets/hero-3-dana.svg",
      desc: "Saldo Dana Operasional Toko (Rp 4.350.000) dicatat terpisah dari Uang Pribadi pemilik. Saat mencatat pengeluaran Listrik Rp 350.000 atau menambah modal laci, segmented control Dana Toko | Uang Pribadi menjaga arus kas tetap bersih.",
      rationale:
        "Alasan Keputusan Desain: Mencegah modal pribadi pemilik ikut terhitung sebagai pendapatan atau pengeluaran toko yang selama ini menyebabkan perhitungan laba rugi UMKM bias.",
    },
    {
      code: "Tahap 3 · 10 Transaksi Kasir 1 Layar & Potong Stok",
      title: "Kasir Cepat, Kalkulator Kembalian, & Konfirmasi Hapus",
      img: "assets/hero-2-kasir.svg",
      desc: 'Kasir melayani pembelian 3 barang (Rp 117.000) dengan stok terpotong otomatis ("Stok 24 jadi 23"), memilih metode Tunai/QRIS/Transfer dan chip nominal Rp 150.000 (Kembalian Rp 33.000), dilengkapi Scan Barang dan Overlay Konfirmasi Hapus.',
      rationale:
        "Alasan Keputusan Desain: Menyatukan seluruh aksi kasir dalam satu layar dengan target sentuh nyaman untuk memangkas waktu antrean sekaligus mencegah salah tekan dan salah kembalian.",
    },
    {
      code: "Tahap 4 · 12 Rekonsiliasi Selisih Tutup Kasir",
      title: "Pencocokan Uang Tunai Fisik di Laci vs Catatan Sistem",
      img: "assets/hero-4-tutup-kasir.svg",
      desc: "Saat tutup shift, kasir menginput hasil hitung fisik laci (Rp 1.230.000). Sistem otomatis mendeteksi selisih −Rp 20.000 terhadap tunai seharusnya (Rp 1.250.000), menyediakan tombol Hitung Ulang, mewajibkan alasan selisih, lalu menampilkan Konfirmasi Tutup Kasir.",
      rationale:
        "Alasan Keputusan Desain: Menghilangkan rasa saling curiga pemilik–kasir (HMW 9) karena uang non-tunai (QRIS/Transfer) dipisahkan dari laci fisik dan setiap selisih tercatat transparan.",
    },
    {
      code: "Tahap 5 · 13 Kelola Stok Barang Terpusat",
      title: "Pantau Filter Menipis/Habis, Tambah Stok & Validasi Barang",
      img: "assets/hero-5-stok.svg",
      desc: "Pemilik dapat memantau daftar barang beserta harga modal & jual, menyaring status Semua / Menipis / Habis (misal Telur 1 kg sisa 4, Kecap manis habis), menambah stok cepat (+ Stok), serta menambah atau mengedit barang dengan validasi form.",
      rationale:
        "Alasan Keputusan Desain: Melengkapi sinkronisasi kasir otomatis dengan manajemen inventaris yang ringkas agar pemilik segera tahu barang mana yang harus di-restock sebelum kehabisan.",
    },
  ];

  const stepBtnsWrap = document.getElementById("scenario-steps-nav");
  const scImg = document.getElementById("scenario-img");
  const scPhoneBtn = document.getElementById("scenario-phone-btn");
  const scCode = document.getElementById("scenario-code");
  const scTitle = document.getElementById("scenario-title");
  const scDesc = document.getElementById("scenario-desc");
  const scRat = document.getElementById("scenario-rationale");

  function renderScenario(idx) {
    const s = scenarioSteps[idx];
    if (!s || !scImg) return;
    scImg.src = s.img;
    scImg.alt = s.title;
    if (scPhoneBtn) {
      scPhoneBtn.setAttribute("data-lightbox", s.img);
      scPhoneBtn.setAttribute("data-caption", `${s.code} — ${s.title}`);
    }
    scCode.textContent = s.code;
    scTitle.textContent = s.title;
    scDesc.textContent = s.desc;
    scRat.textContent = s.rationale;
    if (stepBtnsWrap) {
      Array.from(stepBtnsWrap.children).forEach((b, i) =>
        b.classList.toggle("active", i === idx),
      );
    }
  }

  if (stepBtnsWrap) {
    scenarioSteps.forEach((st, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "step-btn" + (idx === 0 ? " active" : "");
      b.textContent = st.code.split("·")[1].trim();
      b.addEventListener("click", () => renderScenario(idx));
      stepBtnsWrap.appendChild(b);
    });
    renderScenario(0);
  }

  // 6. Lightbox Modal with Zoom
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCap = document.getElementById("lightbox-caption");
  const lbPct = document.getElementById("lb-zoom-pct");
  let zoom = 1;

  function applyZoom() {
    if (lbImg) lbImg.style.transform = `scale(${zoom})`;
    if (lbPct) lbPct.textContent = `${Math.round(zoom * 100)}%`;
  }

  function openLightbox(src, caption) {
    if (!lb || !lbImg) return;
    zoom = 1;
    applyZoom();
    lbImg.src = src;
    lbImg.alt = caption || "Pratinjau layar Cashieryn";
    if (lbCap) lbCap.textContent = caption || "";
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lb) return;
    lb.hidden = true;
    if (lbImg) lbImg.src = "";
    document.body.style.overflow = "";
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-lightbox]");
    if (trigger) {
      openLightbox(
        trigger.getAttribute("data-lightbox"),
        trigger.getAttribute("data-caption"),
      );
      return;
    }
    if (e.target === lb) closeLightbox();
  });

  const zIn = document.getElementById("lb-zoom-in");
  const zOut = document.getElementById("lb-zoom-out");
  const zReset = document.getElementById("lb-reset");
  const zClose = document.getElementById("lb-close");

  if (zIn)
    zIn.addEventListener("click", () => {
      zoom = Math.min(3, zoom + 0.25);
      applyZoom();
    });
  if (zOut)
    zOut.addEventListener("click", () => {
      zoom = Math.max(0.5, zoom - 0.25);
      applyZoom();
    });
  if (zReset)
    zReset.addEventListener("click", () => {
      zoom = 1;
      applyZoom();
    });
  if (zClose) zClose.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lb && !lb.hidden) closeLightbox();
  });

  // 7. GSAP + ScrollTrigger Motion (Word-by-Word Title Reveal, Card Entrance & Hover)
  function splitWordsIntoSpans(root) {
    const words = [];
    function walk(node) {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === 3) {
          const text = child.textContent;
          if (!text || !text.trim()) return;
          const frag = document.createDocumentFragment();
          const parts = text.split(/(\s+)/);
          parts.forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
            } else {
              const mask = document.createElement("span");
              mask.className = "gsap-word-mask";
              const inner = document.createElement("span");
              inner.className = "gsap-word";
              inner.textContent = part;
              mask.appendChild(inner);
              frag.appendChild(mask);
              words.push(inner);
            }
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) {
          walk(child);
        }
      });
    }
    walk(root);
    return words;
  }

  function initGsapMotion() {
    if (!hasGsap || prefersReducedMotion) return;
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add("gsap-ready");

    // Hero entrance
    const heroItems = document.querySelectorAll(
      ".hero-meta-pill, .hero-logo-wrap, .hero-text, .hero-metric-chip, .hero-ctas",
    );
    if (heroItems.length) {
      gsap.from(heroItems, {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }

    const heroPhones = document.querySelectorAll(
      ".hero-bento-phones .phone-frame",
    );
    if (heroPhones.length) {
      gsap.from(heroPhones, {
        y: 40,
        opacity: 0,
        scale: 0.94,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.18,
        ease: "power3.out",
        clearProps: "transform",
      });
    }

    // Word-by-word title reveal on scroll
    const titleTargets = document.querySelectorAll(
      ".section-title, .overview-headline, .why-title, .test-iterasi-title, #ideate h3, .scenario-box h3",
    );
    titleTargets.forEach((titleEl) => {
      const words = splitWordsIntoSpans(titleEl);
      if (!words.length) return;
      gsap.from(words, {
        yPercent: 115,
        opacity: 0,
        rotateX: -14,
        duration: 0.72,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: titleEl,
          start: "top 86%",
          once: true,
        },
      });
    });

    // Staggered card entrance on scroll
    const cardSelector =
      ".card, .test-stat-card, .test-table-card, .sketch-card, .ia-node, .team-member, .goal-item, .scenario-box";
    gsap.set(cardSelector, { opacity: 0, y: 34, scale: 0.97 });
    ScrollTrigger.batch(cardSelector, {
      start: "top 88%",
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform",
        });
      },
    });

    // Interactive card & phone hover motion (desktop fine pointer)
    const canHover =
      window.matchMedia &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (canHover) {
      const hoverCards = document.querySelectorAll(
        ".card:not(.no-pad), .test-stat-card, .sketch-card, .ia-node, .team-member",
      );
      hoverCards.forEach((card) => {
        card.addEventListener("pointerenter", () => {
          gsap.to(card, {
            y: -7,
            scale: 1.015,
            duration: 0.26,
            ease: "power2.out",
            overwrite: "auto",
          });
        });

        card.addEventListener("pointermove", (e) => {
          const rect = card.getBoundingClientRect();
          const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -4;
          const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 4;
          gsap.to(card, {
            rotateX: rx,
            rotateY: ry,
            transformPerspective: 900,
            duration: 0.22,
            ease: "power2.out",
            overwrite: "auto",
          });
        });

        card.addEventListener("pointerleave", () => {
          gsap.to(card, {
            y: 0,
            scale: 1,
            rotateX: 0,
            rotateY: 0,
            duration: 0.36,
            ease: "power3.out",
            clearProps: "transform",
            overwrite: "auto",
          });
        });
      });

      heroPhones.forEach((phone, idx) => {
        const tilt = idx % 2 === 0 ? -1.2 : 1.2;
        phone.addEventListener("pointerenter", () => {
          gsap.to(phone, {
            y: -10,
            scale: 1.035,
            rotateZ: tilt,
            duration: 0.3,
            ease: "power2.out",
            overwrite: "auto",
          });
        });
        phone.addEventListener("pointerleave", () => {
          gsap.to(phone, {
            scale: 1,
            rotateZ: 0,
            duration: 0.38,
            ease: "power3.out",
            clearProps: "transform",
            overwrite: "auto",
          });
        });
      });
    }
  }

  initGsapMotion();
})();
