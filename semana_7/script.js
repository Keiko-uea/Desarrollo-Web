let gallinas = [
    { nombre: "pepa", edad: 6, huevos: 5 },
    { nombre: "panchita", edad: 8, huevos: 4 }
];

const lista = document.getElementById('lista-gallinas');

function renderizarGallinas() {
    lista.innerHTML = '';
    gallinas.forEach((g) => {
        lista.innerHTML += `
            <li>
                <h3>${g.nombre}</h3>
                <p>Edad: ${g.edad} meses</p>
                <p>Huevos por semana: ${g.huevos}</p>
            </li>
        `;
    });
}

document.getElementById('agregar').addEventListener('click', () => {
    const nombre = document.getElementById('nombre').value;
    const edad = document.getElementById('edad').value;
    const huevos = document.getElementById('huevos').value;
    gallinas.push({ nombre, edad, huevos });
    renderizarGallinas();
    // Limpiar inputs
    document.getElementById('nombre').value = '';
    document.getElementById('edad').value = '';
    document.getElementById('huevos').value = '';
});

// Inicializar
renderizarGallinas();