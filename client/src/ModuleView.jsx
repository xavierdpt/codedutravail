import { useEffect, useState } from 'react';
import HeuresSupCalculator from './calculators/HeuresSupCalculator.jsx';
import RttCalculator from './calculators/RttCalculator.jsx';
import CongesCalculator from './calculators/CongesCalculator.jsx';
import ArretMaladieCalculator from './calculators/ArretMaladieCalculator.jsx';
import situationComponents from './situations/index.js';
import { moduleUrl } from './api.js';

const calculators = {
  'heures-supplementaires': HeuresSupCalculator,
  rtt: RttCalculator,
  conges: CongesCalculator,
  'arret-maladie': ArretMaladieCalculator,
};

// "L3121-27" -> "L. 3121-27", comme dans le texte du Code.
export function formatRef(ref) {
  return ref.replace(/^([A-Z])(\d)/, '$1. $2');
}

// Un article est soit un texte (article du Code, libellé déduit de sa référence),
// soit { label, text } pour une autre source, par exemple une convention collective.
function articleLabel(id, article) {
  return typeof article === 'object' && article?.label ? article.label : formatRef(id);
}

function articleText(article) {
  return typeof article === 'object' ? article.text : article;
}

// Libellé court pour les pastilles : « Syntec 1999, ch. 2 art. 3 » plutôt que le libellé complet.
function shortLabel(label) {
  return label.replace('Syntec, accord du 22 juin 1999', 'Syntec 1999').replace(/\s*\([^)]*\)$/, '');
}

function Ref({ id, label }) {
  return (
    <a href={`#art-${id}`} className="ref" title={label} onClick={(e) => openArticle(e, id)}>
      {shortLabel(label)}
    </a>
  );
}

// Points signalés : les sources (Code, convention collective, accords) divergent ou se contredisent.
const KINDS = {
  difference: { badge: 'Différence', title: 'La convention collective prévoit une autre règle que le Code du travail.' },
  contradiction: { badge: 'Contradiction', title: 'Deux textes applicables ne disent pas la même chose.' },
};

function KindBadge({ kind }) {
  const k = KINDS[kind];
  if (!k) return null;
  return (
    <span className={`badge badge-${kind}`} title={k.title}>
      {k.badge}
    </span>
  );
}

// Ouvre et fait défiler jusqu'à l'article, sans changer le hash de navigation.
function openArticle(event, id) {
  event.preventDefault();
  const el = document.getElementById(`art-${id}`);
  if (!el) return;
  el.open = true;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function scrollToPoint(event, anchor, block = 'center') {
  event.preventDefault();
  document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block });
}

// Titre court d'un point signalé : sa première phrase si elle est brève (« Jours fériés. »), sinon le début du texte.
function headline(text) {
  const first = text.match(/^[^.]{3,90}\./);
  if (first) return first[0].slice(0, -1);
  return text.length > 90 ? `${text.slice(0, 88).trimEnd()}…` : text;
}

// Les textes cités, groupés par source, dans l'ordre de première citation.
function ReferenceTexts({ refs, articles, labelOf }) {
  const entries = [...new Set(refs)].map((ref) => [ref, articles[ref]]);
  return (
    <section className="module-section" id="textes">
      <h2>Textes de référence</h2>
      {[
        { title: 'Code du travail', entries: entries.filter(([, a]) => typeof a !== 'object') },
        { title: 'Convention collective Syntec', entries: entries.filter(([, a]) => typeof a === 'object') },
      ]
        .filter((group) => group.entries.length > 0)
        .map((group) => (
          <div key={group.title} className="articles-group">
            <h3>{group.title}</h3>
            <div className="articles">
              {group.entries.map(([ref, article]) => (
                <details key={ref} id={`art-${ref}`} className="article">
                  <summary>{typeof article === 'object' ? labelOf(ref) : `Article ${labelOf(ref)}`}</summary>
                  <div className="article-body">
                    {articleText(article)
                      .split('\n')
                      .map((line, i) => (line ? <p key={i}>{line}</p> : null))}
                  </div>
                </details>
              ))}
            </div>
          </div>
        ))}
    </section>
  );
}

