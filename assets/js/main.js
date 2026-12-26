/* Aviator Light - site behaviour. Loaded in <head> without defer so .js is set before first paint. */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.remove("no-js");
  root.classList.add("js");

  function onReady(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  function initNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      nav.classList.toggle("is-open", open);
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  // Blackbody approximation, good enough for a 2700K-6500K preview.
  function kelvinToHex(k) {
    var t = k / 100, r, g, b;
    r = t <= 66 ? 255 : 329.698727446 * Math.pow(t - 60, -0.1332047592);
    g = t <= 66 ? 99.4708025861 * Math.log(t) - 161.1195681661 : 288.1221695283 * Math.pow(t - 60, -0.0755148492);
    b = t >= 66 ? 255 : (t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307);
    function c(v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? "0" : "") + v.toString(16); }
    return "#" + c(r) + c(g) + c(b);
  }

  function initDemo() {
    var stage = document.getElementById("demo-stage");
    if (!stage) return;
    var power = document.getElementById("demo-power");
    var level = document.getElementById("demo-level");
    var temp = document.getElementById("demo-temp");
    var levelOut = document.getElementById("demo-level-out");
    var tempOut = document.getElementById("demo-temp-out");
    var scenes = document.querySelectorAll("[data-scene]");

    function render() {
      var on = power.getAttribute("aria-checked") === "true";
      var pct = Number(level.value);
      var k = Number(temp.value);
      stage.classList.toggle("is-off", !on);
      stage.style.setProperty("--level", String(0.12 + (pct / 100) * 0.88));
      stage.style.setProperty("--lamp", kelvinToHex(k));
      levelOut.textContent = pct + "%";
      tempOut.textContent = k + "K";
    }

    function clearScene() {
      scenes.forEach(function (s) { s.setAttribute("aria-pressed", "false"); });
    }

    power.addEventListener("click", function () {
      power.setAttribute("aria-checked", String(power.getAttribute("aria-checked") !== "true"));
      render();
    });
    level.addEventListener("input", function () { clearScene(); render(); });
    temp.addEventListener("input", function () { clearScene(); render(); });
    scenes.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var parts = btn.getAttribute("data-scene").split(",");
        level.value = parts[0];
        temp.value = parts[1];
        power.setAttribute("aria-checked", "true");
        clearScene();
        btn.setAttribute("aria-pressed", "true");
        render();
      });
    });
    render();
  }

  function initFinishes() {
    var swatches = document.querySelectorAll("[data-finish]");
    if (!swatches.length) return;
    var nameOut = document.getElementById("finish-name");
    var formSelect = document.getElementById("f-finish");

    swatches.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var name = btn.getAttribute("data-finish");
        swatches.forEach(function (s) { s.setAttribute("aria-pressed", String(s === btn)); });
        root.style.setProperty("--base", btn.getAttribute("data-color"));
        if (nameOut) nameOut.textContent = name;
        if (formSelect) formSelect.value = name;
      });
    });
  }

  function initDemoForm() {
    var form = document.getElementById("demo-form");
    if (!form) return;
    var number = form.getAttribute("data-whatsapp");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;

      var d = new FormData(form);
      function v(name) { return String(d.get(name) || "").trim().slice(0, 500); }

      var lines = ["Hi, I'd like to book a demo of Aviator Light.", ""];
      [["Name", "name"], ["Company", "company"], ["Email", "email"], ["Phone", "phone"],
       ["City", "city"], ["Interested in", "interest"], ["Base colour", "finish"], ["Message", "message"]].forEach(function (f) {
        if (v(f[1])) lines.push(f[0] + ": " + v(f[1]));
      });

      var text = lines.join("\n");
      var url = "https://wa.me/" + encodeURIComponent(number) + "?text=" + encodeURIComponent(text);
      var win = window.open(url, "_blank", "noopener,noreferrer");
      if (!win) window.location.href = url;

      var status = document.getElementById("demo-form-status");
      if (status) status.textContent = "Opening WhatsApp with your request. Just press send.";
    });
  }

  onReady(function () {
    initNav();
    initReveal();
    initDemo();
    initFinishes();
    initDemoForm();
  });
})();
