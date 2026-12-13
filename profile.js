/* ===== INTRO + HERO (name glitter, photo, smoke) ===== */
(function () {
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches,
    B = document.body;
  var PHOTO = "photo.webp";
  var cv = document.getElementById("pt"),
    cx = cv.getContext("2d"),
    face = document.getElementById("face"),
    bgl = document.getElementById("bg"),
    fog = document.getElementById("fog");
  var N = 28000,
    tu = new Float32Array(N),
    tv = new Float32Array(N),
    ix = new Float32Array(N),
    iy = new Float32Array(N),
    dxs = new Float32Array(N),
    dys = new Float32Array(N),
    dly = new Float32Array(N),
    ph = new Float32Array(N);
  for (var i = 0; i < N; i++) {
    ix[i] = 0.5 + (Math.random() - 0.5) * 0.5;
    iy[i] = 0.5 + (Math.random() - 0.5) * 0.35;
    dxs[i] = (Math.random() - 0.5) * 700;
    dys[i] = -Math.random() * 420;
    dly[i] = Math.random() * 0.4;
    ph[i] = Math.random() * 6.283;
  }
  var w,
    h,
    img,
    buf,
    R = { x: 0, y: 0, w: 1, h: 1 },
    cs = -1,
    faceK = 0,
    FS = 100,
    tok = 0;
  var HT = 0.0801,
    CHN = 0.3991,
    HX = 0.47;
  var meas = document.createElement("span");
  meas.style.cssText =
    "position:absolute;visibility:hidden;white-space:nowrap;font:700 100px Outfit,system-ui,sans-serif;letter-spacing:-.02em";
  meas.textContent = "PORTFOLIO";
  document.body.appendChild(meas);
  function fit() {
    var u = meas.getBoundingClientRect().width || 530;
    FS = (100 * innerWidth * 0.62) / u;
    var rw = document.querySelector(".row");
    if (rw) rw.style.fontSize = FS + "px";
  }
  function sampleText() {
    var c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    var x = c.getContext("2d");
    x.font = "800 100px Outfit,system-ui,sans-serif";
    var w100 = x.measureText("JAGAN").width || 330;
    var fs = Math.min((100 * 0.96 * w) / w100, (0.36 * h) / 0.72);
    x.font = "800 " + fs + "px Outfit,system-ui,sans-serif";
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillStyle = "#fff";
    x.fillText("JAGAN", w * 0.5, h * 0.29);
    var d = x.getImageData(0, 0, w, h).data,
      L = [];
    for (var q = 0; q < w * h; q += 2) {
      if (d[q * 4 + 3] > 128) L.push(q);
    }
    if (!L.length) return;
    for (var n = 0; n < N; n++) {
      var q2 = L[(Math.random() * L.length) | 0];
      tu[n] = (q2 % w) / w;
      tv[n] = ((q2 / w) | 0) / h;
    }
    tok = 1;
  }
  var W2,
    H2,
    fr = 0;
  function lay() {
    w = innerWidth;
    h = innerHeight;
    W2 = cv.width = Math.round(w * 0.5);
    H2 = cv.height = Math.round(h * 0.5);
    img = cx.createImageData(W2, H2);
    buf = new Uint32Array(img.data.buffer);
    var rh = Math.min((0.3 * h) / (CHN - HT), (w / 0.786) * 1.7);
    R.h = rh;
    R.w = rh * 0.786;
    R.y = 0.12 * h - HT * rh;
    R.x = 0.5 * w - HX * R.w;
    face.style.left = R.x + "px";
    face.style.top = R.y + "px";
    face.style.width = R.w + "px";
    face.style.height = R.h + "px";
    fit();
    sampleText();
  }
  addEventListener("resize", lay);
  lay();
  document.fonts.ready.then(function () {
    fit();
    sampleText();
  });
  face.src = PHOTO;
  function so(e, v) {
    v = Math.round(v * 500) / 500;
    if (e._o !== v) {
      e._o = v;
      e.style.opacity = v;
    }
  }
  function loop(now) {
    requestAnimationFrame(loop);
    var s = Math.min(1, scrollY / (h * 0.7)),
      k = cs < 0 ? 0 : Math.max(0, Math.min(1, (now - cs) / 3800));
    faceK += ((k >= 0.5 ? 1 : 0) - faceK) * 0.03;
    var o = Math.max(0, 1 - s * 1.4);
    so(face, faceK * o);
    so(bgl, Math.min(1, faceK * 1.6 + k * 0.5) * o);
    so(fog, (1 - faceK * 0.78) * Math.min(1, k * 3) * o);
    if (cs < 0 || !tok) return;
    if (k >= 1 && s < 0.01 && fr++ & 1) return;
    buf.fill(0);
    for (var i = 0; i < N; i++) {
      var q = Math.max(0, Math.min(1, (k - dly[i]) / 0.6));
      q = q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2;
      var px =
          (ix[i] * W2 + (tu[i] * W2 - ix[i] * W2) * q + dxs[i] * s * 0.5) | 0,
        py =
          (iy[i] * H2 + (tv[i] * H2 - iy[i] * H2) * q + dys[i] * s * 0.5) | 0;
      if (px > 0 && px < W2 - 1 && py > 0 && py < H2 - 1) {
        var b = 170 + 85 * Math.sin(now * 0.004 + ph[i]),
          r = b | 0,
          g = (b * 0.96) | 0,
          bl = (b * 0.86) | 0,
          c = 0xff000000 | (bl << 16) | (g << 8) | r,
          j = py * W2 + px;
        buf[j] = c;
        buf[j + 1] = c;
      }
    }
    cx.putImageData(img, 0, 0);
    so(cv, Math.min(1, k * 5) * o);
  }
  requestAnimationFrame(loop);
  var io = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  document.querySelectorAll(".r").forEach(function (el) {
    io.observe(el);
  });
  document.getElementById("copy").addEventListener("click", function () {
    var b = this;
    try {
      navigator.clipboard.writeText("jagantechx@gmail.com").then(
        function () {
          b.textContent = "Copied";
          setTimeout(function () {
            b.textContent = "Copy email";
          }, 1800);
        },
        function () {
          b.textContent = "Copy failed";
        },
      );
    } catch (e) {
      b.textContent = "Copy failed";
    }
  });
  var it = document.getElementById("intro"),
    st = document.getElementById("stage"),
    gl = it.querySelector(".glow"),
    ended = false;
  function sleep(ms) {
    return new Promise(function (r) {
      setTimeout(r, ended ? 0 : ms);
    });
  }
  function fin() {
    if (ended) return;
    ended = true;
    it.remove();
    B.style.overflow = "";
    B.classList.add("go", "sub", "nav");
    if (cs < 0) cs = performance.now() - 4000;
  }
  it.addEventListener("click", fin);
  function mk(c) {
    var e = document.createElement("div");
    e.className = c;
    st.appendChild(e);
    return e;
  }
  function rr(e) {
    var r = e.getBoundingClientRect();
    return {
      x: r.left + r.width / 2,
      y: r.top + r.height / 2,
      w: r.width,
      h: r.height,
    };
  }
  function fx(x, y, s, p) {
    var e = document.createElement("div");
    e.className = "fl";
    e.style.cssText =
      "left:" +
      (x - s / 2) +
      "px;top:" +
      (y - s / 2) +
      "px;width:" +
      s +
      "px;height:" +
      s +
      "px";
    it.appendChild(e);
    e.animate(
      [
        { opacity: 0, transform: "scale(.6)" },
        { opacity: p, transform: "scale(1)", offset: 0.15 },
        { opacity: 0, transform: "scale(1.15)" },
      ],
      { duration: 750, easing: "ease-out" },
    ).finished.then(
      function () {
        e.remove();
      },
      function () {},
    );
  }
  async function run() {
    if (reduce) {
      fin();
      return;
    }
    B.style.overflow = "hidden";
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise(function (r) {
          setTimeout(r, 1500);
        }),
      ]);
    } catch (e) {}
    var ball = mk("ball"),
      bar = mk("bar"),
      row = mk("row");
    "JAGAN".split("").forEach(function (c) {
      var s = document.createElement("span");
      s.textContent = c;
      s.style.opacity = 0;
      row.appendChild(s);
    });
    fit();
    var sp = [].slice.call(row.children),
      FR = sp.map(rr),
      V = Math.min(innerWidth, innerHeight),
      BR = rr(ball),
      BAR = rr(bar);
    await sleep(500);
    ball.animate(
      [
        {
          opacity: 1,
          transform: "translateY(-56vh) scale(.7,1.3)",
          easing: "cubic-bezier(.5,0,1,.7)",
        },
        {
          opacity: 1,
          transform: "translateY(0) scale(1.45,.62)",
          offset: 0.6,
          easing: "cubic-bezier(0,.5,.5,1)",
        },
        {
          opacity: 1,
          transform: "translateY(-7vh) scale(.9,1.12)",
          offset: 0.78,
          easing: "cubic-bezier(.5,0,1,.6)",
        },
        { opacity: 1, transform: "translateY(0) scale(1.25,.78)", offset: 0.9 },
        { opacity: 1, transform: "none" },
      ],
      { duration: 1300, fill: "forwards" },
    );
    setTimeout(function () {
      fx(BR.x, BR.y, V * 0.7, 1);
    }, 780);
    setTimeout(function () {
      fx(BR.x, BR.y, V * 0.5, 0.8);
    }, 1170);
    await sleep(1700);
    bar.animate(
      [
        { opacity: 1, transform: "translateY(-60vh) scaleY(1.3)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 420, easing: "cubic-bezier(.5,0,1,.6)", fill: "forwards" },
    );
    await sleep(420);
    fx(BAR.x, BAR.y, V * 0.8, 1);
    await sleep(1100);
    var B0 = rr(bar),
      cur = "none";
    function mv(x, y, rot, sc, ms) {
      var t =
        "translate(" +
        (x - B0.x) +
        "px," +
        (y - B0.y) +
        "px) rotate(" +
        rot +
        "deg) scaleY(" +
        sc +
        ")";
      bar.animate([{ transform: cur }, { transform: t }], {
        duration: ms,
        easing: "ease-in-out",
        fill: "forwards",
      });
      cur = t;
    }
    function spawn(i, tx, ty, dl) {
      var s = sp[i],
        f = FR[i];
      s.animate(
        [
          {
            opacity: 0,
            transform:
              "translate(" +
              (tx - f.x) +
              "px," +
              (ty - f.y) +
              "px) rotate(" +
              (-200 + Math.random() * 80) +
              "deg) scale(1.6)",
          },
          { opacity: 1, transform: "none" },
        ],
        {
          duration: 800,
          delay: dl,
          easing: "cubic-bezier(.2,.8,.25,1)",
          fill: "forwards",
        },
      );
      setTimeout(function () {
        fx(tx, ty, V * 0.4, 0.9);
      }, dl + 80);
    }
    var T1 = { x: FR[1].x - FR[1].w * 0.9, y: FR[1].y - FR[1].h * 0.2 };
    mv(T1.x, T1.y, -65, 1, 650);
    await sleep(560);
    spawn(1, T1.x, T1.y, 0);
    spawn(2, T1.x, T1.y, 140);
    await sleep(800);
    var T2 = { x: FR[3].x + FR[3].w * 0.1, y: FR[3].y - FR[3].h * 0.15 };
    mv(T2.x, T2.y, 55, 1, 650);
    await sleep(560);
    spawn(3, T2.x, T2.y, 0);
    spawn(4, T2.x, T2.y, 140);
    await sleep(1000);
    mv(FR[0].x, FR[0].y, 0, (FR[0].h * 0.62) / 84, 600);
    ball.animate(
      [
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "translate(-4vw,2vh)" },
      ],
      { duration: 600, fill: "forwards" },
    );
    await sleep(580);
    sp[0].animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 350,
      fill: "forwards",
    });
    bar.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 300,
      delay: 120,
      fill: "forwards",
    });
    await sleep(1900);
    var T = "PORTFOLIO",
      ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    sp = [].slice.call(row.children);
    for (var i = 0; i < T.length; i++) {
      (function (i) {
        var s = sp[i];
        if (!s) {
          s = document.createElement("span");
          s.style.opacity = 0;
          row.appendChild(s);
          sp[i] = s;
        }
        setTimeout(function () {
          var n = 0,
            iv = setInterval(function () {
              s.getAnimations().forEach(function (a) {
                a.cancel();
              });
              s.style.opacity = 1;
              s.textContent = ABC[(Math.random() * 26) | 0];
              if (++n > 5) {
                clearInterval(iv);
                s.textContent = T[i];
              }
            }, 45);
        }, i * 75);
      })(i);
    }
    await sleep(2400);
    it.style.transition = "background 1.4s";
    it.style.background = "transparent";
    if (!ended && cs < 0) cs = performance.now();
    row.animate(
      [
        { opacity: 1, transform: "translate(-50%,-50%) scale(1)" },
        { opacity: 0, transform: "translate(-50%,-50%) scale(1.08)" },
      ],
      { duration: 1100, easing: "ease-in", fill: "forwards" },
    );
    setTimeout(function () {
      B.classList.add("sub");
    }, 1800);
    setTimeout(function () {
      B.classList.add("nav");
    }, 2200);
    await sleep(2700);
    fin();
  }
  run().catch(function () {
    fin();
  });
})();

