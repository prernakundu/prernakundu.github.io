// Abstract toggles. Without JS the abstracts simply stay visible.
document.querySelectorAll("[data-toggle]").forEach(function (btn) {
  var target = document.getElementById(btn.getAttribute("data-toggle"));
  if (!target) return;
  btn.addEventListener("click", function () {
    var open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!open));
    target.classList.toggle("is-open", !open);
  });
});
