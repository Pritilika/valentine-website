function yesClick() {
    // Page content change
    document.body.innerHTML = `
    <div class="thank-page">
        <div class="thank-card">
            <h1>Thank You! ❤️</h1>
            <p>
                Thank you for saying YES!  
                You just made my day more special and beautiful.  
                I feel really lucky to have you.  

                Happy Valentine’s Day! 💕  
            
            </p>
        </div>
    </div>
    `;

    // Page background color change
    document.body.style.background = "linear-gradient(to right, #ff758c, #ff7eb3)";

    // Start falling hearts
    setInterval(createHeart, 300);
}
function createHeart() {
    const heart = document.createElement("div");
    heart.innerHTML = "❤️";
    heart.style.position = "fixed";
    heart.style.top = "0px";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.fontSize = (Math.random() * 20 + 20) + "px";
    heart.style.animation = "fall 4s linear";
    heart.style.zIndex = "999";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 4000);
}
let messages = [
    "No option 😜",
    "Please say Yes 😢",
    "Don't click No 🙏",
    "Think again 😅",
    "No is not allowed 😏",
    "Try Yes instead ❤️",
    "Are you sure? 😭",
    "Please don't say No!"
];

let index = 0;

function moveButton() {
    let btn = document.getElementById("noBtn");

    // Random position
    let x = Math.random() * (window.innerWidth - 120);
    let y = Math.random() * (window.innerHeight - 50);

    btn.style.left = x + "px";
    btn.style.top = y + "px";

    // Change text every move
    btn.innerText = messages[index];

    index++;
    if (index >= messages.length) {
        index = 0;
    }
}


