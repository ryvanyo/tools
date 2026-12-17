(() => {
    const ac = 'appendChild',
        ap = 'append',
        ael = 'addEventListener',
        cl = 'classList',
        ct = c.creatree,
        ctn = 'createTextNode',
        fc = 'firstChild',
        ib = 'insertBefore',
        ih = 'innerHTML',
        lm = c.loading_msg,
        mm = c.modal_msg,
        pn = 'parentNode',
        pd = 'preventDefault',
        ps = c.parentSel,
        qs = 'querySelector',
        qsa = 'querySelectorAll',
        sa = 'setAttribute',
        sp = 'stopPropagation',
        ss = sessionStorage,
        tc = 'textContent',
        uc = 'updateConfig';

    let frontend_js = document.querySelector('script.frontend_js').innerHTML,
        pre = ct('pre', { class: 'demo' }, [frontend_js]);
    document.body[ac](pre);
})();