document.addEventListener('DOMContentLoaded', function() {
    // Navigation elements
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    const mobileToggle = document.getElementById('mobileToggle');
    const sidebar = document.getElementById('sidebar');
    
    // Project filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.projet-card');
    
    // Initialize navigation
    initNavigation();
    initMobileMenu();
    initProjectFiltering();
    
    // Navigation functionality - Fixed
    function initNavigation() {
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetSection = this.getAttribute('data-section');
                console.log('Navigating to:', targetSection); // Debug log
                navigateToSection(targetSection);
                
                // Close mobile menu if open
                if (window.innerWidth <= 768) {
                    sidebar.classList.remove('mobile-open');
                }
            });
        });
        
        // Set initial active section
        showSection('accueil');
    }
    
    // Mobile menu functionality
    function initMobileMenu() {
        mobileToggle.addEventListener('click', function() {
            sidebar.classList.toggle('mobile-open');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (window.innerWidth <= 768 && 
                !sidebar.contains(e.target) && 
                sidebar.classList.contains('mobile-open')) {
                sidebar.classList.remove('mobile-open');
            }
        });
        
        // Close menu on window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                sidebar.classList.remove('mobile-open');
            }
        });
    }
    
    // Project filtering functionality
    function initProjectFiltering() {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const category = this.getAttribute('data-category');
                
                // Update active filter button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Filter projects
                filterProjects(category);
            });
        });
    }
    
    // Show specific section - Fixed
    function showSection(sectionId) {
        console.log('Showing section:', sectionId); // Debug log
        
        // Hide all sections
        sections.forEach(section => {
            section.classList.remove('active');
            section.style.display = 'none';
        });
        
        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            targetSection.style.display = 'block';
            console.log('Section found and shown:', sectionId); // Debug log
        } else {
            console.error('Section not found:', sectionId); // Debug log
        }
        
        // Update active navigation link
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === sectionId) {
                link.classList.add('active');
                console.log('Nav link activated:', sectionId); // Debug log
            }
        });
        
        // Scroll to top of section
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // Navigate to section (global function) - Fixed
    window.navigateToSection = function(sectionId) {
        console.log('Global navigate called for:', sectionId); // Debug log
        showSection(sectionId);
    };
    
    // Filter projects by category
    function filterProjects(category) {
        projectCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            
            if (category === 'all' || cardCategory === category) {
                card.classList.remove('hidden');
                card.style.display = 'block';
                // Add animation
                card.style.animation = 'none';
                setTimeout(() => {
                    card.style.animation = 'fadeIn 0.5s ease-in-out';
                }, 10);
            } else {
                card.classList.add('hidden');
                card.style.display = 'none';
            }
        });
    }
    
    // CV Download functionality
    window.downloadCV = function() {
        // Create a blob with CV placeholder content
        const cvContent = `
ALEXANDRE PINGUIN
Spécialiste Cybersécurité & Réseaux

CONTACT
Téléphone: +33 6 XX XX XX XX
Email: contact@monportfolio.fr
Localisation: Paris, France
LinkedIn: https://www.linkedin.com/in/alexandre-pinguin-071b4531a

COMPÉTENCES
• Analyse de Vulnérabilités - Tests de pénétration, audit de sécurité
• Administration Réseaux - Configuration routeurs/switchs, VLAN, TCP/IP
• Sécurité des Systèmes - Durcissement serveurs, gestion des accès
• Développement Sécurisé - Code review, sécurisation applications web

FORMATION
2023-2025: Master Cybersécurité - École d'Ingénieurs
2021-2023: BTS SIO Option SISR - Lycée Technique
2023: Certification CISSP - ISC²

PROJETS
• Audit de Sécurité Web - Analyse vulnérabilités e-commerce
• Infrastructure DMZ - Segmentation réseau entreprise
• Script Automatisation - Outils Python monitoring sécurité
• Sécurisation VoIP - Protection infrastructure téléphonique IP
        `;
        
        const blob = new Blob([cvContent], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'CV_Alexandre_Pinguin_Cybersecurite.txt';
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        
        // Show feedback
        showNotification('CV téléchargé avec succès!', 'success');
    };
    
    // Switch to English version
    window.switchToEnglish = function() {
        showNotification('Version anglaise en cours de développement...', 'info');
    };
    
    // Show notification
    function showNotification(message, type) {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notif => notif.remove());
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 16px 24px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
            max-width: 300px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;
        
        // Set background color based on type
        switch(type) {
            case 'success':
                notification.style.backgroundColor = 'var(--color-success)';
                break;
            case 'error':
                notification.style.backgroundColor = 'var(--color-error)';
                break;
            case 'info':
                notification.style.backgroundColor = 'var(--color-info)';
                break;
            default:
                notification.style.backgroundColor = 'var(--color-primary)';
        }
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-in forwards';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 3000);
        
        // Add click to dismiss
        notification.addEventListener('click', () => {
            notification.style.animation = 'slideOut 0.3s ease-in forwards';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        });
    }
    
    // Add notification animations to document
    const notificationStyles = document.createElement('style');
    notificationStyles.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        .notification {
            cursor: pointer;
            transition: transform 0.2s ease;
        }
        
        .notification:hover {
            transform: translateY(-2px);
        }
    `;
    document.head.appendChild(notificationStyles);
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.6s ease-out forwards';
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll('.competence-card, .timeline-item, .projet-card, .contact-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
    
    // Add smooth hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('.competence-card, .projet-card, .contact-item, .btn');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
    
    // Keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // Press 'Escape' to close mobile menu
        if (e.key === 'Escape' && sidebar.classList.contains('mobile-open')) {
            sidebar.classList.remove('mobile-open');
        }
        
        // Press number keys to navigate sections (1-5)
        const keyNumber = parseInt(e.key);
        if (keyNumber >= 1 && keyNumber <= 5) {
            const sectionMap = {
                1: 'accueil',
                2: 'profil', 
                3: 'parcours',
                4: 'projets',
                5: 'contact'
            };
            navigateToSection(sectionMap[keyNumber]);
        }
    });
    
    // Enhanced project card interactions
    projectCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            const description = this.querySelector('p').textContent;
            const category = this.querySelector('.projet-category').textContent;
            
            showProjectModal(title, description, category);
        });
        
        // Add keyboard support for project cards
        card.setAttribute('tabindex', '0');
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
    
    // Project modal functionality
    function showProjectModal(title, description, category) {
        // Create modal backdrop
        const backdrop = document.createElement('div');
        backdrop.className = 'modal-backdrop';
        backdrop.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            z-index: 10001;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease-out;
        `;
        
        // Create modal content
        const modal = document.createElement('div');
        modal.className = 'project-modal';
        modal.style.cssText = `
            background: var(--color-surface);
            border-radius: 12px;
            padding: 32px;
            max-width: 500px;
            margin: 20px;
            border: 1px solid var(--color-card-border);
            animation: slideInUp 0.3s ease-out;
        `;
        
        modal.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px;">
                <h3 style="color: var(--color-text); font-size: 1.5rem; margin: 0;">${title}</h3>
                <button class="close-modal" style="background: none; border: none; font-size: 1.5rem; color: var(--color-text-secondary); cursor: pointer; padding: 4px;">×</button>
            </div>
            <div style="margin-bottom: 16px;">
                <span style="background: var(--color-primary); color: white; padding: 4px 12px; border-radius: 20px; font-size: 0.875rem;">${category}</span>
            </div>
            <p style="color: var(--color-text-secondary); line-height: 1.6; margin: 0;">${description}</p>
        `;
        
        backdrop.appendChild(modal);
        document.body.appendChild(backdrop);
        
        // Add modal animations
        const modalStyles = document.createElement('style');
        modalStyles.textContent = `
            @keyframes slideInUp {
                from {
                    transform: translateY(50px);
                    opacity: 0;
                }
                to {
                    transform: translateY(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(modalStyles);
        
        // Close modal functionality
        function closeModal() {
            backdrop.style.animation = 'fadeOut 0.3s ease-in forwards';
            modal.style.animation = 'slideOut 0.3s ease-in forwards';
            setTimeout(() => {
                if (backdrop.parentNode) {
                    backdrop.remove();
                    modalStyles.remove();
                }
            }, 300);
        }
        
        // Close on backdrop click
        backdrop.addEventListener('click', function(e) {
            if (e.target === backdrop) {
                closeModal();
            }
        });
        
        // Close on button click
        modal.querySelector('.close-modal').addEventListener('click', closeModal);
        
        // Close on escape key
        const escapeHandler = function(e) {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);
        
        // Focus management
        modal.querySelector('.close-modal').focus();
    }
    
    // Performance optimization: Debounced resize handler
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function() {
            // Handle responsive adjustments here if needed
            if (window.innerWidth > 768 && sidebar.classList.contains('mobile-open')) {
                sidebar.classList.remove('mobile-open');
            }
        }, 250);
    });
    
    // Initialize tooltips for interactive elements
    const tooltipElements = document.querySelectorAll('[title]');
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function(e) {
            const tooltip = document.createElement('div');
            tooltip.className = 'custom-tooltip';
            tooltip.textContent = this.getAttribute('title');
            tooltip.style.cssText = `
                position: absolute;
                background: var(--color-slate-900);
                color: white;
                padding: 8px 12px;
                border-radius: 4px;
                font-size: 12px;
                white-space: nowrap;
                z-index: 10002;
                pointer-events: none;
                animation: fadeIn 0.2s ease-out;
            `;
            
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 8 + 'px';
            
            this.addEventListener('mouseleave', function() {
                if (tooltip.parentNode) {
                    tooltip.remove();
                }
            }, { once: true });
        });
    });
    
    console.log('Portfolio cybersécurité initialisé avec succès! 🔒');
    console.log('Sections disponibles:', Array.from(sections).map(s => s.id));
});