/* ===== NAV, SCROLL TILT AND MINI GAME ===== */
(function () {
  var links = [].slice.call(document.querySelectorAll("nav a")),
    secs = links.map(function (a) {
      return document.querySelector(a.getAttribute("href"));
    }),
    pr = document.getElementById("prog"),
    mn = document.querySelector("main"),
    last = scrollY,
    tilt = 0,
    rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var init = true;
  function f() {
    requestAnimationFrame(f);
    var y = scrollY,
      v = y - last;
    if (!v && !init && Math.abs(tilt) < 0.02) return;
    init = false;
    last = y;
    var m = document.documentElement.scrollHeight - innerHeight;
    pr.style.width = (m > 0 ? (y / m) * 100 : 0) + "%";
    var cur = 0;
    secs.forEach(function (s, i) {
      if (s.getBoundingClientRect().top < innerHeight * 0.45) cur = i;
    });
    links.forEach(function (a, i) {
      a.classList.toggle("act", i === cur);
    });
    if (!rm) {
      tilt += (Math.max(-6, Math.min(6, v * 0.18)) - tilt) * 0.1;
      mn.style.transform =
        Math.abs(tilt) < 0.02
          ? "none"
          : "perspective(1400px) rotateX(" + tilt + "deg)";
    }
  }
  f();
})();
(function () {
  var cv = document.getElementById("game"),
    x = cv.getContext("2d"),
    lv = document.getElementById("lives");
  var F = {
    T: [31, 4, 4, 4, 4, 4, 4],
    O: [14, 17, 17, 17, 17, 17, 14],
    W: [17, 17, 17, 17, 21, 27, 17],
    A: [14, 17, 17, 31, 17, 17, 17],
    R: [30, 17, 17, 30, 20, 18, 17],
    D: [30, 17, 17, 17, 17, 17, 30],
    S: [15, 16, 16, 14, 1, 1, 30],
    I: [14, 4, 4, 4, 4, 4, 14],
  };
  var W,
    H,
    c,
    bk,
    bl,
    pad,
    lives,
    auto = true,
    vis = false,
    key = 0;
  function build() {
    bk = [];
    ["TOWARDS", "SI"].forEach(function (w, li) {
      var ox = (W - (w.length * 6 - 1) * c) / 2,
        oy = c * 3 + li * c * 9;
      w.split("").forEach(function (ch, ci) {
        F[ch].forEach(function (row, ry) {
          for (var b = 0; b < 5; b++)
            if ((row >> (4 - b)) & 1)
              bk.push({ x: ox + (ci * 6 + b) * c, y: oy + ry * c, a: 1 });
        });
      });
    });
  }
  function ball() {
    bl = {
      x: W / 2,
      y: H - c * 4,
      vx: c * 0.22 * (Math.random() < 0.5 ? -1 : 1),
      vy: -c * 0.34,
      r: c * 0.5,
    };
  }
  function lay() {
    W = cv.parentElement.clientWidth - 30;
    c = Math.max(4, Math.floor(W / 44));
    H = c * 30;
    var d = devicePixelRatio || 1;
    cv.style.width = W + "px";
    cv.style.height = H + "px";
    cv.width = W * d;
    cv.height = H * d;
    x.setTransform(d, 0, 0, d, 0, 0);
    pad = { w: c * 9, h: c * 1.1, x: W / 2 };
    build();
    lives = 3;
    ball();
  }
  function rr(a, b, w, h, r) {
    x.beginPath();
    if (x.roundRect) x.roundRect(a, b, w, h, r);
    else x.rect(a, b, w, h);
    x.fill();
  }
  function step() {
    if (auto) pad.x += (bl.x - pad.x) * 0.12;
    else pad.x += key * c * 0.7;
    pad.x = Math.max(pad.w / 2, Math.min(W - pad.w / 2, pad.x));
    bl.x += bl.vx;
    bl.y += bl.vy;
    if (bl.x < bl.r || bl.x > W - bl.r) bl.vx *= -1;
    if (bl.y < bl.r) bl.vy = Math.abs(bl.vy);
    var py = H - c * 2;
    if (
      bl.vy > 0 &&
      bl.y + bl.r > py &&
      bl.y < py + pad.h &&
      Math.abs(bl.x - pad.x) < pad.w / 2 + bl.r
    ) {
      bl.vy = -Math.abs(bl.vy);
      bl.vx = ((bl.x - pad.x) / pad.w) * c * 0.7;
    }
    for (var i = 0; i < bk.length; i++) {
      var b = bk[i];
      if (
        b.a &&
        bl.x > b.x - bl.r &&
        bl.x < b.x + c + bl.r &&
        bl.y > b.y - bl.r &&
        bl.y < b.y + c + bl.r
      ) {
        b.a = 0;
        bl.vy *= -1;
        break;
      }
    }
    if (bl.y > H) {
      lives--;
      if (lives < 1) {
        build();
        lives = 3;
      }
      ball();
    }
    if (
      !bk.some(function (b) {
        return b.a;
      })
    ) {
      build();
      ball();
    }
    lv.textContent = "●".repeat(Math.max(lives, 0));
  }
  function draw() {
    x.clearRect(0, 0, W, H);
    x.fillStyle = "#f2f3f7";
    bk.forEach(function (b) {
      if (b.a) rr(b.x + 0.7, b.y + 0.7, c - 1.4, c - 1.4, 2);
    });
    x.fillStyle = "#ff7a45";
    x.beginPath();
    x.arc(bl.x, bl.y, bl.r, 0, 6.283);
    x.fill();
    rr(pad.x - pad.w / 2, H - c * 2, pad.w, pad.h, c * 0.5);
  }
  function loop() {
    requestAnimationFrame(loop);
    if (!vis) return;
    step();
    draw();
  }
  lay();
  addEventListener("resize", lay);
  loop();
  new IntersectionObserver(function (e) {
    vis = e[0].isIntersecting;
  }).observe(cv);
  cv.addEventListener("pointermove", function (e) {
    auto = false;
    pad.x = e.clientX - cv.getBoundingClientRect().left;
  });
  addEventListener("keydown", function (e) {
    if (!vis) return;
    if (e.key === "ArrowLeft") {
      key = -1;
      auto = false;
      e.preventDefault();
    }
    if (e.key === "ArrowRight") {
      key = 1;
      auto = false;
      e.preventDefault();
    }
  });
  addEventListener("keyup", function () {
    key = 0;
  });
})();