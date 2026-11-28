// Filter job cards by text and minimum fit score.
(function () {
  var q = document.getElementById("q"), min = document.getElementById("minfit"), count = document.getElementById("count");
  if (!q) return;
  var cards = Array.prototype.slice.call(document.querySelectorAll(".job"));
  function apply() {
    var text = q.value.trim().toLowerCase(), m = min ? +min.value : 0, shown = 0;
    cards.forEach(function (c) {
      var ok = +c.dataset.fit >= m && (!text || c.dataset.search.indexOf(text) !== -1);
      c.style.display = ok ? "" : "none";
      if (ok) shown++;
    });
    count.textContent = shown + " of " + cards.length;
  }
  q.addEventListener("input", apply);
  if (min) min.addEventListener("change", apply);
  apply();
})();

// Recount "days left" in the browser so deadlines stay right between refreshes.
(function () {
  var now = new Date(), today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  Array.prototype.forEach.call(document.querySelectorAll("[data-due]"), function (c) {
    var p = c.dataset.due.split("-"), due = Date.UTC(+p[0], +p[1] - 1, +p[2]), days = Math.round((due - today) / 864e5);
    c.textContent = c.dataset.label + " · " + (days < 0 ? "passed" : days === 0 ? "today" : days + "d left");
    c.classList.remove("past", "due-now", "due-soon");
    var cls = days < 0 ? "past" : days <= 7 ? "due-now" : days <= 21 ? "due-soon" : "";
    if (cls) c.classList.add(cls);
  });
})();
