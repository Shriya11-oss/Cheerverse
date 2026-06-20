const teddy =
document.querySelector(".teddy");

const message =
document.querySelector(".dialogue-box");

const portal =
document.getElementById("portal");

/* Package Opens */

setTimeout(() => {

    document.querySelector(
    ".delivery-box"
    ).style.display = "none";

    teddy.classList.add(
    "show-teddy"
    );

},3000);

/* Message Appears */

setTimeout(() => {

    message.classList.add(
    "show-message"
    );

},5000);

/* Floating Hearts */

setTimeout(() => {

    const container =
    document.querySelector(
    ".floating-hearts"
    );

    for(let i=0;i<20;i++){

        const heart =
        document.createElement("div");

        heart.className =
        "heart";

        heart.innerHTML =
        Math.random() > 0.5
        ? "❤️"
        : "✨";

        heart.style.left =
        Math.random()*100 + "%";

        heart.style.top =
        "80%";

        container.appendChild(
        heart
        );

        setTimeout(() => {

            heart.remove();

        },4000);
    }

},8000);

/* Show Enter Button */

setTimeout(() => {

    portal.style.display =
    "block";

},12000);