// Mobile Navbar Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Close mobile menu when clicking a link
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
}

// Modal functions
function openModal(title, body) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').textContent = body;
    const modal = document.getElementById('detail-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeModal() {
    const modal = document.getElementById('detail-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Close modal on backdrop click
const detailModal = document.getElementById('detail-modal');
if (detailModal) {
    detailModal.addEventListener('click', (e) => {
        if (e.target.id === 'detail-modal') {
            closeModal();
        }
    });
}

// Tentang Kami Tabs
const aboutTabButtons = document.querySelectorAll('.about-tab-btn');
const aboutTabPanels = document.querySelectorAll('.about-tab-panel');

if (aboutTabButtons.length > 0 && aboutTabPanels.length > 0) {
    const activateAboutTab = (tabName) => {
        aboutTabButtons.forEach((btn) => {
            const isActive = btn.dataset.tab === tabName;
            btn.classList.toggle('bg-[#F59E0B]', isActive);
            btn.classList.toggle('text-[#1B2B44]', isActive);
            btn.classList.toggle('bg-[#1B2B44]', !isActive);
            btn.classList.toggle('text-[#F59E0B]', !isActive);
            btn.classList.toggle('hover:bg-[#233756]', !isActive);
        });

        aboutTabPanels.forEach((panel) => {
            panel.classList.toggle('hidden', panel.id !== `tab-${tabName}`);
        });
    };

    aboutTabButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            activateAboutTab(btn.dataset.tab);
        });
    });

    const params = new URLSearchParams(window.location.search);
    const requestedTab = params.get('tab');
    if (requestedTab && document.getElementById(`tab-${requestedTab}`)) {
        activateAboutTab(requestedTab);
    }
}
