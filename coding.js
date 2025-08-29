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
                }, 1500); // Adjusted delay to match CSS transition (1.5s = 1500ms)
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
                }, 1500); // Adjusted delay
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
                }, 1500); // Adjusted delay
            }
        });
        // ... (rest of registration form event listeners) ...
    }

    // --- Faculty Table Pagination and Search (from original AI&DS page) ---
    const rowsPerPage = 12;
    let currentPage = 1;

    const facultyTable = document.getElementById("facultyTable");
    const tbody = facultyTable ? facultyTable.querySelector("tbody") : null;
    const searchInput = document.getElementById("searchInput");
    const paginationDiv = document.getElementById("pagination");

    let originalRows = [];
    if (tbody) {
        originalRows = Array.from(tbody.querySelectorAll("tr"));
    }

    function renderTable(page, data) {
        if (!tbody) return;
        tbody.innerHTML = "";
        const start = (page - 1) * rowsPerPage;
        const end = start + rowsPerPage;
        const paginatedRows = data.slice(start, end);
        paginatedRows.forEach((row) => tbody.appendChild(row));
        renderPagination(data.length);
    }

    function renderPagination(totalRows) {
        if (!paginationDiv) return;
        const pageCount = Math.ceil(totalRows / rowsPerPage);
        paginationDiv.innerHTML = "";
        for (let i = 1; i <= pageCount; i++) {
            const btn = document.createElement("button");
            btn.innerText = i;
            btn.classList.add("page-btn");
            if (i === currentPage) btn.classList.add("active");
            btn.addEventListener("click", () => {
                currentPage = i;
                renderTable(currentPage, getFilteredRows());
            });
            paginationDiv.appendChild(btn);
        }
    }

    function getFilteredRows() {
        if (!searchInput) return originalRows;
        const searchTerm = searchInput.value.toLowerCase();
        return originalRows.filter((row) =>
            row.innerText.toLowerCase().includes(searchTerm)
        );
    }

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            currentPage = 1;
            renderTable(currentPage, getFilteredRows());
        });
    }

    // Initial load for faculty table if it exists
    if (facultyTable) {
        renderTable(currentPage, originalRows);
    }

    // --- Welcome Slider (from original AI&DS page) ---
    let welcomeIndex = 0;
    let welcomeSlider = document.getElementById('welcomeSlider');
    let totalWelcomeSlides;

    if (welcomeSlider) {
        totalWelcomeSlides = welcomeSlider.children.length;

        function updateWelcomeSlider() {
            const slideWidth = welcomeSlider.children[0].offsetWidth;
            welcomeSlider.style.transform = `translateX(-${welcomeIndex * slideWidth}px)`;
        }

        function nextWelcomeSlide() {
            welcomeIndex = (welcomeIndex + 1) % totalWelcomeSlides;
            updateWelcomeSlider();
        }

        setInterval(() => {
            nextWelcomeSlide();
        }, 4000);

        updateWelcomeSlider();
    }


    // --- Notice Slider (from original AI&DS page) ---
    let noticeIndex = 0;
    let noticeSliderElement = document.getElementById('noticeSliderContent');
    let totalNoticeSlides;

    if (noticeSliderElement) {
        totalNoticeSlides = noticeSliderElement.children.length;

        function updateNoticeSlide() {
            noticeSliderElement.style.transform = `translateX(-${noticeIndex * 100}%)`;
        }

        window.nextNoticeSlide = function() {
            noticeIndex = (noticeIndex + 1) % totalNoticeSlides;
            updateNoticeSlide();
        }

        window.prevNoticeSlide = function() {
            noticeIndex = (noticeIndex - 1 + totalNoticeSlides) % totalNoticeSlides;
            updateNoticeSlide();
        }

        setInterval(() => {
            window.nextNoticeSlide();
        }, 4000);

        updateNoticeSlide();
    }


    // --- Chatbot functions (from original AI&DS page) ---
    window.toggleChat = function() {
        const chatContainer = document.getElementById('chat-container');
        if (chatContainer) {
            chatContainer.classList.toggle('active');
            if (chatContainer.classList.contains('active')) {
                const userInput = document.getElementById('user-input');
                if (userInput) userInput.focus();
            }
        }
    };

    // --- Coding Challenges Logic (NEW) ---
    const runCodeBtn = document.getElementById('run-code-btn');
    if (runCodeBtn) {
        runCodeBtn.addEventListener('click', () => {
            const codeEditor = document.getElementById('code-editor');
            const outputConsole = document.getElementById('output-console');
            const testResults = document.getElementById('test-results');

            if (!codeEditor || !outputConsole || !testResults) return;

            const userCode = codeEditor.value;
            outputConsole.textContent = 'Running code...';
            testResults.textContent = '';

            // Simulate code execution delay
            setTimeout(() => {
                let output = '';
                let passedTests = 0;
                let totalTests = 2; // Number of simulated test cases

                // --- Simulated Test Case 1: addNumbers(5, 3) should return 8 ---
                try {
                    // This is a very simplified and UNSAFE way to run user code.
                    // DO NOT use eval() in a real-world application with untrusted input.
                    // It's used here ONLY for client-side demonstration purposes.
                    const func = new Function('a', 'b', userCode + '; return addNumbers(a, b);');
                    const result1 = func(5, 3);
                    if (result1 === 8) {
                        output += 'Test Case 1 (addNumbers(5, 3)): Passed\n';
                        passedTests++;
                    } else {
                        output += `Test Case 1 (addNumbers(5, 3)): Failed. Expected 8, Got ${result1}\n`;
                    }
                } catch (e) {
                    output += `Test Case 1 (addNumbers(5, 3)): Error - ${e.message}\n`;
                }

                // --- Simulated Test Case 2: addNumbers(-1, 1) should return 0 ---
                try {
                    const func = new Function('a', 'b', userCode + '; return addNumbers(a, b);');
                    const result2 = func(-1, 1);
                    if (result2 === 0) {
                        output += 'Test Case 2 (addNumbers(-1, 1)): Passed\n';
                        passedTests++;
                    } else {
                        output += `Test Case 2 (addNumbers(-1, 1)): Failed. Expected 0, Got ${result2}\n`;
                    }
                } catch (e) {
                    output += `Test Case 2 (addNumbers(-1, 1)): Error - ${e.message}\n`;
                }

                outputConsole.textContent = output;

                if (passedTests === totalTests) {
                    testResults.textContent = `All ${passedTests}/${totalTests} tests passed! 🎉`;
                    testResults.classList.remove('test-fail');
                    testResults.classList.add('test-pass');
                } else {
                    testResults.textContent = `Failed ${totalTests - passedTests}/${totalTests} tests. 😢`;
                    testResults.classList.remove('test-pass');
                    testResults.classList.add('test-fail');
                }

                // IMPORTANT SECURITY NOTE:
                // In a real HackerRank-like platform, you would send 'userCode' to a secure backend server.
                // The backend would:
                // 1. Receive the code.
                // 2. Execute it in an isolated, sandboxed environment (e.g., Docker container, VM).
                // 3. Run it against predefined private test cases.
                // 4. Capture output, execution time, and memory usage.
                // 5. Return the results (pass/fail, errors, performance metrics) to the frontend.
                // This client-side implementation is for UI demonstration ONLY.
            }, 1000); // Simulate execution time
        });
    }
});