document.addEventListener('DOMContentLoaded', () => {
    const gallery = document.getElementById('gallery');
    const imageUrlInput = document.getElementById('imageUrl');
    const addBtn = document.getElementById('addBtn');
    const deleteBtn = document.getElementById('deleteBtn');
    let selectedImage = null;

    // Agregar imagen
    addBtn.addEventListener('click', () => {
        const url = imageUrlInput.value.trim();
        if (url) {
            const img = document.createElement('img');
            img.src = url;
            img.alt = 'Imagen de la galería';
            img.onerror = () => { alert('URL inválida. Intenta otra.'); gallery.removeChild(img); };
            img.addEventListener('click', selectImage);
            gallery.appendChild(img);
            imageUrlInput.value = '';
            imageUrlInput.focus();
        }
    });

    // Enter en input para agregar
    imageUrlInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') addBtn.click();
    });

    // Eliminar seleccionada
    deleteBtn.addEventListener('click', () => {
        if (selectedImage) {
            gallery.removeChild(selectedImage);
            selectedImage = null;
            deleteBtn.disabled = true;
        }
    });

    // Seleccionar imagen (solo una)
    function selectImage(e) {
        // Deseleccionar anterior
        if (selectedImage) selectedImage.classList.remove('selected');
        // Seleccionar actual
        selectedImage = e.target;
        selectedImage.classList.add('selected');
        deleteBtn.disabled = false;
    }
});