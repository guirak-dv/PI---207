const heroi = document.querySelector(".heroi");
const luz = document.querySelector(".luz-farol");

if (heroi && luz) {
    heroi.addEventListener("mousemove", (evento) => {
        const limite = heroi.getBoundingClientRect();

        const x = evento.clientX - limite.left;
        const y = evento.clientY - limite.top;

        luz.style.left = `${x}px`;
        luz.style.top = `${y}px`;
    });

    heroi.addEventListener("mouseleave", () => {
        luz.style.left = "50%";
        luz.style.top = "42%";
    });
}

document.querySelectorAll(".carrosel").forEach((carrosel) => {
    const radios = Array.from(carrosel.querySelectorAll('input[type="radio"]'));

    carrosel.querySelectorAll(".seta").forEach((seta) => {
        seta.addEventListener("click", () => {
            const atual = radios.findIndex((radio) => radio.checked);
            const direcao = Number(seta.dataset.direcao);
            const proximo = (atual + direcao + radios.length) % radios.length;

            radios[proximo].checked = true;
        });
    });

    let inicioX = 0;
    let inicioY = 0;

    carrosel.addEventListener("touchstart", (evento) => {
        inicioX = evento.changedTouches[0].clientX;
        inicioY = evento.changedTouches[0].clientY;
    }, { passive: true });

    carrosel.addEventListener("touchend", (evento) => {
        const fimX = evento.changedTouches[0].clientX;
        const fimY = evento.changedTouches[0].clientY;
        const diferencaX = fimX - inicioX;
        const diferencaY = fimY - inicioY;

        if (Math.abs(diferencaX) < 45 || Math.abs(diferencaX) < Math.abs(diferencaY)) return;

        const atual = radios.findIndex((radio) => radio.checked);
        const direcao = diferencaX < 0 ? 1 : -1;
        const proximo = (atual + direcao + radios.length) % radios.length;
        radios[proximo].checked = true;
    }, { passive: true });
});

const botaoMenu = document.querySelector(".menu-hamburger");
const menuPrincipal = document.querySelector(".menu");

function fecharMenuMobile() {
    if (!botaoMenu || !menuPrincipal) return;

    botaoMenu.classList.remove("aberto");
    menuPrincipal.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", "false");
    botaoMenu.setAttribute("aria-label", "Abrir menu");
}

if (botaoMenu && menuPrincipal) {
    botaoMenu.addEventListener("click", () => {
        const aberto = menuPrincipal.classList.toggle("aberto");
        botaoMenu.classList.toggle("aberto", aberto);
        botaoMenu.setAttribute("aria-expanded", String(aberto));
        botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    });

    menuPrincipal.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", fecharMenuMobile);
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) fecharMenuMobile();
    });
}

const catarse = document.querySelector(".catarse");
const luzApoie = document.querySelector(".luz-apoie");

if (catarse && luzApoie) {
    catarse.addEventListener("mousemove", (evento) => {
        const limite = catarse.getBoundingClientRect();

        const x = evento.clientX - limite.left;
        const y = evento.clientY - limite.top;

        luzApoie.style.left = `${x}px`;
        luzApoie.style.top = `${y}px`;
    });

    catarse.addEventListener("mouseleave", () => {
        luzApoie.style.left = "50%";
        luzApoie.style.top = "50%";
    });
}


