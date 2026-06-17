const copyButton = document.querySelector("[data-copy]");
const cards = document.querySelectorAll(".work-card");

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    cards.forEach((item) => item.classList.remove("active"));
    card.classList.add("active");
  });
});

copyButton?.addEventListener("click", async () => {
  const value = copyButton.dataset.copy;

  try {
    await navigator.clipboard.writeText(value);
    copyButton.textContent = "已复制";
    window.setTimeout(() => {
      copyButton.textContent = "复制邮箱";
    }, 1600);
  } catch {
    window.location.href = `mailto:${value}`;
  }
});
