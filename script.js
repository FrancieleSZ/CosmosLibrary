
const ranking = document.querySelector(".ranking");
const canvas = ranking?.querySelector("#universo");
const ctx = canvas?.getContext("2d");

let estrelas = [];

function ajustarCanvas() {
    if (!canvas || !ctx || !ranking) return;

    const largura = ranking.clientWidth;
    const altura = ranking.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(largura * dpr);
    canvas.height = Math.round(altura * dpr);
    canvas.style.width = `${largura}px`;
    canvas.style.height = `${altura}px`;

    // Mantém o desenho nítido em telas de alta densidade.
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    estrelas = [];

    // Reduz a quantidade de estrelas em telas menores.
    const quantidade = Math.min(
        100,
        Math.max(35, Math.floor((largura * altura) / 12000))
    );

    for (let i = 0; i < quantidade; i++) {
        estrelas.push({
            x: Math.random() * largura,
            y: Math.random() * altura,
            tamanho: Math.random() * 2 + 0.5,
            velocidade: Math.random() * 0.4 + 0.1,
            brilho: Math.random() * 0.7 + 0.3
        });
    }
}

function desenharEstrelas() {
    if (!canvas || !ctx || !ranking) return;

    const largura = ranking.clientWidth;
    const altura = ranking.clientHeight;

    ctx.clearRect(0, 0, largura, altura);

    estrelas.forEach(estrela => {
        ctx.beginPath();
        ctx.arc(
            estrela.x,
            estrela.y,
            estrela.tamanho,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(222, 175, 255, ${estrela.brilho})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#16CFFF";
        ctx.fill();

        estrela.y -= estrela.velocidade;

        if (estrela.y < 0) {
            estrela.y = altura;
            estrela.x = Math.random() * largura;
        }
    });

    ctx.shadowBlur = 0;
    requestAnimationFrame(desenharEstrelas);
}

if (canvas && ctx && ranking) {
    ajustarCanvas();
    desenharEstrelas();

    // ResizeObserver acompanha mudanças no tamanho da seção.
    if ("ResizeObserver" in window) {
        const observador = new ResizeObserver(ajustarCanvas);
        observador.observe(ranking);
    } else {
        window.addEventListener("resize", ajustarCanvas);
    }
}

// EFEITO 3D NAS CAPAS

const temMousePreciso = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

if (temMousePreciso) {
    const capas = document.querySelectorAll(".card-livro img, .livro img");

    capas.forEach(capa => {
        capa.addEventListener("mousemove", evento => {
            const retangulo = capa.getBoundingClientRect();

            const mouseX = evento.clientX - retangulo.left;
            const mouseY = evento.clientY - retangulo.top;

            const centroX = retangulo.width / 2;
            const centroY = retangulo.height / 2;

            const rotacaoY = ((mouseX - centroX) / centroX) * 10;
            const rotacaoX = ((centroY - mouseY) / centroY) * 10;

            capa.style.transform =
                `rotateX(${rotacaoX}deg) rotateY(${rotacaoY}deg) scale(1.04)`;
        });

        capa.addEventListener("mouseleave", () => {
            capa.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
        });
    });
}

// CARROSSEL DE LIVROS RECENTES

const lista = document.getElementById("lista-recentes");
const avancar = document.getElementById("avancar");
const voltar = document.getElementById("voltar");

if (lista && avancar && voltar) {
    avancar.addEventListener("click", () => {
        lista.scrollBy({ left: 230, behavior: "smooth" });
    });

    voltar.addEventListener("click", () => {
        lista.scrollBy({ left: -230, behavior: "smooth" });
    });
}
