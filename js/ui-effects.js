
/* =====================================================
   ECO SORT AI - HIEU UNG GIAO DIEN
   ===================================================== */

(() => {

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    if (reducedMotion.matches) return;

    if (!('IntersectionObserver' in window)) return;

    const animated = new WeakSet();

    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const element = entry.target;

                if (animated.has(element)) return;

                animated.add(element);

                element.classList.add('eco-reveal');

                element.addEventListener(
                    'animationend',
                    () => {
                        element.classList.remove('eco-reveal');
                    },
                    { once: true }
                );

                observer.unobserve(element);

            });
        },
        {
            threshold: 0.05
        }
    );


    function observeElements() {

        const elements = document.querySelectorAll(
            '.view > .panel, ' +
            '.view > .two-col > .panel, ' +
            '.view > .submodule > .panel, ' +
            '.view > .section-title, ' +
            '.eco-module-card, ' +
            '.waste-overview'
        );

        elements.forEach(element => {

            if (!animated.has(element)) {

                observer.observe(element);
            }
        });
    }


    if (document.readyState === 'loading') {

        document.addEventListener(
            'DOMContentLoaded',
            observeElements,
            { once: true }
        );

    } else {

        observeElements();
    }


    window.addEventListener(
        'hashchange',
        observeElements
    );

})();
