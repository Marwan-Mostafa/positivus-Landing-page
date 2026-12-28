const $ = (selector) => document.querySelector(selector);

/* Phone menu */
const menu = $("#menu");
const menuToggle = $("#menu-toggle");

const setMenu = (open) => {
    menu.toggleAttribute("data-open", open);
    menuToggle.setAttribute("aria-expanded", open);
};

menuToggle.addEventListener("click", () => setMenu(!menu.hasAttribute("data-open")));
menu.addEventListener("click", (event) => event.target.closest("a") && setMenu(false));
document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !menu.hasAttribute("data-open")) return;
    setMenu(false);
    menuToggle.focus();
});

/* "See all team" on phones */
$("#team-toggle").addEventListener("click", ({ currentTarget }) => {
    $("#team-list").toggleAttribute("data-open", true);
    $(".member-extra a").focus();
    currentTarget.remove();
});

/* Quote buttons choose "Get a Quote" in the contact form */
document.querySelectorAll('[data-reason="quote"]').forEach((link) => {
    link.addEventListener("click", () => {
        $('#contact-form [value="quote"]').checked = true;
    });
});

/* Testimonials */
const track = $("#slides");
const slides = [...track.children];
const previous = $("#slide-prev");
const next = $("#slide-next");
let current = 0;

const slideWidth = () => slides[1].offsetLeft - slides[0].offsetLeft;

const goTo = (index) => {
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: index * slideWidth(), behavior: reduceMotion ? "auto" : "smooth" });
};

const dots = slides.map((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Review ${index + 1}`);
    dot.className = "flex size-7 items-center justify-center transition hover:text-lime motion-safe:hover:scale-125 aria-current:text-lime";
    dot.innerHTML = '<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d="M7 2 14 0l-2 7 2 7-7-2-7 2 2-7-2-7z"/></svg>';
    dot.addEventListener("click", () => goTo(index));
    return dot;
});
$("#slide-dots").append(...dots);

const showCurrent = () => {
    current = Math.round(track.scrollLeft / slideWidth());
    previous.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    dots.forEach((dot, index) => dot.setAttribute("aria-current", index === current));
};

previous.addEventListener("click", () => goTo(current - 1));
next.addEventListener("click", () => goTo(current + 1));
track.addEventListener("scroll", showCurrent, { passive: true });
showCurrent();

/* Forms: the browser checks the fields. There is no server, so say so. */
const handleForm = (form, message) => {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        form.reset();
        form.querySelector("[role=status]").textContent = message;
    });
};

handleForm($("#contact-form"), "Thank you! This is a demo site, so your message was not sent anywhere.");
handleForm($("#news-form"), "Thank you! This is a demo site, so no subscription was created.");
