(() => {
  const prompts = Array.isArray(window.ALIDAN_PROMPTS) ? window.ALIDAN_PROMPTS : [];
  const categories = ["همه", ...new Set(prompts.map(p => p.category))];
  const grid = document.getElementById("promptGrid");
  const filters = document.getElementById("filters");
  const search = document.getElementById("searchInput");
  const count = document.getElementById("promptCount");
  const label = document.getElementById("resultsLabel");
  const empty = document.getElementById("emptyState");
  const modal = document.getElementById("promptModal");
  let activeCategory = "همه";
  let selected = null;

  const fa = n => new Intl.NumberFormat("fa-IR").format(n);
  count.textContent = fa(prompts.length);

  categories.forEach(category => {
    const button = document.createElement("button");
    button.className = "filter" + (category === "همه" ? " active" : "");
    button.type = "button";
    button.textContent = category;
    button.addEventListener("click", () => {
      activeCategory = category;
      filters.querySelectorAll("button").forEach(b => b.classList.toggle("active", b === button));
      render();
    });
    filters.appendChild(button);
  });

  function render() {
    const term = search.value.trim().toLocaleLowerCase("fa");
    const list = prompts.filter(p =>
      (activeCategory === "همه" || p.category === activeCategory) &&
      [p.title, p.description, p.category, p.prompt].join(" ").toLocaleLowerCase("fa").includes(term)
    );
    grid.innerHTML = "";
    list.forEach((p, index) => {
      const card = document.createElement("article");
      card.className = "prompt-card";
      card.tabIndex = 0;
      card.innerHTML = `<div class="card-art"><span class="art-index">ALIDAN / ${String(p.id).padStart(3,"0")}</span><span class="art-symbol">${escapeHTML(p.symbol || "✳")}</span></div><div class="card-body"><div class="card-category">${escapeHTML(p.category)}</div><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.description)}</p><div class="card-foot"><span>مشاهده پرامپت</span><b>↗</b></div></div>`;
      card.addEventListener("click", () => openPrompt(p));
      card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openPrompt(p); } });
      grid.appendChild(card);
    });
    empty.hidden = list.length !== 0;
    label.textContent = activeCategory === "همه" ? "همه پرامپت‌ها" : activeCategory;
  }
  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  }
  function openPrompt(p) {
    selected = p;
    document.getElementById("modalCategory").textContent = p.category;
    document.getElementById("modalTitle").textContent = p.title;
    document.getElementById("modalDescription").textContent = p.description;
    document.getElementById("modalPrompt").textContent = p.prompt;
    document.getElementById("copyStatus").textContent = "";
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  modal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeModal));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
  document.getElementById("copyButton").addEventListener("click", async () => {
    if (!selected) return;
    const status = document.getElementById("copyStatus");
    try {
      await navigator.clipboard.writeText(selected.prompt);
      status.textContent = "پرامپت کپی شد ✓";
    } catch {
      const area = document.createElement("textarea");
      area.value = selected.prompt;
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      status.textContent = ok ? "پرامپت کپی شد ✓" : "کپی خودکار ممکن نشد؛ متن را انتخاب کن.";
    }
  });
  search.addEventListener("input", render);
  render();
})();