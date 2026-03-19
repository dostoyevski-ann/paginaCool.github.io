const btnNo = document.querySelector("#btn-random");

if (btnNo) {
    btnNo.addEventListener("mouseenter", function (e) {
        moverAleatoriamente(e.target);
    });
}

function moverAleatoriamente(btn) {
    btn.style.position = "absolute";
    btn.style.fontWeight = "bolder";
    btn.style.top = Math.floor(Math.random() * 90 + 5) + "%";
    btn.style.left = Math.floor(Math.random() * 90 + 5) + "%";
}

const configuracionesLluvia = [
    { id: 'lluviaCorazones', simbolo: '♥', clase: 'corazon' },
    { id: 'lluviaEmoji', simbolo: '😂', clase: 'emoji' },
    { id: 'lluviaEmoji2', simbolo: '😁', clase: 'emoji' },
    { id: 'lluviaEmoji3', simbolo: '😭', clase: 'emoji' },
];

configuracionesLluvia.forEach(config => {
    const contenedor = document.getElementById(config.id);
    if (contenedor) {
        setInterval(() => crearElemento(contenedor, config.simbolo, config.clase), 200);
    }
});

function crearElemento(contenedor, simbolo, claseCss) {
    const elemento = document.createElement('span');
    elemento.classList.add(claseCss);
    elemento.innerText = simbolo; 
    elemento.style.left = Math.random() * 100 + 'vw';

    const size = Math.random() * 1 + 2; 
    elemento.style.fontSize = size + 'rem';

    const duration = Math.random() * 3 + 2; 
    elemento.style.animationDuration = duration + 's';

    contenedor.appendChild(elemento);

    setTimeout(() => {
        elemento.remove();
    }, duration * 1000); 
};

