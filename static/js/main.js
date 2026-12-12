(() => {
  const opening = document.getElementById("opening");
  const trigger = document.getElementById("openTrigger");
  const content = document.getElementById("invitationContent");
  let opened = false;

  function openInvitation() {
    if (opened) return;
    opened = true;
    opening.classList.add("is-opening");
    window.setTimeout(() => {
      opening.style.display = "none";
      content.classList.add("revealed");
      content.setAttribute("aria-hidden", "false");
      requestAnimationFrame(() => {
        content.classList.add("visible");
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    }, 1850);
  }

  trigger.addEventListener("click", openInvitation);
  trigger.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openInvitation();
    }
  });
})();
