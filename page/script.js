let mode = "normal";

function setMode(newMode) {
  mode = newMode;
  applyMode();
}

function applyMode() {

  const items = document.querySelectorAll("[data-ai='true']");

  items.forEach(item => {

    const existingWarning = item.querySelector(".ai-warning");

    const content = Array.from(item.children).filter(
      el => !el.classList.contains("ai-warning")
    );

// RESET EVERYTHING
content.forEach(el => {
  el.classList.remove("ai-blur-content");
  el.classList.remove("ai-warning-border");

  const stamp = el.querySelector(".ai-stamp");
  if (stamp) stamp.remove();
});

item.style.display = "";
if (existingWarning) existingWarning.remove();

    // NORMAL
    if (mode === "normal") return;

    // WARN MODE
    // WARN MODE
if (mode === "warn") {

  content.forEach(el => {

    let target = el;

    // Images get wrapped
    if (el.tagName === "IMG") {

      if (!el.parentElement.classList.contains("ai-img-wrapper")) {
        const wrapper = document.createElement("div");
        wrapper.className = "ai-img-wrapper";
        el.parentNode.insertBefore(wrapper, el);
        wrapper.appendChild(el);
      }
      target = el.parentElement; // apply border to wrapper
    }else {
  // Text blocks: add a text wrapper class for consistent styling
  el.classList.add("ai-text-wrapper");
  target = el; // target is the text element itself
}

    // Add border
    target.classList.add("ai-warning-border");

    // Add stamp inside wrapper or element
    const stamp = document.createElement("div");
    stamp.className = "ai-stamp";
    stamp.textContent = "AI";

    target.appendChild(stamp);

  });

}
    // BLUR MODE
    if (mode === "blur") {

      content.forEach(el => el.classList.add("ai-blur-content"));

      const warning = document.createElement("div");

      warning.className = "ai-warning";
      warning.innerHTML = "⚠ AI content detected<br>Tap to reveal";

      warning.onclick = () => {
        content.forEach(el => el.classList.remove("ai-blur-content"));
        warning.remove();
      };

      item.appendChild(warning);
    }

    // REMOVE MODE
    if (mode === "remove") {
      item.style.display = "none";
    }

  });

}


function shuffleFeed(containerId) {
  const container = document.getElementById(containerId);
  const nodes = Array.from(container.children);

  for (let i = nodes.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    container.appendChild(nodes[j]);
    nodes.splice(j, 1);
  }
}

window.onload = () => {
  shuffleFeed("articles");
  applyMode(); // ensures AI mode applies after shuffling
};
