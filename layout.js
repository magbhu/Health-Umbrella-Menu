document.addEventListener("DOMContentLoaded", function() {
    
    // Load Header and Navbar concurrently
    Promise.all([
        fetch('header.html').then(response => response.text()),
        fetch('navbar.html').then(response => response.text())
    ]).then(([headerData, navbarData]) => {
        
        // 1. Inject Header
        const headerElement = document.getElementById('main-header');
        if (headerElement) headerElement.innerHTML = headerData;

        // 2. Inject Navbar
        const sidebarContainer = document.getElementById('sidebar-container');
        if (sidebarContainer) sidebarContainer.innerHTML = navbarData;
        
        // 3. Initialize responsiveness after HTML is injected
        initializeResponsiveMenu();
    })
    .catch(error => console.error('Error loading components:', error));

    function initializeResponsiveMenu() {
        const menuBtn = document.getElementById('mobile-menu-btn');
        const sidebar = document.querySelector('.sidebar'); 
        const contentArea = document.querySelector('.content-area');

        // Toggle Sidebar on Mobile
        if (menuBtn && sidebar) {
            menuBtn.addEventListener('click', function(e) {
                e.stopPropagation(); // Prevent immediate closing
                sidebar.classList.toggle('open');
            });
        }

        // Close sidebar when clicking main content area (UX improvement)
        if (contentArea && sidebar) {
            contentArea.addEventListener('click', function() {
                if (window.innerWidth <= 768 && sidebar.classList.contains('open')) {
                    sidebar.classList.remove('open');
                }
            });
        }

        // Highlight Active Link
        const currentPath = window.location.href;
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            if (link.href === currentPath) {
                link.classList.add('active');
            }
        });
    }
});