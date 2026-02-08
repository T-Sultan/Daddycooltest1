const header = document.querySelector(".header") as HTMLElement;

window.addEventListener("scroll", () => {
  header.style.boxShadow =
    window.scrollY > 50 ? "0 4px 10px rgba(0,0,0,.6)" : "none";
});


const filterButtons = document.querySelectorAll(
  ".project-filters button"
) as NodeListOf<HTMLButtonElement>;

const projectCards = document.querySelectorAll(
  ".project-card"
) as NodeListOf<HTMLDivElement>;

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      if (filter === "all" || card.classList.contains(filter!)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

const form = document.getElementById("contactForm") as HTMLFormElement;
const msg = document.getElementById("formMsg") as HTMLElement;

form?.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = (document.getElementById("name") as HTMLInputElement).value;
  const email = (document.getElementById("email") as HTMLInputElement).value;
  const phone = (document.getElementById("phone") as HTMLInputElement).value;
  const message = (document.getElementById("message") as HTMLTextAreaElement).value;

  if (!name || !email || !phone || !message) {
    msg.textContent = "Please fill in all fields.";
    return;
  }

  msg.textContent = "Message sent successfully. We’ll contact you shortly.";
  form.reset();
});

