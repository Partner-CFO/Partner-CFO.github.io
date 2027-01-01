/* 파트너CFO 공통 스크립트 v4 — 모바일 메뉴 토글 · 부드러운 이동 */
(function () {
  "use strict";

  var toggle = document.querySelector(".nav-toggle");
  var gnb = document.getElementById("gnb");

  function closeMenu() {
    if (!gnb || !toggle) return;
    gnb.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "메뉴 열기");
  }

  if (toggle && gnb) {
    toggle.addEventListener("click", function () {
      var open = gnb.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    });
    gnb.addEventListener("click", function (e) {
      if (e.target && e.target.tagName === "A") closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* 본문 앵커로 이동할 때 고정 헤더 높이만큼 여백 확보 */
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var id = a.getAttribute("href");
    if (!id || id === "#") return;
    var target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    var top = target.getBoundingClientRect().top + window.pageYOffset - 92;
    window.scrollTo({ top: top, behavior: "smooth" });
    if (history.replaceState) history.replaceState(null, "", id);
    closeMenu();
  });
})();
