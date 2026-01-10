// Referencias a elementos del DOM
const imageUrlInput = document.getElementById('imageUrl');
const addImageBtn = document.getElementById('addImageBtn');
const deleteSelectedBtn = document.getElementById('deleteSelectedBtn');
const gallery = document.getElementById('gallery');
const status = document.getElementById('status');

// Variable para rastrear la imagen seleccionada
let selectedImage = null;

// Función para crear una nueva imagen en la galería
function createImageElement(imageUrl) {
    const galleryItem = document.createElement('div');
    galleryItem.className = 'gallery-item';
    
    const img = document.createElement('img');
    img.src = imageUrl;
    img.alt = 'Imagen de la galería';
    img.loading = 'lazy';
    
    galleryItem.appendChild(img);
    gallery.appendChild(galleryItem);
    
    // Event listener para seleccionar la imagen
    galleryItem.addEventListener('click', (e) => selectImage(galleryItem));
    
    return galleryItem;
}

// Función para seleccionar una imagen
function selectImage(galleryItem) {
    // Deseleccionar imagen anterior
    if (selectedImage) {
        selectedImage.classList.remove('selected');
    }
    
    // Seleccionar nueva imagen
    selectedImage = galleryItem;
    selectedImage.classList.add('selected');
    
    // Habilitar botón de eliminar
    deleteSelectedBtn.disabled = false;
    status.textContent = 'Imagen seleccionada. Puedes eliminarla ahora.';
}

// Función para agregar imagen
function addImage() {
    const url = imageUrlInput.value.trim();
    
    if (!url) {
        alert('Por favor, ingresa una URL válida de imagen.');
        imageUrlInput.focus();
        return;
    }
    
    // Validar que sea una URL
    try {
        new URL(url);
    } catch {
        alert('Por favor, ingresa una URL válida.');
        return;
    }
    
    // Crear y agregar la imagen
    createImageElement(url);
    
    // Limpiar input y enfocar
    imageUrlInput.value = '';
    imageUrlInput.focus();
    
    // Feedback visual
    status.textContent = 'Imagen agregada exitosamente.';
}

// Función para eliminar imagen seleccionada
function deleteSelectedImage() {
    if (!selectedImage) {
        alert('No hay ninguna imagen seleccionada.');
        return;
    }
    
    // Animación de eliminación
    selectedImage.style.animation = 'fadeOut 0.3s ease-out';
    
    setTimeout(() => {
        if (selectedImage) {
            gallery.removeChild(selectedImage);
            selectedImage = null;
            deleteSelectedBtn.disabled = true;
            status.textContent = 'Selecciona una imagen para eliminarla';
        }
    }, 300);
}

// Event listeners
addImageBtn.addEventListener('click', addImage);

// Enter en el input para agregar imagen
imageUrlInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        addImage();
    }
});

// Click en botón eliminar
deleteSelectedBtn.addEventListener('click', deleteSelectedImage);

// Imágenes de ejemplo al cargar
window.addEventListener('load', () => {
    const exampleImages = [
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1551632811-561732d1e306?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=400&h=300&fit=crop'
    ];
    
    exampleImages.forEach(url => createImageElement(url));
    status.textContent = 'Galería cargada con ejemplos.';
});

// Estilos CSS adicionales para animaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; transform: scale(1); }
        to { opacity: 0; transform: scale(0.8); }
    }
`;
document.head.appendChild(style);