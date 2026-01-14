document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registroForm');
    const submitBtn = document.getElementById('submitBtn');
    const resetBtn = document.getElementById('resetBtn');

    const campos = {
        nombre: document.getElementById('nombre'),
        email: document.getElementById('email'),
        password: document.getElementById('password'),
        confirm: document.getElementById('confirm-password'),
        edad: document.getElementById('edad')
    };

    const errores = {
        nombre: document.getElementById('error-nombre'),
        email: document.getElementById('error-email'),
        password: document.getElementById('error-password'),
        confirm: document.getElementById('error-confirm'),
        edad: document.getElementById('error-edad')
    };

    // Regex para validaciones
    const regexEmail = /^[^s@]+@[^s@]+.[^s@]+$/;
    const regexPassword = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/;

    // Función para validar un campo individual
    function validarCampo(campo, tipo) {
        let valor = campo.value.trim();
        let error = '';

        switch(tipo) {
            case 'nombre':
                if (valor.length < 3) error = 'Mínimo 3 caracteres';
                break;
            case 'email':
                if (!regexEmail.test(valor)) error = 'Formato de email inválido';
                break;
            case 'password':
                if (!regexPassword.test(valor)) error = 'Mín. 8 chars, 1 número, 1 especial';
                break;
            case 'confirm':
                if (valor !== campos.password.value) error = 'Las contraseñas no coinciden';
                break;
            case 'edad':
                let edadNum = parseInt(valor);
                if (isNaN(edadNum) || edadNum < 18) error = 'Debe ser mayor o igual a 18';
                break;
        }

        // Mostrar/ocultar error y clases CSS
        errores[tipo].textContent = error;
        campo.classList.toggle('valid', !error);
        campo.classList.toggle('invalid', !!error);

        return !error;
    }

    // Validar todos los campos y habilitar/deshabilitar botón
    function validarFormulario() {
        let todosValidos = true;
        for (let tipo in campos) {
            if (!validarCampo(campos[tipo], tipo)) {
                todosValidos = false;
            }
        }
        submitBtn.disabled = !todosValidos;
    }

    // Event listeners para validación en tiempo real
    campos.nombre.addEventListener('input', () => validarFormulario());
    campos.email.addEventListener('input', () => validarFormulario());
    campos.password.addEventListener('input', () => validarFormulario());
    campos.confirm.addEventListener('input', () => validarFormulario());
    campos.edad.addEventListener('input', () => validarFormulario());

    // Submit
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('¡Formulario enviado exitosamente! ✅ Todos los campos son válidos.');
    });

    // Reset
    resetBtn.addEventListener('click', function() {
        form.reset();
        submitBtn.disabled = true;
        Object.values(campos).forEach(campo => {
            campo.classList.remove('valid', 'invalid');
        });
        Object.values(errores).forEach(error => {
            error.textContent = '';
        });
    });
});