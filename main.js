// Inicializar AOS
AOS.init({ duration: 1200, once: true });

// Partículas (Fondo)
particlesJS("particles-js", {
  "particles": {
    "number": { "value": 40 },
    "color": { "value": ["#e0aaff", "#ff0000"] }, 
    "shape": { "type": "circle" },
    "opacity": { "value": 0.5, "random": true },
    "size": { "value": 3, "random": true },
    "line_linked": { "enable": true, "distance": 150, "color": "#7b2cbf", "opacity": 0.1, "width": 1 },
    "move": { "enable": true, "speed": 1 }
  },
  "interactivity": { "detect_on": "canvas", "events": { "onclick": { "enable": false } } }
});

// Máquina de escribir (Solo en index.html)
if (document.getElementById('typewriter')) {
    const text = "Mi persona favorita en este mundo.";
    let i = 0;
    function typeWriter() {
        if (i < text.length) {
            document.getElementById('typewriter').innerHTML += text.charAt(i);
            i++;
            setTimeout(typeWriter, 150);
        }
    }
    window.onload = typeWriter;
}

// Lógica del botón "No" (Solo en letter.html)
if (document.getElementById('noBtn')) {
    const noBtn = document.getElementById('noBtn');
    
    noBtn.addEventListener('mouseover', () => {
        const maxX = window.innerWidth - noBtn.offsetWidth - 20;
        const maxY = window.innerHeight - noBtn.offsetHeight - 20;
        const x = Math.random() * maxX;
        const y = Math.random() * maxY;
        
        noBtn.style.position = 'fixed';
        noBtn.style.left = `${x}px`;
        noBtn.style.top = `${y}px`;
    });
}

// Función Aceptar (Solo en letter.html)
function acceptLove() {
    const yesBtn = document.getElementById('yesBtn');
    yesBtn.innerHTML = "¡Sabía que sí! ❤️";
    yesBtn.style.background = "#ff0000";
    yesBtn.style.borderColor = "#ff0000";
    yesBtn.style.color = "white";
    
    // Ocultar botón no
    document.getElementById('noBtn').style.display = 'none';
    
    // Lluvia de corazones
    createHeartConfetti();
}

function createHeartConfetti() {
    // Estilos dinámicos para la animación
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        @keyframes fall { to { transform: translateY(100vh) rotate(360deg); opacity: 0; } }
        .heart-confetti {
            position: fixed; top: -20px; color: #ff0000; font-size: 20px;
            animation: fall 4s linear forwards; z-index: 9999;
        }
    `;
    document.head.appendChild(styleSheet);

    let count = 0;
    const interval = setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart-confetti');
        heart.innerHTML = '❤';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = Math.random() * 20 + 15 + 'px';
        document.body.appendChild(heart);
        count++;
        if (count > 50) clearInterval(interval);
        setTimeout(() => heart.remove(), 4000);
    }, 100);
}