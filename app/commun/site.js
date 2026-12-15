// Mise en page du site : ordre des blocs, blocs masqués, textes modifiés. Écrite par le portail (espace « Site »), lue par le site.
// Rien d'enregistré = la page telle qu'elle est, identique au site officiel.
// Les blocs et les textes modifiables sont repérés dans la page du site elle-même : data-bloc, data-nom, data-champ, data-libelle.
window.LMO_SITE = (() => {
  const CLE = 'lmo.site.v1';
  const vide = () => ({ ordre: [], masques: [], textes: {} });

  function lire() {
    try {
      const v = JSON.parse(localStorage.getItem(CLE) || 'null');
      if (v && typeof v === 'object') return {
        ordre: Array.isArray(v.ordre) ? [...new Set(v.ordre.filter(x => typeof x === 'string'))] : [],
        masques: Array.isArray(v.masques) ? [...new Set(v.masques.filter(x => typeof x === 'string'))] : [],
        textes: v.textes && typeof v.textes === 'object' ? Object.fromEntries(Object.entries(v.textes).filter(([, t]) => typeof t === 'string')) : {}
      };
    } catch (e) {}
    return vide();
  }
  function ecrire(r) {
    try { localStorage.setItem(CLE, JSON.stringify(r)); return true; } catch (e) { return false; }
  }
  function reinitialiser() {
    try { localStorage.removeItem(CLE); return true; } catch (e) { return false; }
  }
  function ecouter(fn) {
    window.addEventListener('storage', e => { if (e.key === null || e.key === CLE) fn(); });
  }

  // Ordre complet : celui enregistré, puis les blocs qu'il ne connaît pas, dans l'ordre de la page.
  function ordreComplet(r, ids) {
    return [...r.ordre.filter(id => ids.includes(id)), ...ids.filter(id => !r.ordre.includes(id))];
  }

  // Applique la mise en page à un document (la page du site). Les textes d'origine sont gardés dans data-origine.
  function appliquer(doc = document) {
    const r = lire();
    const blocs = [...doc.querySelectorAll('[data-bloc]')];
    if (!blocs.length) return;
    const parent = blocs[0].parentNode;
    if (!parent.dataset.ordreOrigine) parent.dataset.ordreOrigine = blocs.map(b => b.dataset.bloc).join(' ');
    const origine = parent.dataset.ordreOrigine.split(' ');
    const parId = Object.fromEntries(blocs.map(b => [b.dataset.bloc, b]));
    // Déplacer un bloc recharge ce qu'il contient (la vidéo du bandeau) :
    const voulu = ordreComplet(r, origine).filter(id => parId[id]);
    // On ne déplace que les blocs mal placés : un bloc déjà juste après le bon voisin ne bouge pas.
    const blocAvant = el => { let p = el.previousElementSibling; while (p && !p.dataset.bloc) p = p.previousElementSibling; return p; };
    let prec = null;
    for (const id of voulu) {
      const el = parId[id];
      if (blocAvant(el) !== prec) parent.insertBefore(el, prec ? prec.nextSibling : parent.querySelector('[data-bloc]'));
      prec = el;
    }
    for (const b of blocs) b.hidden = r.masques.includes(b.dataset.bloc);
    for (const el of doc.querySelectorAll('[data-champ]')) {
      if (!('origine' in el.dataset)) el.dataset.origine = el.textContent;
      const t = r.textes[el.dataset.champ];
      el.textContent = t != null && t.trim() !== '' ? t : el.dataset.origine;
    }
  }

  return { lire, ecrire, reinitialiser, ecouter, ordreComplet, appliquer };
})();
