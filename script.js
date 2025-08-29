document.addEventListener('DOMContentLoaded', () => {
    const loadingScreen = document.getElementById('loading-screen');

    function showLoadingScreen() {
        if (loadingScreen) {
            loadingScreen.classList.remove('hidden');
        }
    }

    function hideLoadingScreen() {
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
        }
    }

    window.addEventListener('load', hideLoadingScreen);

    document.querySelectorAll('a[href]').forEach(link => {
        const href = link.getAttribute('href');
        if (href && !href.startsWith('http') && !href.startsWith('#') && !href.startsWith('mailto:') && href !== '#') {
            link.addEventListener('click', (event) => {
                event.preventDefault();
                showLoadingScreen();
                setTimeout(() => {
                    window.location.href = href;
                }, 700); // Adjusted delay to match CSS transition (0.7s = 700ms)
            });
        }
    });

    // --- Login Form Logic ---
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        // ... (your existing login form validation code) ...

        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();
            let valid = true; // Assume validation result

            // ... (your existing validation logic that sets 'valid') ...

            if (valid) {
                const selectedRole = document.querySelector('input[name="role"]:checked');
                const role = selectedRole ? selectedRole.value : 'unknown';

                showLoadingScreen(); // Show loading screen before redirect
                setTimeout(() => {
                    alert(`Login attempted as ${role}! Redirecting to dashboard...`);
                    if (role === 'mentee') {
                        window.location.href = 'mentee-dashboard.html';
                    } else if (role === 'mentor') {
                        window.location.href = 'mentor-dashboard.html';
                    } else if (role === 'admin') {
                        window.location.href = 'admin-dashboard.html';
                    }
                }, 700); // Adjusted delay
            }
        });
        // ... (rest of login form event listeners) ...
    }

    // --- Registration Form Logic ---
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        // ... (your existing registration form validation code) ...

        registerForm.addEventListener('submit', (event) => {
            event.preventDefault();
            let valid = true; // Assume validation result

            // ... (your existing validation logic that sets 'valid') ...

            if (valid) {
                const selectedRegRole = document.querySelector('input[name="regRole"]:checked');
                const role = selectedRegRole ? selectedRegRole.value : 'unknown';

                showLoadingScreen(); // Show loading screen before redirect
                setTimeout(() => {
                    alert(`Registration attempted as ${role}! You can now log in.`);
                    window.location.href = 'login.html'; // Redirect to login page after registration
                }, 700); // Adjusted delay
            }
        });
        // ... (rest of registration form event listeners) ...
    }

    // --- Faculty Table Pagination and Search (from original AI&DS page) ---
    // ... (your existing faculty table JS code) ...

    // --- Welcome Slider ---
    // ... (your existing welcome slider JS code) ...

    // --- Notice Slider ---
    // ... (your existing notice slider JS code) ...

    // --- Chatbot functions ---
    // ... (your existing chatbot JS code) ...
});