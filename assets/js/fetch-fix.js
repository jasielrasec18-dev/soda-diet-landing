/*
 * Correção do erro:
 * "DataCloneError: Failed to execute 'postMessage' on 'Window': Request object could not be cloned."
 *
 * O <model-viewer> (FileLoader do three.js) chama fetch(new Request(url, ...)).
 * Alguns ambientes de preview (iframes que repassam o fetch via postMessage) não conseguem
 * clonar um objeto Request, e os modelos .glb não carregam.
 * Este ajuste converte o Request em (url, opções simples) antes de chamar o fetch real.
 * Em um navegador comum o comportamento é o mesmo.
 */
(function () {
    var nativeFetch = window.fetch;
    if (!nativeFetch) return;

    window.fetch = function (input, init) {
        if (typeof Request !== 'undefined' && input instanceof Request) {
            var headers = {};
            input.headers.forEach(function (value, key) { headers[key] = value; });

            var plainInit = {
                method: input.method,
                headers: headers,
                credentials: input.credentials,
                mode: input.mode,
                cache: input.cache,
                redirect: input.redirect
            };

            if (init) {
                for (var k in init) {
                    if (k !== 'signal') plainInit[k] = init[k];
                }
            }
            return nativeFetch.call(window, input.url, plainInit);
        }
        return nativeFetch.call(window, input, init);
    };
})();
