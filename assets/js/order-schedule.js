(() => {
  // Midnight in Ingolstadt (CET) at each end of the holiday closure.
  const start = Date.parse("2026-12-25T00:00:00+01:00");
  const end = Date.parse("2026-12-27T00:00:00+01:00");
  let timer;

  function updateOrderVisibility() {
    clearTimeout(timer);
    const now = Date.now();
    document.documentElement.classList.toggle("ordering-paused", now >= start && now < end);
    if (now < end) {
      const nextChange = now < start ? start : end;
      timer = setTimeout(updateOrderVisibility, Math.min(nextChange - now, 2147483647));
    }
  }

  updateOrderVisibility();
  window.addEventListener("pageshow", updateOrderVisibility);
  document.addEventListener("visibilitychange", updateOrderVisibility);
})();
