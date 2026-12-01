// UI only: screen switching and the fake scanning animation. No data or API yet.
(() => {
  const screens = document.querySelectorAll("[data-screen]");
  const steps = document.querySelectorAll(".step");
  let timers = [];

  function later(ms, fn) {
    timers.push(setTimeout(fn, ms));
  }

  function show(name) {
    timers.forEach(clearTimeout);
    timers = [];
    screens.forEach((s) => { s.hidden = s.dataset.screen !== name; });
    window.scrollTo(0, 0);
    if (name === "scanning") playScan();
  }

  function setStep(index) {
    steps.forEach((el, i) => {
      el.classList.toggle("is-done", i < index);
      el.classList.toggle("is-active", i === index);
    });
  }

  function playScan() {
    setStep(0);
    later(600, () => setStep(1));
    later(1600, () => setStep(2));
    later(2200, () => setStep(steps.length));
    later(2550, () => show("results"));
  }

  document.addEventListener("click", (e) => {
    const target = e.target.closest("[data-go]");
    if (target) show(target.dataset.go);
  });
})();
