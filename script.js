document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    const messageDiv = document.getElementById('message');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nama = document.getElementById('nama').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        
        if (nama === '') {
            showMessage('Nama tidak boleh kosong!', 'error');
            return;
        }
        
        if (email === '') {
            showMessage('Email tidak boleh kosong!', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showMessage('Format email tidak valid!', 'error');
            return;
        }
        
        if (password === '') {
            showMessage('Password tidak boleh kosong!', 'error');
            return;
        }
        
        if (password.length < 6) {
            showMessage('Password minimal 6 karakter!', 'error');
            return;
        }
        
        
        showMessage('Registrasi berhasil!', 'success');
        
        
        form.reset();
    });
    
    function showMessage(text, type) {
        messageDiv.textContent = text;
        messageDiv.className = type;
        messageDiv.style.display = 'block';
        
        
        setTimeout(function() {
            messageDiv.style.display = 'none';
        }, 3000);
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
});