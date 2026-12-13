import { useEffect, useState } from 'react';
import ModuleView from './ModuleView.jsx';
import { modulesUrl } from './api.js';

// Navigation simple par hash, sans dépendance de routage :
// #/module-id pour la fiche, #/module-id/faq pour les questions fréquentes, #/module-id/situations pour les situations.
const TABS = ['faq', 'situations'];

function currentRoute() {
  const [id, tab] = window.location.hash.replace(/^#\/?/, '').split('/');
  return { moduleId: id || null, tab: TABS.includes(tab) ? tab : 'fiche' };
}

export default function App() {
  const [modules, setModules] = useState(null);
  const [error, setError] = useState(null);
  const [{ moduleId, tab }, setRoute] = useState(currentRoute);

  useEffect(() => {
    fetch(modulesUrl)
      .then((res) => {
        if (!res.ok) throw new Error(res.statusText);
        return res.json();
      })
      .then(setModules)
      .catch(() => setError('Impossible de charger les modules.'));
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(currentRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <>
      <header className="site-header">
        <div className="site-header-inner">
          <a href="#/" className="brand">
            <span className="brand-mark" aria-hidden="true">
              §
            </span>
            <span className="brand-text">
              <span className="brand-name">Code du travail</span>
              <span className="brand-sub">Durée du travail, repos et congés</span>
            </span>
          </a>
          {modules && (
            <nav className="module-nav" aria-label="Modules">
              {modules.map((m) => (
                <a
                  key={m.id}
                  href={`#/${m.id}`}
                  className={m.id === moduleId ? 'active' : undefined}
                  aria-current={m.id === moduleId ? 'page' : undefined}
                >
                  {m.title}
                </a>
              ))}
            </nav>
          )}
        </div>
      </header>

      <main className="site-main">
        <aside className="ai-notice" role="note" aria-label="Avertissement">
          <span className="ai-notice-badge">IA</span>
          <p>
            <strong>Contenu généré par intelligence artificielle, sans relecture juridique.</strong> Les synthèses, les
            calculateurs et la reproduction des textes cités ont été produits par une IA et n'ont été validés par aucun
            juriste. Ils peuvent contenir des erreurs, des omissions ou des interprétations inexactes. Vérifiez toujours
            les textes officiels (Légifrance, convention collective Syntec) avant de vous y fier.
          </p>
        </aside>
        {error && <p className="error">{error}</p>}
        {!error && !modules && <p className="loading">Chargement…</p>}
        {modules && moduleId && <ModuleView key={moduleId} id={moduleId} tab={tab} />}
        {modules && !moduleId && (
          <div className="home">
            <section className="hero">
              <h1>Durée du travail, repos et congés</h1>
              <p className="lead">
                Les règles essentielles du Code du travail et de la convention collective Syntec, avec les textes
                sources, des calculateurs, et les différences entre les textes mises en évidence.
              </p>
            </section>
            <div className="cards">
              {modules.map((m, i) => (
                <a key={m.id} href={`#/${m.id}`} className="card">
                  <span className="card-index">{String(i + 1).padStart(2, '0')}</span>
                  <h2>{m.title}</h2>
                  <p>{m.summary}</p>
                  <span className="card-cta">Ouvrir le module →</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="site-footer">
        <p>
          Informations générales tirées du Code du travail et de la convention collective Syntec (IDCC 1486). Votre
          contrat ou un accord d'entreprise peut prévoir des règles différentes, souvent plus favorables. Contenu
          généré par IA, non vérifié : ce site ne remplace pas un conseil juridique.
        </p>
      </footer>
    </>
  );
}
