document.addEventListener('DOMContentLoaded', function () {
    // Dynamic Copyright Year
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', function () {
            navLinks.classList.toggle('active');
        });

        navLinks.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navLinks.classList.remove('active');
            });
        });
    }

    // Screenshot Tabs Switching
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    tabBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const targetId = this.getAttribute('data-tab');

            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            this.classList.add('active');
            const targetPane = document.getElementById(targetId);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(function (item) {
        const questionBtn = item.querySelector('.faq-question');
        questionBtn.addEventListener('click', function () {
            const isOpen = item.classList.contains('open');
            faqItems.forEach(i => i.classList.remove('open'));
            if (!isOpen) {
                item.classList.add('open');
            }
        });
    });

    // WhatsApp Order / Demo Form
    const inquiryForm = document.getElementById('inquiryForm');
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const school = document.getElementById('schoolName').value.trim();
            const person = document.getElementById('contactPerson').value.trim();
            const phone = document.getElementById('phoneNumber').value.trim();
            const city = document.getElementById('cityName').value.trim();
            const plan = document.getElementById('selectedPlan').value;
            const notes = document.getElementById('notes').value.trim();
            const feedback = document.getElementById('formFeedback');

            const message =
                `*New School Software Inquiry (India) - EXCELLENT COMPUTER*\n\n` +
                `*School Name:* ${school}\n` +
                `*Contact Person:* ${person}\n` +
                `*Phone:* ${phone}\n` +
                `*City & State:* ${city || 'India'}\n` +
                `*Selected Plan:* ${plan}\n` +
                `*Notes/Changes:* ${notes || 'Requesting 1 Month Free Demo'}`;

            const whatsappUrl = `https://wa.me/918880017773?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');

            if (feedback) {
                feedback.textContent = 'Opening WhatsApp to send your inquiry to EXCELLENT COMPUTER (888-001-7773)...';
            }
        });
    }
});

// Auto-select pricing plan when clicking pricing buttons
function selectPlan(planValue) {
    const selectEl = document.getElementById('selectedPlan');
    if (selectEl) {
        selectEl.value = planValue;
    }
}
