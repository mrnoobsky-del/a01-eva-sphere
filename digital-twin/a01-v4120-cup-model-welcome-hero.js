/* A-01 v4.12.0 — replace the welcome eye with the existing cup preview only on the cup-offer step. */
(() => {
  const root = document.getElementById("evaWelcomeFlow");
  const eye = document.getElementById("a01WelcomeEye");
  const step = document.getElementById("evaWelcomeStep");
  if (!root || !eye || !step || root.dataset.cupHeroReady === "1") return;

  root.dataset.cupHeroReady = "1";

  const hero = document.createElement("div");
  hero.id = "a01WelcomeCupHero";
  hero.className = "a01-welcome-cup-hero";
  hero.hidden = true;
  hero.setAttribute("aria-label", "Трёхмерная модель питательного стаканчика EVA POTATO CREAM");
  eye.insertAdjacentElement("afterend", hero);

  const sync = () => {
    const cupStep = step.textContent.includes("МАЛЕНЬКИЙ ЗНАК ЗАБОТЫ");
    const preview = root.querySelector(".eva-welcome-cup-preview");

    if (cupStep) {
      if (preview && preview.parentElement !== hero) hero.append(preview);
      hero.hidden = !preview;
      eye.hidden = true;
    } else {
      hero.hidden = true;
      eye.hidden = false;
      if (preview && preview.parentElement === hero) preview.remove();
    }
  };

  const observer = new MutationObserver(sync);
  observer.observe(step, { childList: true, characterData: true, subtree: true });
  observer.observe(root, { childList: true, subtree: true });
  sync();
})();