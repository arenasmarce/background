const boton = document.getElementById("btnColor");
const textoColor = document.getElementById("codigoColor");

function generarColorAleatorio() {
    const caracteres = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
        let posicion = Math.floor(Math.random() * 16);
        color += caracteres[posicion];
    }

    return color;
}

boton.addEventListener("click", () => {
    const nuevoColor = generarColorAleatorio();

    document.body.style.backgroundColor = nuevoColor;
    textoColor.textContent = nuevoColor;
});