function applyHoverEffect(card, event) {
  if (window.matchMedia("(max-width: 768px)").matches) {
    return;
  }

  const rect = card.getBoundingClientRect();
  const relativeX = (event.clientX - rect.left) / rect.width;
  const relativeY = (event.clientY - rect.top) / rect.height;

  const rotateY = (relativeX - 0.5) * 10;
  const rotateX = (0.5 - relativeY) * 10;

  card.style.transform = `scale(1.03) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
  card.style.boxShadow = "var(--shadow-hover)";
}

function initCardEffects() {
  const cards = Array.from(document.querySelectorAll(".pricing-card"));

  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add("is-visible");
    }, 140 * index + 120);

    card.addEventListener("mousemove", (event) => applyHoverEffect(card, event));

    card.addEventListener("mouseenter", () => {
      card.style.transition = "transform 0.35s cubic-bezier(0.22, 0.61, 0.36, 1), box-shadow 0.35s ease-out";
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
      card.style.boxShadow = "";
      card.style.transition = "transform 0.42s cubic-bezier(0.2, 0.7, 0.2, 1), box-shadow 0.35s ease-out";
    });
  });
}

function applyButtonAnimations() {
  const buttons = document.querySelectorAll(".pricing-card .btn");
  const darkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;

  buttons.forEach((button, index) => {
    const basePosition = index % 2 === 0 ? "0% 50%" : "100% 50%";
    button.style.backgroundPosition = basePosition;

    if (darkMode) {
      button.style.filter = "saturate(1.05)";
    }

    button.addEventListener("mouseenter", () => {
      button.animate(
        [
          { backgroundPosition: basePosition },
          { backgroundPosition: "100% 50%" },
        ],
        { duration: 450, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
      );
    });

    button.addEventListener("click", (event) => {
      button.animate(
        [{ transform: "scale(1)" }, { transform: "scale(0.96)" }, { transform: "scale(1)" }],
        { duration: 260, easing: "ease-out" }
      );

      const rect = button.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "btn__ripple";

      const size = Math.max(rect.width, rect.height);
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

      button.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initCardEffects();
  applyButtonAnimations();
});
