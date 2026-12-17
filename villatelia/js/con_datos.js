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

    // funcion para copiar al portapapeles
    async function copiarTexto(texto) {
        let msg = null;
        try {
            await navigator.clipboard.writeText(texto);
            msg = ct('div', { class: 'success' }, ["¡Texto copiado con éxito!"]);
        } catch (error) {
            console.error("Error al copiar el texto: ", error);
            msg = ct('div', { class: 'error' }, ["Error al copiar el texto: " + error.toString()]);
        }
        document.body.appendChild(msg);
    }

    copiarTexto(document[qs]('.redacted_description').innerHTML);
})();