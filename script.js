/* ==========================================================================
   ZAWAD AHMAD - PORTFOLIO INTERACTIVITY
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. HEADER SCROLL EFFECT & SCROLL PROGRESS
    const header = document.getElementById('header');
    const scrollProgress = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Scroll Progress Bar
        const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (totalScroll > 0) {
            const percentage = (window.scrollY / totalScroll) * 100;
            scrollProgress.style.width = `${percentage}%`;
        }
    });

    // 2. MOBILE HAMBURGER MENU
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const navItems = document.querySelectorAll('.nav-links a');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking nav links
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            
            // Set active class
            navItems.forEach(link => link.classList.remove('active'));
            item.classList.add('active');
        });
    });

    // 3. TYPEWRITER EFFECT
    const words = [
        "AI Engineer & Researcher",
        "Computer Vision Specialist",
        "Data Visualization Expert",
        "Deep Learning Developer"
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typewriterElement = document.getElementById('typewriter-text');
    let typingSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deletes faster
        } else {
            typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 1500; // Delay at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(type, typingSpeed);
    }

    if (typewriterElement) {
        type();
    }

    // 4. SCROLL REVEAL & SKILLS ANIMATION
    const revealElements = document.querySelectorAll('.reveal');
    const skillBars = document.querySelectorAll('.skill-progress-bar');
    const skillsSection = document.getElementById('skills');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it is the skills section, animate the bars
                if (entry.target.id === 'skills' || entry.target.contains(skillsSection)) {
                    animateSkillBars();
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));
    if (skillsSection) {
        revealObserver.observe(skillsSection);
    }

    function animateSkillBars() {
        skillBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width;
        });
    }

    // 5. PROJECT FILTERING
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and add to clicked
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0) scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px) scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // 6. PROJECT DATA MAPPING & MODAL LOGIC
    const projectData = {
        "cricket-ai": {
            title: "GenAI Cricket: LBW & Pose Estimation",
            desc: "This advanced Computer Vision application uses YOLOv8 for sub-millisecond ball trajectory prediction alongside MediaPipe Pose estimation for capturing batsman keypoints. The temporal sequence of physical poses and impact markers are analyzed using an LSTM network to predict leg-before-wicket (LBW) decisions. Trained on a proprietary bat and pad dataset.",
            tags: ["YOLOv8", "MediaPipe", "LSTM", "Computer Vision", "Python"],
            algorithms: "YOLOv8 Tracking, MediaPipe Pose (33 Landmark points), LSTM classifier",
            language: "Python (PyTorch / OpenCV)",
            highlights: [
                "Segmented bat-and-pad boundaries on custom video dataset for precise impact checking.",
                "Plotted ball trajectory regression paths to forecast collision endpoints near the wickets.",
                "Trained a custom multi-layer LSTM model for sequential pose coordinates analysis.",
                "Developed user dashboard showing skeleton vectors overlaid on footage."
            ],
            image: "cricket_ai.png"
        },
        "brain-disease": {
            title: "Brain Disease ML Classifier",
            desc: "Designed and engineered to diagnostic benchmarks, this project optimizes machine learning models to detect neurological brain diseases. Implemented extensive statistical analysis pipelines, handled class imbalances using SMOTE, and engineered features based on volumetric spatial markers.",
            tags: ["Machine Learning", "Healthcare", "Scikit-Learn", "Python"],
            algorithms: "Random Forest, XGBoost, Support Vector Machines (SVM), PCA",
            language: "Python (Pandas, NumPy, Scikit-Learn)",
            highlights: [
                "Achieved critical accuracy gains through hyperparameter optimization grid grids.",
                "Incorporated Principal Component Analysis (PCA) to extract robust clinical markers.",
                "Handled complex tabular brain data with comprehensive preprocessing and pipeline steps.",
                "Validated classifiers on out-of-fold partitions to ensure zero data leakage."
            ],
            image: "brain_disease.png"
        },
        "power-bi-ecommerce": {
            title: "E-Commerce Business Intelligence Dashboard",
            desc: "A commercial data model translating store operations into high-fidelity dashboard metrics. Features user cohort tracking, cost-to-revenue comparison metrics, active shopping periods, and logistics pipeline health indices.",
            tags: ["Power BI", "DAX", "SQL", "Data Analytics"],
            algorithms: "Star Schema Modeling, DAX measures, Time Intelligence",
            language: "SQL / DAX (Data Analysis Expressions)",
            highlights: [
                "Constructed scalable data pipelines feeding multi-source e-commerce records.",
                "Authored advanced DAX variables tracking Month-over-Month (MoM) revenue fluctuations.",
                "Implemented dynamic drill-through functions mapping individual product sales cycles.",
                "Received positive stakeholder feedback on premium cyber-themed dashboard usability."
            ],
            image: "ecommerce_dashboard.png"
        },
        "hotel-hub": {
            title: "Hotel Hub: Proximity Agent",
            desc: "An intelligent recommendations agent designed to query and find nearby hostels/hotels. Employs K-Nearest Neighbors (KNN) algorithms to calculate geographic distances and computes review sentiment scores using text mining techniques to prioritize top-rated results.",
            tags: ["AI Agent", "Python", "Hostel Finder", "NLP"],
            algorithms: "K-Nearest Neighbors (KNN), NLP Sentiment Scoring",
            language: "Python (FastAPI, NLTK, SQLite)",
            highlights: [
                "Trained recommendation agents to match user criteria (cost, space, proximity).",
                "Processed textual review arrays using tokenization and sentiment aggregations.",
                "Constructed high-speed query indexing for longitude/latitude coordinates.",
                "Created responsive API endpoints to query database clusters under 50ms."
            ],
            image: "hotel_hub.png"
        },
        "tableau-dashboards": {
            title: "Tableau Executive Insight Boards",
            desc: "A suite of Tableau visual interfaces compiling enterprise metrics. Resolves multi-source data bottlenecks and maps regional performance, conversion funnels, and dynamic growth trajectories.",
            tags: ["Tableau", "Data Visuals", "BI"],
            algorithms: "Custom Calculated Fields, Parameterized sheets, Data blending",
            language: "Tableau Prep / SQL",
            highlights: [
                "Engineered custom Tableau parameters allowing ad-hoc field grouping and filters.",
                "Merged client tables across discrete channels using Tableau Prep cleaning pipelines.",
                "Constructed heatmaps representing geographical sales trends and logistics delays.",
                "Optimized sheet query structures to lower dashboard load latency."
            ],
            image: "tableau_dashboard.png"
        },
        "sentence-predictor": {
            title: "Intelligent Career Advisor System",
            desc: "An NLP-powered Streamlit web application that analyzes resumes using TF-IDF + Logistic Regression for job role prediction, ATS optimization, personalized career roadmapping, a rule-based AI chatbot, and a mock interview simulator.",
            tags: ["NLP", "Logistic Regression", "TF-IDF", "Streamlit", "Python"],
            algorithms: "TF-IDF Vectorizer, Logistic Regression, Cosine Similarity, Temperature Scaling",
            language: "Python (NLTK, Scikit-Learn, Streamlit, TextBlob, fpdf, pdfplumber)",
            highlights: [
                "Predicts job role across 24 categories using TF-IDF + Logistic Regression with temperature-scaled confidence scores.",
                "ATS Optimizer computes cosine similarity between resume and job description to surface missing keywords.",
                "Generates 3-phase personalized career roadmaps with Coursera & YouTube resource links per skill.",
                "Rule-based Smart Career Coach chatbot personalizes responses using the predicted job role context.",
                "Mock Interview Simulator scores answers via TextBlob sentiment, keyword presence, and response length."
            ],
            image: "sentence_predictor.png"
        }
    };

    const modal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    const modalImg = document.getElementById('modal-img');
    const modalTags = document.getElementById('modal-tags');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-description');
    const modalAlgorithms = document.getElementById('modal-algorithms');
    const modalLanguage = document.getElementById('modal-language');
    const modalHighlights = document.getElementById('modal-highlights');

    // Open Modal
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const id = card.getAttribute('data-id');
            const data = projectData[id];
            
            if (!data) return;

            // Inject content
            if (modalImg) modalImg.src = data.image;
            modalTitle.textContent = data.title;
            modalDesc.textContent = data.desc;
            modalAlgorithms.textContent = data.algorithms;
            modalLanguage.textContent = data.language;

            // Inject tags
            modalTags.innerHTML = '';
            data.tags.forEach(tag => {
                const span = document.createElement('span');
                span.className = 'project-tag';
                span.textContent = tag;
                modalTags.appendChild(span);
            });

            // Inject highlights
            modalHighlights.innerHTML = '';
            data.highlights.forEach(highlight => {
                const li = document.createElement('li');
                li.textContent = highlight;
                modalHighlights.appendChild(li);
            });

            // Show modal
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Stop scroll under
        });
    });

    // Close Modal Function
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scroll
    }

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    // Close when clicking overlay
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // 7. CONTACT FORM SUBMISSION
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            if (!name || !email || !message) {
                formStatus.className = 'form-status error';
                formStatus.textContent = 'Please fill out all fields.';
                formStatus.style.display = 'block';
                return;
            }

            formStatus.className = 'form-status success';
            formStatus.textContent = 'Sending message...';
            formStatus.style.display = 'block';

            // Send post data
            const formData = new URLSearchParams();
            formData.append('name', name);
            formData.append('email', email);
            formData.append('message', message);

            fetch('/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData.toString()
            })
            .then(response => {
                if (response.ok) {
                    formStatus.className = 'form-status success';
                    formStatus.textContent = `Thank you, ${name}! Your message has been saved. You can see it in your collaborations.txt file!`;
                    contactForm.reset();
                } else {
                    formStatus.className = 'form-status error';
                    formStatus.textContent = 'Something went wrong. Please try again.';
                }
            })
            .catch(error => {
                // Fallback for static browser preview without running python server
                formStatus.className = 'form-status success';
                formStatus.textContent = `Thank you, ${name}! Your message has been captured (Mock Mode).`;
                contactForm.reset();
            });
        });
    }

    // 8. AI PARTICLES NEURAL NETWORK BACKGROUND
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let particleCount = 45;

        // Scale count based on screen width to optimize mobile performance
        if (window.innerWidth < 768) {
            particleCount = 20;
        }

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.35;
                this.vy = (Math.random() - 0.5) * 0.35;
                this.radius = Math.random() * 2 + 1;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                // Bounce boundaries
                if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
                if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(0, 229, 255, 0.25)';
                ctx.fill();
            }
        }

        function initParticles() {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        }
        initParticles();

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Draw lines between nearby particles
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();

                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(168, 85, 247, ${0.12 * (1 - dist / 120)})`;
                        ctx.lineWidth = 0.6;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateParticles);
        }
        animateParticles();
    }
});
