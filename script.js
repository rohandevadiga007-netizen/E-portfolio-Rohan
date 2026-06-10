/* ==========================================================================
   FUTURISTIC E-PORTFOLIO INTERACTION LOGIC & ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. Page Loader & Entry Animations
       ========================================== */
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        if (loader) {
            setTimeout(() => {
                loader.classList.add('fade-out');
                // Trigger scroll handlers on load to reveal elements currently on viewport
                handleScrollReveal();
                animateCircularSkills();
            }, 800); // Slight delay for the introductory effect
        }
    });

    /* ==========================================
       2. Connected Particles Canvas Engine
       ========================================== */
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    let animationFrameId;

    // Canvas sizing setup
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    }

    const mouse = {
        x: null,
        y: null,
        radius: 120 // Interaction circle
    };

    window.addEventListener('mousemove', (event) => {
        mouse.x = event.x;
        mouse.y = event.y;
    });

    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    class Particle {
        constructor(x, y, directionX, directionY, size, color) {
            this.x = x;
            this.y = y;
            this.directionX = directionX;
            this.directionY = directionY;
            this.size = size;
            this.color = color;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
        }

        update() {
            // Keep particles within screen bounds
            if (this.x > canvas.width || this.x < 0) {
                this.directionX = -this.directionX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.directionY = -this.directionY;
            }

            // Mouse repulsion gravity flow
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < mouse.radius + this.size) {
                if (mouse.x < this.x && this.x < canvas.width - this.size * 10) {
                    this.x += 2;
                }
                if (mouse.x > this.x && this.x > this.size * 10) {
                    this.x -= 2;
                }
                if (mouse.y < this.y && this.y < canvas.height - this.size * 10) {
                    this.y += 2;
                }
                if (mouse.y > this.y && this.y > this.size * 10) {
                    this.y -= 2;
                }
            }

            this.x += this.directionX;
            this.y += this.directionY;
            this.draw();
        }
    }

    function initParticles() {
        particlesArray = [];
        // Determine density of nodes based on screen real estate
        const numberOfParticles = Math.floor((canvas.width * canvas.height) / 11000);
        
        // Theme-aware particle color
        const isDark = document.body.classList.contains('dark-theme');
        const particleColor = isDark ? 'rgba(0, 242, 254, 0.4)' : 'rgba(37, 99, 235, 0.25)';

        for (let i = 0; i < numberOfParticles; i++) {
            let size = Math.random() * 2 + 1;
            let x = Math.random() * (canvas.width - size * 2 - size * 2) + size * 2;
            let y = Math.random() * (canvas.height - size * 2 - size * 2) + size * 2;
            let directionX = (Math.random() * 0.4) - 0.2;
            let directionY = (Math.random() * 0.4) - 0.2;

            particlesArray.push(new Particle(x, y, directionX, directionY, size, particleColor));
        }
    }

    function connectParticles() {
        const maxDistance = 110;
        const isDark = document.body.classList.contains('dark-theme');

        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                let dx = particlesArray[a].x - particlesArray[b].x;
                let dy = particlesArray[a].y - particlesArray[b].y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < maxDistance) {
                    // Line opacity based on node proximity
                    let opacity = 1 - (distance / maxDistance);
                    opacity = opacity * 0.15; // Cap maximum visibility for overlay elegance
                    
                    const strokeColor = isDark 
                        ? `rgba(0, 242, 254, ${opacity})`
                        : `rgba(37, 99, 235, ${opacity})`;

                    ctx.strokeStyle = strokeColor;
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
        connectParticles();
        animationFrameId = requestAnimationFrame(animateParticles);
    }

    window.addEventListener('resize', () => {
        resizeCanvas();
    });

    resizeCanvas();
    animateParticles();


    /* ==========================================
       3. Typewriter Animation Engine
       ========================================== */
    const typewriterElement = document.getElementById('typewriter');
    const topics = ['Web Development', 'C Programming', 'Problem Solving', 'AI & Technology'];
    let topicIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function runTypewriter() {
        const currentText = topics[topicIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Speed up erasure
        } else {
            typewriterElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // Normal typing speed
        }

        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            typingSpeed = 2200; // Pause at full word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            topicIndex = (topicIndex + 1) % topics.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(runTypewriter, typingSpeed);
    }

    if (typewriterElement) {
        runTypewriter();
    }


    /* ==========================================
       4. Navigation Controllers & Themes
       ========================================== */
    const header = document.querySelector('header');
    const scrollProgress = document.getElementById('scrollProgress');
    const backToTopBtn = document.getElementById('backToTop');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const themeToggleBtn = document.getElementById('themeToggle');

    // Scroll progress, sticky navbar & back to top visibility
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolledPercentage = (scrollTop / documentHeight) * 100;

        if (scrollProgress) {
            scrollProgress.style.width = `${scrolledPercentage}%`;
        }

        // Header sticky positioning
        if (scrollTop > 50) {
            header.classList.add('sticky-nav');
        } else {
            header.classList.add('sticky-nav'); // Kept sticky standard
        }

        // Back to top threshold
        if (scrollTop > 500) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }

        // Trigger interactive updates
        handleActiveNavLink();
        handleScrollReveal();
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Mobile menu drawer
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = navMenu.classList.contains('open');
            navMenu.classList.toggle('open');
            mobileMenuBtn.classList.toggle('active');
            mobileMenuBtn.setAttribute('aria-expanded', !isOpen);
        });

        // Close drawer clicking on link items
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                mobileMenuBtn.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Scrollspy active indicator highlights
    function handleActiveNavLink() {
        const scrollPosition = window.scrollY + 200;
        const sections = document.querySelectorAll('section');

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // Light/Dark Theme Switching
    const currentTheme = localStorage.getItem('theme') || 'dark-theme';
    document.body.className = currentTheme;
    updateThemeToggleIcon(currentTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            let targetTheme = 'dark-theme';
            if (document.body.classList.contains('dark-theme')) {
                targetTheme = 'light-theme';
            }
            
            document.body.className = targetTheme;
            localStorage.setItem('theme', targetTheme);
            updateThemeToggleIcon(targetTheme);
            
            // Re-render connected canvas colors dynamically
            initParticles();

            // Synchronize Inception demo status if visible
            const inceptionTheme = document.getElementById('inceptionThemeText');
            if (inceptionTheme) {
                inceptionTheme.textContent = targetTheme === 'dark-theme' ? 'Dark' : 'Light';
            }
        });
    }

    function updateThemeToggleIcon(theme) {
        if (!themeToggleBtn) return;
        const icon = themeToggleBtn.querySelector('i');
        if (theme === 'dark-theme') {
            icon.className = 'fa-solid fa-sun';
        } else {
            icon.className = 'fa-solid fa-moon';
        }
    }


    /* ==========================================
       5. Scroll Reveal & Progress Elements
       ========================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');

    function handleScrollReveal() {
        const triggerPoint = window.innerHeight * 0.85;

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < triggerPoint) {
                element.classList.add('active');
                
                // Trigger stats counter increment when about becomes active
                if (element.id === 'about') {
                    animateCounters();
                }
                
                // Trigger skills progress fill width when skills becomes active
                if (element.id === 'skills') {
                    animateLinearSkills();
                    animateCircularSkills();
                }
            }
        });
    }

    // 5a. Numerical statistics counters animation
    let countersAnimated = false;
    function animateCounters() {
        if (countersAnimated) return;
        
        const stats = document.querySelectorAll('.stat-number');
        stats.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            let current = 0;
            const increment = target / 40; // Step sizes
            const speed = 25; // Speed ms per step

            const counterTimer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = target;
                    clearInterval(counterTimer);
                } else {
                    stat.textContent = Math.floor(current);
                }
            }, speed);
        });

        countersAnimated = true;
    }

    // 5b. Skills dynamic loaders
    function animateLinearSkills() {
        const fills = document.querySelectorAll('.progress-bar-fill');
        fills.forEach(fill => {
            const targetProgress = fill.getAttribute('data-progress');
            fill.style.width = targetProgress;
        });
    }

    function animateCircularSkills() {
        const circles = document.querySelectorAll('.circular-progress circle.bar');
        circles.forEach(circle => {
            const targetOffset = circle.getAttribute('data-dash');
            // Animate stroke dash offset to draw the percentage circle
            circle.style.strokeDashoffset = targetOffset;
        });
    }


    /* ==========================================
       6. Interactive Projects Demos Modal System
       ========================================== */
    const demoButtons = document.querySelectorAll('.btn-demo');
    const demoModal = document.getElementById('demoModal');
    const closeDemoBtn = document.getElementById('closeDemoBtn');
    const demoTitle = document.getElementById('demoTitle');
    const subViewports = document.querySelectorAll('.demo-sub-viewport');

    demoButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetProj = btn.getAttribute('data-demo-target');
            openProjectDemo(targetProj);
        });
    });

    if (closeDemoBtn) {
        closeDemoBtn.addEventListener('click', closeProjectDemo);
    }
    
    // Close modal clicking background overlay
    if (demoModal) {
        demoModal.addEventListener('click', (e) => {
            if (e.target === demoModal) {
                closeProjectDemo();
            }
        });
    }

    function openProjectDemo(projectKey) {
        if (!demoModal) return;
        
        // Hide all subviewports first
        subViewports.forEach(vp => vp.classList.remove('active'));
        
        // Show correct target viewport
        const targetVp = document.getElementById(`demo-${projectKey}-viewport`);
        if (targetVp) {
            targetVp.classList.add('active');
        }

        // Set Title text context
        switch (projectKey) {
            case 'sms':
                demoTitle.innerHTML = `<i class="fa-solid fa-terminal"></i> Student Management System (C-CLI Simulation)`;
                initSmsConsoleSimulator();
                break;
            case 'editor':
                demoTitle.innerHTML = `<i class="fa-solid fa-pen-ruler"></i> 2D Graphics Canvas Editor (Draw Board)`;
                initVectorCanvasSimulator();
                break;
            case 'calc':
                demoTitle.innerHTML = `<i class="fa-solid fa-calculator"></i> Modern Glassmorphic Calculator`;
                initMiniCalcSimulator();
                break;
            case 'portfolio':
                demoTitle.innerHTML = `<i class="fa-solid fa-display"></i> Portfolio Container Environment`;
                initPortfolioInception();
                break;
        }

        // Display Modal overlay
        demoModal.classList.add('open');
        document.body.style.overflow = 'hidden'; // Block background scroll
    }

    function closeProjectDemo() {
        if (!demoModal) return;
        demoModal.classList.remove('open');
        document.body.style.overflow = ''; // Unblock scroll
        
        // Stop canvas animations or inputs from background
        if (drawCanvasInterval) {
            cancelAnimationFrame(drawCanvasInterval);
            drawCanvasInterval = null;
        }
    }

    // --- Sub-Simulator 1: C CLI Student Records Management System ---
    const smsTerminalBody = document.getElementById('smsTerminalBody');
    const smsTerminalInput = document.getElementById('smsTerminalInput');
    const smsBtnList = document.getElementById('smsBtnList');
    const smsBtnAdd = document.getElementById('smsBtnAdd');
    const smsBtnClear = document.getElementById('smsBtnClear');
    
    // Mock Database list
    let mockStudents = [
        { id: 1, name: 'Rohan Devadiga', roll: 'CS26001', gpa: '9.82', dept: 'CS/IT' },
        { id: 2, name: 'Sneha Patel', roll: 'CS26042', gpa: '9.54', dept: 'CS/IT' },
        { id: 3, name: 'Aarav Sharma', roll: 'CS26078', gpa: '9.12', dept: 'CS/IT' }
    ];

    function writeTerminalLine(text, classStyle = '') {
        if (!smsTerminalBody) return;
        const line = document.createElement('div');
        line.className = `terminal-line ${classStyle}`;
        line.textContent = text;
        
        // Insert before the input row
        const inputRow = smsTerminalBody.querySelector('.terminal-input-row');
        smsTerminalBody.insertBefore(line, inputRow);
        
        // Scroll terminal to base
        smsTerminalBody.scrollTop = smsTerminalBody.scrollHeight;
    }

    function executeSmsCommand(cmdString) {
        const cleanCmd = cmdString.trim().toLowerCase();
        if (!cleanCmd) return;

        writeTerminalLine(`> ${cmdString}`);

        const parts = cleanCmd.split(' ');
        const mainCommand = parts[0];

        switch (mainCommand) {
            case 'help':
                writeTerminalLine('Available C-Simulation routines:');
                writeTerminalLine('  list                  - View all compiled student records');
                writeTerminalLine('  add [name] [gpa]      - Append mock student parameters');
                writeTerminalLine('  clear                 - Empty the console stdout history');
                writeTerminalLine('  exit                  - Close active simulator console');
                break;
            case 'list':
                writeTerminalLine('Querying local DB records structure (file open: students.dat)...', 'text-cyan');
                setTimeout(() => {
                    writeTerminalLine('------------------------------------------------------------');
                    writeTerminalLine('ID   | ROLL      | NAME                 | DEPT  | GPA');
                    writeTerminalLine('------------------------------------------------------------');
                    mockStudents.forEach(st => {
                        let padName = st.name.padEnd(20, ' ');
                        writeTerminalLine(`${st.id.toString().padEnd(4, ' ')} | ${st.roll.padEnd(9, ' ')} | ${padName} | ${st.dept.padEnd(5, ' ')} | ${st.gpa}`);
                    });
                    writeTerminalLine('------------------------------------------------------------');
                    writeTerminalLine(`End of file records. Count: ${mockStudents.length} matches.`, 'text-green');
                }, 300);
                break;
            case 'add':
                if (parts.length < 3) {
                    writeTerminalLine('Error syntax. Usage: add [name] [gpa]', 'text-red');
                } else {
                    const namePart = parts[1].charAt(0).toUpperCase() + parts[1].slice(1);
                    const gpaVal = parseFloat(parts[2]);
                    
                    if (isNaN(gpaVal) || gpaVal < 0 || gpaVal > 10) {
                        writeTerminalLine('Invalid GPA value. Must be a number between 0 and 10.0', 'text-red');
                    } else {
                        const newRollNum = `CS260${Math.floor(Math.random() * 90) + 10}`;
                        const newId = mockStudents.length + 1;
                        
                        mockStudents.push({
                            id: newId,
                            name: namePart,
                            roll: newRollNum,
                            gpa: gpaVal.toFixed(2),
                            dept: 'CS/IT'
                        });
                        
                        writeTerminalLine(`fwrite() structure successful. Appended records.`, 'text-cyan');
                        writeTerminalLine(`Added student: ${namePart} | Roll: ${newRollNum} | GPA: ${gpaVal.toFixed(2)}`, 'text-green');
                    }
                }
                break;
            case 'clear':
                const inputRow = smsTerminalBody.querySelector('.terminal-input-row');
                smsTerminalBody.innerHTML = '';
                smsTerminalBody.appendChild(inputRow);
                break;
            case 'exit':
                closeProjectDemo();
                break;
            default:
                writeTerminalLine(`Command not found: '${mainCommand}'. Type HELP for diagnostic assistance.`, 'text-red');
        }

        if (smsTerminalInput) smsTerminalInput.value = '';
    }

    function initSmsConsoleSimulator() {
        if (!smsTerminalInput) return;
        
        // Enter keypress trigger
        smsTerminalInput.onkeydown = (e) => {
            if (e.key === 'Enter') {
                executeSmsCommand(smsTerminalInput.value);
            }
        };

        // UI helper buttons links
        if (smsBtnList) smsBtnList.onclick = () => executeSmsCommand('list');
        if (smsBtnAdd) {
            smsBtnAdd.onclick = () => {
                const names = ['Vikram', 'Anjali', 'Kunal', 'Divya', 'Rahul'];
                const randomName = names[Math.floor(Math.random() * names.length)];
                const randomGpa = (Math.random() * 2 + 8).toFixed(2);
                executeSmsCommand(`add ${randomName} ${randomGpa}`);
            };
        }
        if (smsBtnClear) smsBtnClear.onclick = () => executeSmsCommand('clear');
    }

    // --- Sub-Simulator 2: 2D Graphics Canvas Board ---
    const drawCanvas = document.getElementById('editorDemoCanvas');
    const drawCtx = drawCanvas ? drawCanvas.getContext('2d') : null;
    const toolButtons = document.querySelectorAll('.editor-tool-btn');
    const editorBtnClear = document.getElementById('editorBtnClear');
    let activeTool = 'rect'; // Default
    let isDrawing = false;
    let startX = 0;
    let startY = 0;
    let drawCanvasInterval = null;
    let savedCanvasImage = null;

    function initVectorCanvasSimulator() {
        if (!drawCanvas || !drawCtx) return;

        // Tool toggling links
        toolButtons.forEach(btn => {
            btn.onclick = () => {
                toolButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const selectedTool = btn.getAttribute('data-tool');
                if (selectedTool) activeTool = selectedTool;
            };
        });

        // Background grid styling on fresh load
        clearAndDrawGrid();

        // Mouse events triggers
        drawCanvas.onmousedown = (e) => {
            isDrawing = true;
            const rect = drawCanvas.getBoundingClientRect();
            // Scaling canvas mouse coordinates
            startX = e.clientX - rect.left;
            startY = e.clientY - rect.top;
            
            // Save state image to prevent shadow traces during movement
            savedCanvasImage = drawCtx.getImageData(0, 0, drawCanvas.width, drawCanvas.height);
        };

        drawCanvas.onmousemove = (e) => {
            if (!isDrawing) return;
            const rect = drawCanvas.getBoundingClientRect();
            const currentX = e.clientX - rect.left;
            const currentY = e.clientY - rect.top;
            
            // Restore clean state
            drawCtx.putImageData(savedCanvasImage, 0, 0);

            // Style vector shapes outline dynamic glows
            drawCtx.lineWidth = 2;
            drawCtx.strokeStyle = activeTool === 'line' ? '#89b4fa' : '#f5c2e7';
            drawCtx.fillStyle = 'rgba(203, 166, 247, 0.15)';

            drawCtx.beginPath();
            if (activeTool === 'rect') {
                const w = currentX - startX;
                const h = currentY - startY;
                drawCtx.rect(startX, startY, w, h);
                drawCtx.fill();
                drawCtx.stroke();
            } else if (activeTool === 'circle') {
                const rx = Math.abs(currentX - startX);
                const ry = Math.abs(currentY - startY);
                const r = Math.sqrt(rx * rx + ry * ry);
                drawCtx.arc(startX, startY, r, 0, Math.PI * 2);
                drawCtx.fill();
                drawCtx.stroke();
            } else if (activeTool === 'line') {
                drawCtx.moveTo(startX, startY);
                drawCtx.lineTo(currentX, currentY);
                drawCtx.stroke();
            }
        };

        drawCanvas.onmouseup = () => {
            isDrawing = false;
        };

        if (editorBtnClear) {
            editorBtnClear.onclick = clearAndDrawGrid;
        }
    }

    function clearAndDrawGrid() {
        if (!drawCanvas || !drawCtx) return;
        drawCtx.fillStyle = '#11111b';
        drawCtx.fillRect(0, 0, drawCanvas.width, drawCanvas.height);

        // Drawing grid lines
        drawCtx.strokeStyle = '#22223b';
        drawCtx.lineWidth = 0.5;
        const gridSpacing = 20;

        for (let x = 0; x < drawCanvas.width; x += gridSpacing) {
            drawCtx.beginPath();
            drawCtx.moveTo(x, 0);
            drawCtx.lineTo(x, drawCanvas.height);
            drawCtx.stroke();
        }
        for (let y = 0; y < drawCanvas.height; y += gridSpacing) {
            drawCtx.beginPath();
            drawCtx.moveTo(0, y);
            drawCtx.lineTo(drawCanvas.width, y);
            drawCtx.stroke();
        }
    }

    // --- Sub-Simulator 3: Calculator Functional Engine ---
    const calcKeys = document.querySelectorAll('.calc-key');
    const miniCalcDisplay = document.getElementById('miniCalcDisplay');
    let calcExpression = '';

    function initMiniCalcSimulator() {
        if (!miniCalcDisplay) return;
        
        calcKeys.forEach(key => {
            key.onclick = () => {
                const val = key.getAttribute('data-val');
                processCalcAction(val);
            };
        });
    }

    function processCalcAction(val) {
        if (!miniCalcDisplay) return;

        if (val === 'C') {
            calcExpression = '';
            miniCalcDisplay.textContent = '0';
        } else if (val === 'Backspace') {
            calcExpression = calcExpression.slice(0, -1);
            miniCalcDisplay.textContent = calcExpression || '0';
        } else if (val === '=') {
            if (!calcExpression) return;
            try {
                // Safely sanitize and evaluate simple arithmetic parameters
                // Replace multi/divide unicode characters
                let queryStr = calcExpression.replace(/×/g, '*').replace(/÷/g, '/');
                
                // Disallow arbitrary dangerous scripts (regex boundary filters)
                if (/^[0-9. \+\-\*\/\(\)\%]+$/.test(queryStr)) {
                    let result = Function(`"use strict"; return (${queryStr})`)();
                    
                    // Cap floating points to fit display
                    if (result % 1 !== 0) {
                        result = parseFloat(result.toFixed(4));
                    }
                    miniCalcDisplay.textContent = result;
                    calcExpression = result.toString();
                } else {
                    miniCalcDisplay.textContent = 'Err Syntax';
                    calcExpression = '';
                }
            } catch (error) {
                miniCalcDisplay.textContent = 'Err Evaluation';
                calcExpression = '';
            }
        } else {
            // Cap visual lengths
            if (calcExpression.length > 15) return;
            
            // Normalize operations displays
            let displayVal = val;
            if (val === '*') displayVal = '×';
            if (val === '/') displayVal = '÷';
            
            calcExpression += displayVal;
            miniCalcDisplay.textContent = calcExpression;
        }
    }

    // --- Sub-Simulator 4: Portfolio Inception details ---
    function initPortfolioInception() {
        const inceptionTime = document.getElementById('inceptionTimeText');
        const inceptionThemeBtn = document.getElementById('inceptionThemeBtn');
        const inceptionTheme = document.getElementById('inceptionThemeText');

        // Set live clock
        if (inceptionTime) {
            setInterval(() => {
                inceptionTime.textContent = new Date().toLocaleTimeString();
            }, 1000);
            inceptionTime.textContent = new Date().toLocaleTimeString();
        }

        if (inceptionTheme) {
            const isDark = document.body.classList.contains('dark-theme');
            inceptionTheme.textContent = isDark ? 'Dark' : 'Light';
        }

        if (inceptionThemeBtn) {
            inceptionThemeBtn.onclick = () => {
                // Simulate click on main theme toggle btn directly
                if (themeToggleBtn) themeToggleBtn.click();
            };
        }
    }


    /* ==========================================
       7. Portfolio Gallery Filter & Lightbox Slider
       ========================================== */
    const filterButtons = document.querySelectorAll('.tab-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightboxModal = document.getElementById('lightbox');
    const closeLightboxBtn = document.getElementById('closeLightboxBtn');
    const lightboxImg = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxSub = document.getElementById('lightboxSub');
    const prevImageBtn = document.getElementById('prevImageBtn');
    const nextImageBtn = document.getElementById('nextImageBtn');

    let currentGalleryIndex = 0;
    let filteredGalleryItems = [...galleryItems]; // Track current filter lists

    // Filter Logic
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');
            filteredGalleryItems = [];

            galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.classList.remove('hide');
                    filteredGalleryItems.push(item);
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });

    // Lightbox Open Trigger
    galleryItems.forEach((item) => {
        item.addEventListener('click', () => {
            // Find current matching index relative to active filter list
            currentGalleryIndex = filteredGalleryItems.indexOf(item);
            if (currentGalleryIndex !== -1) {
                openLightbox(filteredGalleryItems[currentGalleryIndex]);
            }
        });

        // Accessible Keyboard triggers
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                item.click();
            }
        });
    });

    function openLightbox(itemElement) {
        if (!lightboxModal || !lightboxImg) return;

        const imgSource = itemElement.querySelector('img').getAttribute('src');
        const titleText = itemElement.querySelector('.gallery-item-info h4').textContent;
        const descText = itemElement.querySelector('.gallery-item-info p').textContent;

        lightboxImg.setAttribute('src', imgSource);
        lightboxTitle.textContent = titleText;
        lightboxSub.textContent = descText;

        lightboxModal.classList.add('open');
        lightboxModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        // Listen for escape keys to close
        document.addEventListener('keydown', handleLightboxKeyPress);
    }

    function closeLightbox() {
        if (!lightboxModal) return;
        lightboxModal.classList.remove('open');
        lightboxModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleLightboxKeyPress);
    }

    if (closeLightboxBtn) {
        closeLightboxBtn.onclick = closeLightbox;
    }

    if (lightboxModal) {
        lightboxModal.onclick = (e) => {
            // Close if clicking wrapper background outside image panel
            if (e.target === lightboxModal) {
                closeLightbox();
            }
        };
    }

    // Lightbox Slider Navigation
    function navigateLightbox(direction) {
        if (filteredGalleryItems.length <= 1) return;

        if (direction === 'next') {
            currentGalleryIndex = (currentGalleryIndex + 1) % filteredGalleryItems.length;
        } else if (direction === 'prev') {
            currentGalleryIndex = (currentGalleryIndex - 1 + filteredGalleryItems.length) % filteredGalleryItems.length;
        }

        openLightbox(filteredGalleryItems[currentGalleryIndex]);
    }

    if (prevImageBtn) prevImageBtn.onclick = () => navigateLightbox('prev');
    if (nextImageBtn) nextImageBtn.onclick = () => navigateLightbox('next');

    // Lightbox Keyboard inputs listeners
    function handleLightboxKeyPress(e) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') navigateLightbox('next');
        if (e.key === 'ArrowLeft') navigateLightbox('prev');
    }


    /* ==========================================
       8. Advanced Form Validations & Contact Box
       ========================================== */
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');
    
    // Form Inputs
    const contactName = document.getElementById('contactName');
    const contactEmail = document.getElementById('contactEmail');
    const contactSubject = document.getElementById('contactSubject');
    const contactMessage = document.getElementById('contactMessage');

    if (contactForm) {
        // Validate individual elements on focusout keypresses
        [contactName, contactEmail, contactSubject, contactMessage].forEach(input => {
            if (!input) return;
            input.addEventListener('blur', () => {
                validateInputField(input);
            });
            input.addEventListener('input', () => {
                // If invalid previously, clear status dynamically when content is entered
                if (input.parentElement.classList.contains('invalid')) {
                    validateInputField(input);
                }
            });
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Validate all inputs prior to submit
            const isNameValid = validateInputField(contactName);
            const isEmailValid = validateInputField(contactEmail);
            const isSubjectValid = validateInputField(contactSubject);
            const isMessageValid = validateInputField(contactMessage);

            if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
                // Successful compilation validation
                transmitContactMessage();
            }
        });
    }

    function validateInputField(inputElement) {
        if (!inputElement) return false;

        const val = inputElement.value.trim();
        let isValid = true;
        const parent = inputElement.parentElement;

        if (inputElement.required && !val) {
            isValid = false;
        }

        // Email address formatting checks
        if (isValid && inputElement.type === 'email') {
            const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (!emailRegex.test(val)) {
                isValid = false;
            }
        }

        if (isValid) {
            parent.classList.remove('invalid');
            parent.classList.add('valid');
        } else {
            parent.classList.remove('valid');
            parent.classList.add('invalid');
        }

        return isValid;
    }

    function transmitContactMessage() {
        const submitBtn = document.getElementById('submitFormBtn');
        if (!submitBtn || !formFeedback) return;

        // Toggle state loading animations
        submitBtn.disabled = true;
        const origText = submitBtn.innerHTML;
        submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Transmission Pending...`;

        // Mock ajax submit delays
        setTimeout(() => {
            // Restore form submit button
            submitBtn.disabled = false;
            submitBtn.innerHTML = origText;

            // Clear input classes
            [contactName, contactEmail, contactSubject, contactMessage].forEach(input => {
                input.value = '';
                input.parentElement.classList.remove('valid', 'invalid');
            });

            // Display success notification popup overlay
            formFeedback.classList.remove('hide');

            // Fade success popup overlay after 4 seconds
            setTimeout(() => {
                formFeedback.classList.add('hide');
            }, 4000);

        }, 1500);
    }
});
