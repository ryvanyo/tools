((w) => {
    const d = document,
        ael = 'addEventListener',
        ac = 'appendChild',
        ce = 'createElement',
        cl = 'classList',
        ctn = 'createTextNode',
        ga = 'getAttribute',
        pd = 'preventDefault',
        qs = 'querySelector',
        qsa = 'querySelectorAll',
        re = 'remove',
        sa = 'setAttribute';

    w.c = {};

    /**
     * Crea un arbol de elementos HTML
     * @param {String} tag
     * @param {Object} attr
     * @param {Array} children
     * @returns HTMLElement
     */
    c.creatree = (tag, attr = {}, children = []) => {
        const elem = d[ce](tag);
        // asignar atributos
        for (const k in attr) {
            if (attr.hasOwnProperty(k)) {
                elem[sa](k, attr[k]);
            }
        }
        // asignar hijos
        children.forEach(child => {
            if (child == null) return;

            if (typeof child === 'string') {
                elem[ac](d[ctn](child));
            } else {
                elem[ac](child);
            }
        });

        return elem;
    };

    // c.defPath = (obj, path) => {
    //     try {
    //         return eval(`obj?.${path}`) !== undefined; // Evalúa la ruta con optional chaining
    //     } catch {
    //         return false;
    //     }
    // };
    /**
     * verifica si una ruta (path) dentro de un objeto (obj) está definida
     * @param {Object} obj 
     * @param {String} path 
     * @returns Boolean
     */
    c.defPath = (obj, path) =>
        path.split('.').reduce(
            (o, k) => o?.[k],
            obj
        ) !== undefined;

    /**
     * Crea un menu contextual
     * @param {items} config exp: { 'opcion1': function(){}, 'opcion2': function(){} } 
     * @param {config} config Objeto de configuración para el componente comp_contextmenu devuelto
     * @returns Object instanvcia de comp_contextmenu
     */
    c.createContextMenu = (menu_items, config = {}) => {
        return comp_contextmenu.prototype.create(menu_items, config);
    };

    /**
     * Implementación de parent(selector)
     * @param {HTMLElement} element - El elemento hijo.
     * @param {string} selector - El selector para filtrar el padre.
     * @returns {HTMLElement|null} - El elemento padre que coincide, o null si no se encuentra.
     */
    c.parentSel = (elem, selector) => {
        if (!elem || !selector) {
            return null; // Validar argumentos
        }

        // Obtener el elemento padre
        const parent = elem.parentElement;

        // Verificar si el padre coincide con el selector
        if (parent != null) {
            if (parent.matches(selector)) {
                return parent;
            } else {
                return c.parentSel(parent, selector); // Llamada recursiva al padre
            }
        }

        return null; // Retornar null si no coincide
    };

    c.object2css = (obj) => {
        let st = '';
        for (const k in obj) {
            if (Object.prototype.hasOwnProperty.call(obj, k)) {
                const value = obj[k];
                if (typeof value === 'object') {
                    st += `${k} {${c.object2css(value)}}`;
                } else {
                    st += `${k} : ${value};`;
                }
            }
        }
        return st;
    };

    /**
     * Crea una URL utilizando la base proporcionada y sus parámetros GET definidos por el objeto params.
     *
     * @constant
     * @type {URL}
     * @param {string} baseURL - La URL base que se utilizará para crear la nueva instancia de URL.
     * @param {Object} params - Los parámetros que se agregarán a la URL.
     */
    c.createURL = (base_url, params) => {
        const url = new URL(base_url);
        Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));
        return url.toString();
    }

    const lightbox_events = (lb) => {
        lb[ael]('click', (e) => {
            if (e.target === lb) {
                if (lb[qs]('.transparent')) return;
                c.loading_msg(false);
            }
        });
        document[ael]('keydown', (e) => {
            if (e.key === 'Escape') {
                if (lb[qs]('.transparent')) return;
                if (lb.style.display != 'none') {
                    c.loading_msg(false);
                }
            }
        });
    };
    /**
     * Muestra un mensaje con un loader animado
     * @param {Boolean} flag Bandera de control para ocultar o mostrar el mensaje de carga
     * @param {string} msg mensaje para mostrar debajo del loader animado
     */
    c.loading_msg = (flag, msg = '') => {
        const ct = c.creatree;
        let lb = d[qs]('.lightbox'),
            lb_child = ct('div', { 'class': 'btn btn-icon btn_icon_top transparent' }, [msg]);
        if (lb == null) {
            lb = ct('div', { 'class': 'lightbox' }, [lb_child]);
            d.body[ac](lb);
            lightbox_events(lb);
        } else {
            lb.innerHTML = '';
            lb[ac](lb_child);
            lb[qs]('.transparent').innerText = msg;
        }

        lb.style.display = (flag) ? 'flex' : 'none';
        if (!flag) {
            document.body.style.overflow = 'auto';
        }
    };

    /**
     * Muestra un cuadro de diálogo modal
     * @param {Object} content 
     */
    c.modal_msg = (content) => {
        const ct = c.creatree;
        let lb = d[qs]('.lightbox');
        if (lb == null) {
            lb = ct('div', { 'class': 'lightbox' });
            d.body[ac](lb);
            lightbox_events(lb);
        } else {
            lb.innerHTML = '';
        }
        lb[ac](content);
        lb.style.display = 'flex';
        lb.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'start' });

        // si hay problemas con el scrollbar del body considerar la siguiente linea
        document.body.style.overflow = 'hidden';
    };

    c.temblar = (elem) => {
        elem[cl].remove('temblar');
        void elem.offsetWidth;
        elem[cl].add('temblar');
    }

    c.UUID = 1;
    c.uuid = (use_crypto = true) => {
        if (use_crypto && crypto.randomUUID) return crypto.randomUUID();
        return 'rand-' + Math.floor(Math.random() * 1000) + '-' + c.UUID++;
    };

    c.update_title = (title, h1 = undefined) => {
        document.title = title;
        if (h1) {
            h1.innerText = title;
        }
    };
})(window);