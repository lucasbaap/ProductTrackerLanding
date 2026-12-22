(function () {
  'use strict';

  var ORIGENS = ['reddit'];
  var CHAVE = 'origem';

  function guardada() {
    try { return sessionStorage.getItem(CHAVE); } catch (e) { return null; }
  }

  function guardar(valor) {
    try { sessionStorage.setItem(CHAVE, valor); } catch (e) { return; }
  }

  function doReferrer() {
    var host;
    try { host = new URL(document.referrer).hostname; } catch (e) { return null; }
    return /(^|\.)reddit\.com$|^com\.reddit\./.test(host) ? 'reddit' : null;
  }

  var parametro = (new URLSearchParams(location.search).get('de') || '').toLowerCase();
  var origem = [parametro, doReferrer(), guardada()].filter(function (valor) {
    return ORIGENS.indexOf(valor) !== -1;
  })[0];

  if (!origem) return;
  guardar(origem);

  document.querySelectorAll('a[href*="/MyProductTrackerBot"]').forEach(function (link) {
    var url = new URL(link.href);
    url.searchParams.set('start', origem);
    link.href = url.toString();
  });
})();
