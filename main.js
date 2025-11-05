document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
    modal.hide();
    
    Swal.fire({
        title: '¡Bienvenido! 👋',
        html: `Iniciando sesión con:<br><strong>${email}</strong><br><br>`,
        icon: 'success',
        confirmButtonText: 'Continuar',
        confirmButtonColor: '#ff7f50'
    });

    this.reset();
});

document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerPasswordConfirm').value;
    
    if(password !== confirmPassword) {
        Swal.fire({
            title: '¡Error!',
            text: 'Las contraseñas no coinciden. Por favor, inténtalo de nuevo.',
            icon: 'error',
            confirmButtonText: 'Intentar de nuevo',
            confirmButtonColor: '#ff5722'
        });
        return;
    }
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
    modal.hide();
    
    Swal.fire({
        title: '¡Cuenta creada exitosamente! 🎉',
        html: `Bienvenido, <strong>${name}</strong>!<br><br>Tu cuenta ha sido registrada con el email:<br><strong>${email}</strong><br><br>`,
        icon: 'success',
        confirmButtonText: '¡Genial!',
        confirmButtonColor: '#ff7f50'
    });
    
    this.reset();
});

function filterAnimals(type) {
    const items = document.querySelectorAll('.animal-item');
    const buttons = document.querySelectorAll('.filter-btn');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    items.forEach(item => {
        if(type === 'todos') {
            item.style.display = 'block';
        } else {
            if(item.dataset.type === type) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        }
    });
}

function adopt(name) {
    Swal.fire({
        title: `¡Gracias por tu interés en adoptar a ${name}! 🐾`,
        html: `Por favor, comunícate con nosotros a través de la página de <strong>Contacto</strong> para iniciar el proceso de adopción.<br><br>Te pediremos algunos datos y coordinaremos una visita para que conozcas a <strong>${name}</strong>.`,
        icon: 'info',
        confirmButtonText: 'Entendido',
        confirmButtonColor: '#ff7f50',
        showCancelButton: true,
        cancelButtonText: 'Ir a Contacto',
        cancelButtonColor: '#667eea'
    }).then((result) => {
        if (result.dismiss === Swal.DismissReason.cancel) {
            window.location.href = 'contacto.html';
        }
    });
}

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const nombre = document.getElementById('nombre').value;
        const asunto = document.getElementById('asunto').options[document.getElementById('asunto').selectedIndex].text;
        
        Swal.fire({
            title: `¡Gracias por contactarnos, ${nombre}! 📧`,
            html: `Tu mensaje sobre <strong>"${asunto}"</strong> ha sido enviado correctamente.<br><br>Nos pondremos en contacto contigo en las próximas <strong>24-48 horas</strong>.<br><br>¡Que tengas un excelente día!`,
            icon: 'success',
            confirmButtonText: 'Perfecto',
            confirmButtonColor: '#ff7f50'
        });
        
        contactForm.reset();
    });
}

const volunteerForm = document.getElementById('volunteerForm');
if (volunteerForm) {
    volunteerForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const nombre = document.getElementById('nombre').value;
        
        Swal.fire({
            title: `¡Gracias ${nombre}! 💚`,
            html: `Tu solicitud de voluntariado ha sido enviada correctamente.<br><br>Nos pondremos en contacto contigo en las próximas <strong>48 horas</strong> para coordinar tu incorporación al equipo.<br><br>¡Bienvenido a Patitas Felices!`,
            icon: 'success',
            confirmButtonText: '¡Estoy emocionado!',
            confirmButtonColor: '#ff7f50'
        });

        volunteerForm.reset();
    });
}