function Refs({ refs, labelOf }) {
  return (
    <div className="refs">
      {refs.map((r) => (
        <Ref key={r} id={r} label={labelOf(r)} />
      ))}
    </div>
  );
}

function Toc({ items }) {
  return (
    <nav className="toc" aria-label="Sommaire du module">
      <p className="toc-title">Sommaire</p>
      <ol>
        {items.map((t) => (
          <li key={t.id}>
            <a href={`#${t.id}`} onClick={(e) => scrollToPoint(e, t.id, 'start')}>
              {t.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Tabs({ mod, tab }) {
  const tabs = [
    { id: 'fiche', title: 'Fiche', href: `#/${mod.id}` },
    { id: 'faq', title: 'Questions fréquentes', count: mod.faq?.length, href: `#/${mod.id}/faq` },
    { id: 'situations', title: 'Situations', count: mod.situations?.length, href: `#/${mod.id}/situations` },
  ];
  return (
    <nav className="tabs" aria-label="Onglets du module">
      {tabs.map((t) => (
        <a key={t.id} href={t.href} className={t.id === tab ? 'active' : undefined} aria-current={t.id === tab ? 'page' : undefined}>
          {t.title}
          {t.count ? <span className="tab-count">{t.count}</span> : null}
        </a>
      ))}
    </nav>
  );
}

function Faq({ mod, labelOf }) {
  if (!mod.faq?.length) return <p className="loading">Aucune question pour ce module.</p>;
  return (
    <>
      <p className="faq-intro">
        Chaque réponse s'appuie sur les articles cités, du Code du travail et de la convention Syntec. Quand les deux
        textes ne disent pas la même chose, la réponse le signale.
      </p>
      {mod.faq.map((item, i) => (
        <section key={item.question} id={`faq-${i}`} className={item.kind ? `module-section faq-item faq-${item.kind}` : 'module-section faq-item'}>
          {item.kind && <KindBadge kind={item.kind} />}
          <h2>{item.question}</h2>
          {item.answer.split('\n').map((line, li) => (line ? <p key={li}>{line}</p> : null))}
          <Refs refs={item.refs} labelOf={labelOf} />
        </section>
      ))}
    </>
  );
}

// Situations fréquentes : chacune a son propre composant interactif, puis les règles qui s'y appliquent.
function Situations({ mod, labelOf }) {
  if (!mod.situations?.length) return <p className="loading">Aucune situation pour ce module.</p>;
  return (
    <>
      <p className="faq-intro">
        Des cas fréquents, à faire varier : réglez les paramètres de chaque situation, faites avancer le temps quand c'est
        possible, et lisez sous chacune les règles qui s'appliquent, avec leurs différences et contradictions.
      </p>
      {mod.situations.map((situation) => {
        const Component = situationComponents[situation.component];
        return (
          <section key={situation.id} id={`situation-${situation.id}`} className="module-section situation">
            <h2>{situation.title}</h2>
            <p className="situation-summary">{situation.summary}</p>
            {Component ? <Component /> : <p className="error">Situation indisponible.</p>}
            <h3>Ce que disent les textes</h3>
            <ul className="points">
              {situation.points.map((p) => (
                <li key={p.text} className={p.kind ? `point point-${p.kind}` : 'point'}>
                  {p.kind && <KindBadge kind={p.kind} />}
                  <p>{p.text}</p>
                  <Refs refs={p.refs} labelOf={labelOf} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}

export default function ModuleView({ id, tab = 'fiche' }) {
  const [mod, setMod] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(moduleUrl(id))
      .then((res) => {
        if (!res.ok) throw new Error(res.status === 404 ? 'Module introuvable.' : res.statusText);
        return res.json();
      })
      .then(setMod)
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) return <p className="error">{error}</p>;
  if (!mod) return <p className="loading">Chargement…</p>;

  const Calculator = calculators[mod.calculator];
  const labelOf = (ref) => articleLabel(ref, mod.articles[ref]);
  const flagged = mod.sections.flatMap((section, si) =>
    section.points
      .map((point, pi) => ({ point, section, anchor: `point-${si}-${pi}` }))
      .filter(({ point }) => KINDS[point.kind])
  );
  const count = (kind) => flagged.filter(({ point }) => point.kind === kind).length;

  const faq = mod.faq ?? [];
  const situations = mod.situations ?? [];
  const toc =
    tab === 'faq'
      ? [
          ...faq.map((item, i) => ({ id: `faq-${i}`, title: item.question })),
          { id: 'textes', title: 'Textes de référence' },
        ]
      : tab === 'situations'
        ? [
            ...situations.map((s) => ({ id: `situation-${s.id}`, title: s.title })),
            { id: 'textes', title: 'Textes de référence' },
          ]
        : [
          ...(flagged.length ? [{ id: 'flagged', title: 'Différences et contradictions' }] : []),
          ...mod.sections.map((section, si) => ({ id: `sec-${si}`, title: section.title })),
          ...(Calculator ? [{ id: 'calculator', title: 'Calculateur' }] : []),
          { id: 'textes', title: 'Textes de référence' },
        ];
  const cited =
    tab === 'faq'
      ? faq.flatMap((item) => item.refs)
      : tab === 'situations'
        ? situations.flatMap((s) => s.points.flatMap((p) => p.refs))
        : mod.sections.flatMap((section) => [
          ...(section.facts ?? []).map((f) => f.ref),
          ...section.points.flatMap((p) => p.refs),
        ]);

  return (
    <div className="module-layout">
      <Toc items={toc} />

      <article className="module">
        <header className="module-header">
          <h1>{mod.title}</h1>
          <p className="lead">{mod.summary}</p>
          <Tabs mod={mod} tab={tab} />
        </header>

        {tab === 'faq' ? (
          <Faq mod={mod} labelOf={labelOf} />
        ) : tab === 'situations' ? (
          <Situations mod={mod} labelOf={labelOf} />
        ) : (
          <>
            {flagged.length > 0 && (
              <aside className="flagged" id="flagged">
                <h2>
                  Différences et contradictions
                  <span className="flagged-counts">
                    {count('difference') > 0 && <KindBadge kind="difference" />} {count('difference') || ''}
                    {count('contradiction') > 0 && (
                      <>
                        {' '}
                        <KindBadge kind="contradiction" /> {count('contradiction')}
                      </>
                    )}
                  </span>
                </h2>
                <p className="flagged-intro">
                  Points où la convention collective ne suit pas le Code du travail, ou où deux textes se contredisent.
                </p>
                <ul>
                  {flagged.map(({ point, section, anchor }, i) => (
                    <li key={anchor}>
                      {(i === 0 || flagged[i - 1].section !== section) && (
                        <span className="flagged-section">{section.title}</span>
                      )}
                      <KindBadge kind={point.kind} />
                      <a href={`#${anchor}`} onClick={(e) => scrollToPoint(e, anchor)}>
                        {headline(point.text)}
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>
            )}

            {mod.sections.map((section, si) => (
              <section key={section.title} id={`sec-${si}`} className="module-section">
                <h2>{section.title}</h2>
                {section.facts && (
                  <div className="facts">
                    {section.facts.map((f) => (
                      <div key={f.label} className="fact">
                        <strong>{f.value}</strong>
                        <span>{f.label}</span>
                        <Ref id={f.ref} label={labelOf(f.ref)} />
                      </div>
                    ))}
                  </div>
                )}
                <ul className="points">
                  {section.points.map((p, pi) => (
                    <li key={p.text} id={`point-${si}-${pi}`} className={p.kind ? `point point-${p.kind}` : 'point'}>
                      {p.kind && <KindBadge kind={p.kind} />}
                      <p>{p.text}</p>
                      <Refs refs={p.refs} labelOf={labelOf} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            {Calculator && (
              <section className="module-section calculator" id="calculator">
                <h2>Calculateur</h2>
                <Calculator />
              </section>
            )}
          </>
        )}

        <ReferenceTexts refs={cited} articles={mod.articles} labelOf={labelOf} />
      </article>
    </div>
  );
}
