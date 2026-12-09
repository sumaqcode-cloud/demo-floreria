/**
 * Contact JS - 18 Florería Template
 */
document.addEventListener('DOMContentLoaded', () => {
    initContactForm();
});

function initContactForm() {
    const form = document.getElementById('contact-form');
    const config = window.siteConfig;

    if (!form || !config) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const name = (formData.get('name') || '').toString().trim();
        const userMessage = (formData.get('message') || '').toString().trim();

        const intro = config.messages.order || 'Hola, deseo encargar un arreglo de flores.';
        const message = `${intro}\n\n*Solicitud de Pedido:*\n- Cliente: ${name}\n- Detalle: ${userMessage}`;
        const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;

        // Se abre de inmediato dentro del gesto del usuario para evitar el bloqueo de ventanas emergentes.
        window.open(url, '_blank', 'noopener');

        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) {
            const originalText = submitBtn.textContent;
            submitBtn.textContent = '¡Pedido enviado!';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2500);
        }

        form.reset();
    });
}
