document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".card");

    cards.forEach((card, index) => {

        card.classList.add("animate");


        setTimeout(() => {
            card.classList.remove("animate");
        }, 200 + index * 300);
    });
});