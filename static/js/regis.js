

// ========== FORM SUBMISSION ANIMATION ==========
if (form) {
    form.addEventListener('submit', function() {
        const submitBtn = this.querySelector('.submit-btn');
        if (submitBtn) {
            submitBtn.style.pointerEvents = 'none';
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Загрузка...';
            submitBtn.style.opacity = '0.7';
            
            // Reset after timeout if something goes wrong
            setTimeout(() => {
                submitBtn.style.pointerEvents = 'auto';
                submitBtn.textContent = originalText;
                submitBtn.style.opacity = '1';
            }, 5000);
        }
    });
}

// ========== KEYBOARD SHORTCUTS ==========
document.addEventListener('keydown', (e) => {
    // Enter to submit
    if (e.key === 'Enter' && e.ctrlKey) {
        const form = document.querySelector('.auth-form');
        if (form) {
            form.submit();
        }
    }
    
    // Tab focus management
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ========== INPUT AUTOCOMPLETE STYLING ==========
const style = document.createElement('style');
style.textContent = `
    input:-webkit-autofill {
        -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.8) inset !important;
        -webkit-text-fill-color: #f1f5f9 !important;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideOutDown {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(20px);
        }
    }
`;
document.head.appendChild(style);

// ========== PAGE INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    console.log('Login page loaded');
    addPasswordToggle();
    initRememberMe();
    initSocialButtons();
});
