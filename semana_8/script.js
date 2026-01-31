// Esperar a que el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. BOTÓN DE ALERTA PERSONALIZADA
    const btnAlerta = document.getElementById('btnAlerta');
    btnAlerta.addEventListener('click', function() {
        // Alerta personalizada con colores y animación
        alert(`
🎉 ¡BOTÓN MÁGICO ACTIVADO! 🎉

✨ ¡Gracias por interactuar con mi página web!
✨ Hecho con Bootstrap 5 + JavaScript puro
✨ 100% Responsiva y profesional

¡Eres increíble! 🚀
        `);
    });

    // 2. VALIDACIÓN DINÁMICA DEL FORMULARIO
    const formContacto = document.getElementById('formContacto');
    
    formContacto.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevenir envío por defecto
        
        // Limpiar errores anteriores
        formContacto.querySelectorAll('.is-invalid').forEach(el => {
            el.classList.remove('is-invalid');
        });
        
        let esValido = true;
        let errores = [];
        
        // Validar nombre
        const nombre = document.getElementById('nombre').value.trim();
        if (nombre === '' || nombre.length < 2) {
            document.getElementById('nombre').classList.add('is-invalid');
            errores.push('Nombre muy corto');
            esValido = false;
        }
        
        // Validar email
        const email = document.getElementById('email').value.trim();
        const emailRegex = /^[^s@]+@[^s@]+.[^s@]+$/;
        if (!emailRegex.test(email)) {
            document.getElementById('email').classList.add('is-invalid');
            errores.push('Email inválido');
            esValido = false;
        }
        
        // Validar mensaje
        const mensaje = document.getElementById('mensaje').value.trim();
        if (mensaje === '' || mensaje.length < 10) {
            document.getElementById('mensaje').classList.add('is-invalid');
            errores.push('Mensaje muy corto');
            esValido = false;
        }
        
        // Si hay errores, mostrarlos
        if (!esValido) {
            alert('❌ Errores encontrados:
• ' + errores.join('
• '));
            return;
        }
        
        // Si todo está bien, mostrar éxito
        alert(`
✅ ¡MENSAJE ENVIADO EXITOSAMENTE!

👤 ${nombre}
📧 ${email}
💬 "${mensaje.substring(0, 50)}..."

¡Gracias por contactarnos! Te responderemos pronto. 🎉
        `);
        
        // Resetear formulario
        formContacto.reset();
    });
    
    // 3. VALIDACIÓN EN TIEMPO REAL (opcional - mejora UX)
    ['nombre', 'email', 'mensaje'].forEach(id => {
        document.getElementById(id).addEventListener('blur', function() {
            if (this.classList.contains('is-invalid')) {
                this.classList.remove('is-invalid');
            }
        });
    });
    
    console.log('🌟 ¡JavaScript cargado correctamente! Página 100% interactiva.');
});