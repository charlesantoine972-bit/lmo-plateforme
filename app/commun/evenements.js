// Événements : une seule source de données, écrite par le portail, lue par le site.
// Démonstration : les données vivent dans le stockage du navigateur (même adresse pour le site et le portail).
// Plus tard : la même interface (lire, ecrire, ecouter) parlera au serveur, sans changer les pages.
window.LMO_EV = (() => {
  const CLE = 'lmo.evenements.v2';   // v2 : données de départ du portail complet
  const CLE_JOUR = 'lmo.aujourdhui.v1';

  // Données de départ : les événements publics du site officiel, plus les trois événements inventés du portail.
  const DEPART = [
    { id: 'ag', titre: 'Assemblée générale 2027', date: '2027-01-20', heure: '18 h 30', lieu: 'Toulouse', resume: 'Bilan de l’année et vote des orientations 2027.', publie: true },
    { id: 'jd', titre: 'Job dating — La Mêlée Ouverte', date: '2027-02-12', heure: '14 h – 18 h', lieu: 'Maison des associations, Toulouse', resume: 'Rencontres entre entreprises membres et jeunes en recherche d’apprentissage ou de stage. Entretiens de 10 minutes.', publie: true },
    { id: 'ts', titre: 'Tournoi solidaire', date: '2027-03-14', heure: '10 h – 17 h', lieu: 'Toulouse', resume: 'Tournoi sportif au profit des actions d’insertion.', publie: false },
    { id: 'ev-2026-09-24', titre: 'La rentrée économique de La Mêlée Ouverte', date: '2026-09-24', lieu: '', resume: 'Ça y est, c’est la rentrée à La Mêlée Ouverte !…', publie: true },
    { id: 'ev-2026-06-17', titre: 'La Mêlée Au Green', date: '2026-06-17', lieu: '', resume: 'Rendez-vous sur le green pour la dernière soirée de la saison ……', publie: true },
    { id: 'ev-2026-05-21', titre: 'Le flair des décideurs', date: '2026-05-21', lieu: '', resume: 'Une soirée originale aux côtés du club ABCD pour suivre son flair….', publie: true },
    { id: 'ev-2026-04-16', titre: 'Au Cœur De L’Olympe', date: '2026-04-16', lieu: '', resume: 'Une soirée inspirée des dieux de l’Olympe pour partager un moment convivial….', publie: true },
    { id: 'ev-2026-03-19', titre: 'Soirée Meta Business', date: '2026-03-19', lieu: '', resume: 'Une soirée conviviale chez Optique Pérignon ou vous avez pu immortaliser le moment avec le photobooth…', publie: true },
    { id: 'ev-2026-02-19', titre: 'Soirée chez BMW Motorrad', date: '2026-02-19', lieu: '', resume: '2ᵉ édition de nos soirées chez nos partenaires… et quelle soirée….', publie: true }
  ];

  const copie = l => l.map(e => ({ ...e }));
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  function lire() {
    try {
      const t = localStorage.getItem(CLE);
      if (t) { const v = JSON.parse(t); if (Array.isArray(v)) return v.filter(e => e && typeof e.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(e.date)); }
    } catch (e) {}
    return copie(DEPART);
  }
  function ecrire(liste) {
    try { localStorage.setItem(CLE, JSON.stringify(liste)); return true; } catch (e) { return false; }
  }
  function reinitialiser() {
    try { localStorage.removeItem(CLE); localStorage.removeItem(CLE_JOUR); } catch (e) {}
  }

  // Date du jour : la vraie, sauf si la démonstration en impose une autre.
  function aujourdhui() {
    try { const j = localStorage.getItem(CLE_JOUR); if (j) return j; } catch (e) {}
    return iso(new Date());
  }
  function fixerAujourdhui(j) {
    try { j ? localStorage.setItem(CLE_JOUR, j) : localStorage.removeItem(CLE_JOUR); } catch (e) {}
  }
  const jourSimule = () => { try { return !!localStorage.getItem(CLE_JOUR); } catch (e) { return false; } };

  // Bascule automatique : à venir / aujourd'hui / passé.
  function statut(ev, jour = aujourdhui()) {
    return ev.date > jour ? 'a-venir' : ev.date === jour ? 'aujourdhui' : 'passe';
  }
  const LIBELLE = { 'a-venir': 'À venir', aujourdhui: 'Aujourd’hui', passe: 'Passé' };

  // Le prochain événement publié (aujourd'hui compris).
  function prochain(liste = lire(), jour = aujourdhui()) {
    return liste.filter(e => e.publie && e.date >= jour).sort((a, b) => a.date.localeCompare(b.date))[0] || null;
  }
  // Ce que le site affiche : les événements publiés, du plus récent au plus ancien.
  function publies(liste = lire()) {
    return liste.filter(e => e.publie).sort((a, b) => b.date.localeCompare(a.date));
  }

  const enDate = s => { const [a, m, j] = s.split('-').map(Number); return new Date(a, m - 1, j); };
  const dateLongue = s => enDate(s).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  // Format de l'encart du site officiel : « Jeudi 19 Novembre ».
  const dateEncart = s => enDate(s).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })
    .replace(/(^|\s)(\p{L})/gu, (x, a, b) => a + b.toUpperCase());

  // Prévenir une page quand une autre page (ou une autre fenêtre) a écrit.
  function ecouter(fn) {
    window.addEventListener('storage', e => { if (e.key === null || e.key === CLE || e.key === CLE_JOUR) fn(); });
  }

  // Texte venant des données : toujours échappé avant d'entrer dans du HTML.
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  return { lire, ecrire, reinitialiser, aujourdhui, fixerAujourdhui, jourSimule, statut, LIBELLE, prochain, publies, dateLongue, dateEncart, ecouter, esc };
})();
