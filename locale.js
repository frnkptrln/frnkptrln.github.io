(() => {
    const here = new URL(location.href);
    const requested = here.searchParams.get("lang");
    const alternate = [...document.querySelectorAll('link[rel="alternate"][hreflang]')]
        .find(link => link.hreflang === requested);
    if (alternate && requested !== document.documentElement.lang) {
        const target = new URL(alternate.href);
        here.searchParams.delete("lang");
        target.search = here.search;
        target.hash = here.hash;
        location.replace(target.href);
        return;
    }

    const switches = document.querySelectorAll("a[data-language-switch]");
    function linkToSection(hash) {
        for (const link of switches) {
            const target = new URL(link.href);
            target.hash = hash;
            link.href = target.href;
        }
    }
    function visibleSection() {
        if (window.scrollY < 80) return location.hash;
        const target = location.hash && document.getElementById(location.hash.slice(1));
        if (target) {
            const box = target.getBoundingClientRect();
            if (box.bottom > 0 && box.top < window.innerHeight * 0.7) return location.hash;
        }
        const sections = [...document.querySelectorAll("main section[id], main article[id]")];
        const current = sections.filter(section => section.getBoundingClientRect().top <= 100).pop();
        return current ? "#" + current.id : location.hash;
    }
    // Studies and legal sections can be read far below the language switch.
    // Keep the last reading location when focus or a scroll returns to the header.
    const readingSections = [...document.querySelectorAll(".study[id], .legal-page > section[id]")];
    let lastReading = location.hash;
    function rememberReading() {
        if (!readingSections.length || window.scrollY < 80) return;
        const line = Math.min(140, window.innerHeight * 0.25);
        const explicit = location.hash && document.getElementById(location.hash.slice(1));
        if (explicit) {
            const box = explicit.getBoundingClientRect();
            if (box.top >= 0 && box.top <= line) {
                lastReading = location.hash;
                return;
            }
        }
        const current = readingSections.find(section => {
            const box = section.getBoundingClientRect();
            return box.top <= line && box.bottom > line;
        });
        if (current) lastReading = "#" + current.id;
    }
    function refreshSwitches() {
        if (readingSections.length) {
            rememberReading();
            linkToSection(lastReading || location.hash);
        } else {
            linkToSection(visibleSection());
        }
    }
    if (readingSections.length) {
        let settling;
        window.addEventListener("scroll", () => {
            clearTimeout(settling);
            settling = setTimeout(refreshSwitches, 120);
        }, {passive: true});
        document.addEventListener("focusin", event => {
            const section = event.target.closest(".study[id], .legal-page > section[id]");
            if (section) {
                lastReading = "#" + section.id;
                linkToSection(lastReading);
            }
        });
    }
    window.addEventListener("hashchange", () => {
        lastReading = location.hash;
        linkToSection(lastReading);
    });
    for (const link of switches) {
        link.addEventListener("focus", refreshSwitches);
        link.addEventListener("pointerdown", refreshSwitches);
    }
    linkToSection(location.hash);
})();
