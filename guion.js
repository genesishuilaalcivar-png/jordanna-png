/* PokerAPI */
document.addEventListener("DOMContentLoaded", () => {
    const pokeBtn = document.getElementById("POKEbtn");
    if (pokeBtn) {
        pokeBtn.onclick = async () => {
            const id = Math.floor(Math.random() * 151) + 1;
            const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
            const data = await res.json();
            document.getElementById("pokeImg").src = data.sprites.front_default;
            document.getElementById("pokeName").textContent = data.name.toUpperCase();
        };
    }
});

/* Animacion */

document.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById("nieveCanvas");
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    let nieveAlturas = [];

    function ajustarCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        nieveAlturas = new Array(canvas.width).fill(0);
    }

    ajustarCanvas();
    window.addEventListener("resize", ajustarCanvas);

    let copos = [];
    for (let i = 0; i < 150; i++) {
        copos.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 2 + 1,
            d: Math.random() * 0.5 + 0.5
        });
    }

    let angulo = 0;

    function dibujarNieve() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "white";
        
        for (let f of copos) {
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.beginPath();
        ctx.moveTo(0, canvas.height);
        for (let x = 0; x < canvas.width; x++) {
            ctx.lineTo(x, canvas.height - nieveAlturas[x]);
        }
        ctx.lineTo(canvas.width, canvas.height);
        ctx.fill();
        
        moverNieve();
    }

    function moverNieve() {
        angulo += 0.005;
        const maxAltura = canvas.height * 0.2;
        
        for (let f of copos) {
            f.y += f.d;
            f.x += Math.sin(angulo) * 0.3;

            if (f.y > canvas.height - nieveAlturas[Math.floor(f.x)]) {
                let x = Math.floor(f.x);
                if (x >= 0 && x < nieveAlturas.length && nieveAlturas[x] < maxAltura) {
                    nieveAlturas[x] += 0.5;
                    for (let i = Math.max(0, x-2); i <= Math.min(nieveAlturas.length-1, x+2); i++) {
                        if (nieveAlturas[i] < maxAltura) nieveAlturas[i] += 0.25;
                    }
                }
                f.y = -10;
                f.x = Math.random() * canvas.width;
            }
        }
    }

    function animar() {
        dibujarNieve();
        requestAnimationFrame(animar);
    }

    animar();
});

/* Fin Animacion */
