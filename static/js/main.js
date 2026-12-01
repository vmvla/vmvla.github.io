(function () {
  var instr = {
    tennis: "“Move tennis ball onto the red plate.”",
    cup: "“Pick up the handle of the yellow cup.”",
    cylinder: "“Push black cylinder into the red circle region.”"
  };
  var state = { task: "tennis", view: "original" };
  // views not shown for a given task
  var hidden = { cup: ["center"] };
  var base = document.getElementById("v-base");
  var ours = document.getElementById("v-ours");

  function syncViews() {
    var skip = hidden[state.task] || [];
    if (skip.indexOf(state.view) >= 0) state.view = "original";
    document.querySelectorAll("#view-sel button").forEach(function (b) {
      b.hidden = skip.indexOf(b.dataset.view) >= 0;
      b.classList.toggle("active", b.dataset.view === state.view);
    });
  }

  function load() {
    syncViews();
    var s = state.task + "_" + state.view + ".mp4";
    base.src = "static/videos/pi05_" + s;
    ours.src = "static/videos/ours_" + s;
    document.getElementById("instr").textContent = instr[state.task];
    [base, ours].forEach(function (v) {
      v.load();
      var p = v.play();
      if (p) p.catch(function () {});
    });
  }

  function bind(id, key) {
    var btns = document.querySelectorAll("#" + id + " button");
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        btns.forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        state[key] = b.dataset[key];
        load();
      });
    });
  }
  bind("task-sel", "task");
  bind("view-sel", "view");
  load();

  var copy = document.getElementById("copy-bib");
  copy.addEventListener("click", function () {
    var t = document.getElementById("bibtex").textContent;
    navigator.clipboard.writeText(t).then(function () {
      copy.innerHTML = '<i class="fa-solid fa-check"></i>';
      setTimeout(function () { copy.innerHTML = '<i class="fa-regular fa-copy"></i>'; }, 1500);
    });
  });
})();
