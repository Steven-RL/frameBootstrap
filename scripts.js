// ============================================
// Script de Bootstrap - Funcionalidades Globales
// ============================================

// Inicializar tooltips en todas las páginas
document.addEventListener('DOMContentLoaded', function() {
    inicializarTooltips();
    
    // Validación del formulario de contacto (si existe)
    const form = document.getElementById('contactForm');
    if (form) {
        inicializarValidacionFormulario(form);
    }
});

/**
 * Inicializa los tooltips de Bootstrap
 */
function inicializarTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', function(event) {
            // Aplicar estilos de validación visual
            form.classList.add('was-validated');

            if (!form.checkValidity()) {
                // SI EL FORMULARIO ES INVÁLIDO:
                event.preventDefault();
                event.stopPropagation();
                
                // Llamamos a la nueva alerta de error
                mostrarAlertaError();
            } else {
                // SI EL FORMULARIO ES VÁLIDO:
                event.preventDefault();
                mostrarAlertaExito();
                
                // Limpiar después de enviar
                setTimeout(() => {
                    form.reset();
                    form.classList.remove('was-validated');
                }, 500);
            }
        }, false);
    }
});

// --- FUNCIÓN PARA ALERTA ROJA (ERROR) ---
function mostrarAlertaError() {
    // Eliminar alerta previa si existe para no acumularlas
    const alertaPrevia = document.querySelector('.alert-error-manual');
    if (alertaPrevia) alertaPrevia.remove();

    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-danger alert-dismissible fade show position-fixed alert-error-manual';
    alertDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px; box-shadow: 0 5px 15px rgba(0,0,0,0.2);';
    alertDiv.innerHTML = `
        <i class="fas fa-exclamation-triangle me-2"></i>
        <strong>¡Atención!</strong> Por favor, completa todos los campos obligatorios correctamente.
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.appendChild(alertDiv);

    // Se quita sola tras 4 segundos
    setTimeout(() => { if(alertDiv) alertDiv.remove(); }, 4000);
}

// --- FUNCIÓN PARA ALERTA VERDE (ÉXITO) ---
function mostrarAlertaExito() {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success alert-dismissible fade show position-fixed';
    alertDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px; box-shadow: 0 5px 15px rgba(0,0,0,0.2);';
    alertDiv.innerHTML = `
        <i class="fas fa-check-circle me-2"></i>
        <strong>¡Enviado!</strong> Tus datos se registraron correctamente.
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.appendChild(alertDiv);
    setTimeout(() => { if(alertDiv) alertDiv.remove(); }, 4000);
}