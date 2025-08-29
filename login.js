document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const roleError = document.getElementById('roleError');

    loginForm.addEventListener('submit', (event) => {
        event.preventDefault();

        let valid = true;

        emailError.textContent = '';
        passwordError.textContent = '';
        roleError.textContent = '';
        emailInput.classList.remove('invalid');
        passwordInput.classList.remove('invalid');

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailInput.value.trim()) {
            emailError.textContent = 'Email is required.';
            emailInput.classList.add('invalid');
            valid = false;
        } else if (!emailRegex.test(emailInput.value.trim())) {
            emailError.textContent = 'Please enter a valid email address.';
            emailInput.classList.add('invalid');
            valid = false;
        }

        if (!passwordInput.value.trim()) {
            passwordError.textContent = 'Password is required.';
            passwordInput.classList.add('invalid');
            valid = false;
        } else if (passwordInput.value.length < 6) {
            passwordError.textContent = 'Password must be at least 6 characters.';
            passwordInput.classList.add('invalid');
            valid = false;
        }

        const selectedRole = document.querySelector('input[name="role"]:checked');
        if (!selectedRole) {
            roleError.textContent = 'Please select your role.';
            valid = false;
        }

        if (valid) {
            const role = selectedRole.value;
            console.log('Login successful!');
            console.log('Email:', emailInput.value);
            console.log('Password:', passwordInput.value);
            console.log('Role:', role);

            alert(`Login attempted as ${role}! (Check console for data)`);
            // In a real application, you would send this data to your backend for authentication:
            // fetch('/api/login', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify({ email: emailInput.value, password: passwordInput.value, role: role })
            // })
            // .then(response => response.json())
            // .then(data => {
            //     if (data.success) {
            //         window.location.href = `/${role}-dashboard.html`; // Redirect to role-specific dashboard
            //     } else {
            //         alert(data.message); // Show error from server
            //     }
            // })
            // .catch(error => console.error('Login error:', error));
        }
    });

    emailInput.addEventListener('input', () => {
        if (emailInput.value.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
            emailInput.classList.remove('invalid');
            emailError.textContent = '';
        }
    });

    passwordInput.addEventListener('input', () => {
        if (passwordInput.value.trim() && passwordInput.value.length >= 6) {
            passwordInput.classList.remove('invalid');
            passwordError.textContent = '';
        }
    });
});