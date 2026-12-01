
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const success = document.getElementById("success");
const hearts = document.getElementById("hearts");

let clicks = 0;

// Mensajes del botón NO
const messages = [
    "¿Segura? 🥺",
    "¿De verdad? ❤️",
    "Anda... 🥹",
    "Porfi 💗",
    "¡Venga! 😭",
    "Piénsalo 💕",
    "Di que sí ❤️"
];

// Cuando pulsa NO
noBtn.addEventListener("click", () => {

    clicks++;

    // Aumentar tamaño progresivamente
    const scale = 1 + clicks * 0.18;

    // Obtener el espacio disponible
    const buttons = document.querySelector(".buttons");
    const availableWidth = buttons.clientWidth;

    // Calcular dimensiones del botón
    const width = Math.min(110 * scale, availableWidth * 0.85);
    const height = Math.min(55 * scale, 150);

    // Ajustar tamaño del botón
    yesBtn.style.width = width + "px";
    yesBtn.style.height = height + "px";

    // Ajustar la letra proporcionalmente
    const fontSize = Math.min(
        18 * scale,
        Math.min(width * 0.20, height * 0.55),
        32
    );

    yesBtn.style.fontSize = fontSize + "px";

    // Mantener el texto centrado
    yesBtn.style.display = "flex";
    yesBtn.style.justifyContent = "center";
    yesBtn.style.alignItems = "center";

    // Mantener la forma redondeada
    yesBtn.style.borderRadius = "50px";

    // Cambiar texto de NO
    noBtn.textContent =
        messages[(clicks - 1) % messages.length];

});

// Cuando pulsa SÍ
yesBtn.addEventListener("click", () => {

    success.style.display = "flex";

    for (let i = 0; i < 50; i++) {
        createHeart();
    }

});

// Crear corazones
function createHeart() {

    const heart = document.createElement("span");

    heart.classList.add("heart");

    const emojis = ["❤️", "💗", "💕", "💖", "💘"];

    heart.textContent =
        emojis[Math.floor(Math.random() * emojis.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        Math.random() * 25 + 15 + "px";

    heart.style.animationDuration =
        Math.random() * 4 + 4 + "s";

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

// Generar corazones continuamente
setInterval(createHeart, 400);
