/* corazones flotantes */
const heartsContainer = document.getElementById("hearts");
function spawnHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    const left = Math.random() * 100;
    const size = 8 + Math.random() * 18;
    heart.style.left = `${left}vw`;
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;
    heart.style.animationDuration = `${5 + Math.random() * 6}s`;
    heart.style.opacity = 0.3 + Math.random() * 0.7;
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 11000);
}
const heartsInterval = setInterval(spawnHeart, 650);

/* música: intentar arrancar en primer click (si navegador lo permite) */
const iframe = document.getElementById("ytplayer");
const YT_ID = "MS4b11sLHwg";
let musicStarted = false;
function startMusic() {
    if (musicStarted) return;
    musicStarted = true;
    iframe.src = `https://www.youtube.com/embed/${YT_ID}?autoplay=1&mute=0&loop=1&playlist=${YT_ID}&rel=0`;
    const status = document.getElementById("musicStatus");
    if (status) status.textContent = "🎵 Está sonando nuestra canción 💜";
}
window.addEventListener("click", startMusic, { once: true });
window.addEventListener("touchstart", startMusic, { once: true });

/* efecto extra: si clican el corazon del sobre, lluvia rápida de corazones */
const envelopeHeart = document.querySelector(".corazon");
if (envelopeHeart) {
    envelopeHeart.addEventListener("click", () => {
        for (let i = 0; i < 14; i++) setTimeout(spawnHeart, i * 60);
    });
}
