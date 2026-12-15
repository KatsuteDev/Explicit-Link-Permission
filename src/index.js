// Copyright (C) 2026 Katsute <https://github.com/Katsute>

(() => {
    let allowed = false;

    const keycode = "Backquote"

    window.addEventListener("keydown", e => { if(e.isTrusted && e.code === keycode) allowed = true; }, true);
    window.addEventListener("keyup",   e => { if(e.isTrusted && e.code === keycode) allowed = false; }, true);
    window.addEventListener("blur", () => allowed = false);

    const open = window.open;

    window.open = function(...args){
        return allowed ? open.apply(this, args) : null;
    };

    const onClick = e => {
        if(allowed) return;

        const link = e.composedPath()[0].closest?.("a[href], area[href]");
        const href = link?.getAttribute("href");

        if(!href || href.startsWith("#") || href.startsWith("javascript:")) return;

        e.preventDefault();
        e.stopImmediatePropagation();
    };

    window.addEventListener("click", onClick, true);
    window.addEventListener("auxclick", onClick, true);
})();