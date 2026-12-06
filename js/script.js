document.addEventListener("DOMContentLoaded", () => {
  const navBtn = document.querySelector(".nav-btn");
  const nav = document.querySelector(".nav");

  if (navBtn && nav) {
    navBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      navBtn.setAttribute("aria-expanded", String(open));
    });
  }

  const filterBtns = document.querySelectorAll(".f-btn");
  const cards = document.querySelectorAll(".p-card");

  if (filterBtns.length && cards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const group = btn.dataset.group;
        filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
        cards.forEach((card) => {
          card.classList.toggle("hidden", group !== "all" && card.dataset.group !== group);
        });
      });
    });
  }

  const form = document.getElementById("inquiry-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("full-name").value.trim();
      const email = document.getElementById("email-addr").value.trim();
      const msg = document.getElementById("message-box").value.trim();
      const note = document.getElementById("form-note");

      if (!name || !email.includes("@") || msg.length < 6) {
        note.textContent = "Please complete your name, a valid email, and a message.";
        return;
      }

      note.textContent = `Inquiry recorded for ${name}.`;
      form.reset();
    });
  }
});