for (const box of document.querySelectorAll("[data-task]")) {
  const key = "press75:" + location.pathname + ":" + box.dataset.task;
  try {
    box.checked = localStorage.getItem(key) === "done";
    box.addEventListener("change", () => {
      try { localStorage.setItem(key, box.checked ? "done" : "open"); }
      catch { /* The checklist still works for this visit. */ }
    });
  } catch { /* Storage may be unavailable in private browsing. */ }
}
