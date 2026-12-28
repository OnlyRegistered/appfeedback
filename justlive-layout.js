/* Compact navigation on small screens; full sidebar on desktop. */
(() => {
    const sidebar = document.querySelector('.sidebar');
    const toggle = sidebar?.querySelector('.jl-nav-toggle');
    const links = sidebar?.querySelector('.jl-nav-links');
    if (!sidebar || !toggle || !links) return;

    const mobile = window.matchMedia('(max-width: 820px)');
    const setOpen = (open) => {
        sidebar.classList.toggle('jl-nav-open', open);
        toggle.setAttribute('aria-expanded', String(open));
    };

    toggle.addEventListener('click', () =>
        setOpen(toggle.getAttribute('aria-expanded') !== 'true'));

    links.addEventListener('click', (event) => {
        const link = event.target.closest('a[href^="#"]');
        if (!mobile.matches || !link) return;
        const target = document.getElementById(link.hash.slice(1));
        if (!target) return;
        setOpen(false);
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({preventScroll: true});
    });

    sidebar.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && mobile.matches &&
            toggle.getAttribute('aria-expanded') === 'true') {
            setOpen(false);
            toggle.focus();
        }
    });
    setOpen(false);
    sidebar.classList.add('jl-nav-ready');
})();
