import { motion } from 'framer-motion';
import {
  LuCheck, LuX, LuFileText, LuCalendarClock, LuMail, LuPhone, LuMapPin, LuGlobe,
  LuBadgeCheck, LuLock, LuSend, LuExternalLink, LuBookOpen, LuTarget, LuUsers,
} from 'react-icons/lu';
import {
  getCallStatus, CATALOGUE_FORM_URL, SECRETARIAT, specificObjectives, expectedResults, candidateProfiles, domains,
  exclusions, requiredDocuments, sheetContent, sheetFormat, validationSteps, scoringGrid,
  benefits, timeline, commitments,
} from './catalogueData';
import './Catalogue.scss';

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.45 },
};

const SectionHead = ({ tag, title, intro }) => (
  <motion.div className="catalogue__head" {...reveal}>
    {tag && <span className="catalogue__tag">{tag}</span>}
    <h2>{title}</h2>
    {intro && <p>{intro}</p>}
  </motion.div>
);

const statusLabels = {
  upcoming: { badge: 'Ouverture le 27 novembre 2026', cta: 'Candidatures ouvertes le 27 novembre 2026' },
  open: { badge: 'Candidatures ouvertes', cta: 'Déposer ma candidature' },
  closed: { badge: 'Appel clôturé', cta: 'Appel à candidatures clôturé' },
};

const Catalogue = () => {
  const status = getCallStatus();
  const labels = statusLabels[status];
  const canApply = status === 'open';

  // Le dépôt des candidatures se fait sur le formulaire Google officiel
  const applyButton = (className = '') => (canApply ? (
    <a
      href={CATALOGUE_FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`catalogue__cta ${className}`}
    >
      <LuSend aria-hidden /> {labels.cta} <LuExternalLink aria-hidden className="catalogue__cta-ext" />
      <span className="sr-only"> (nouvel onglet)</span>
    </a>
  ) : (
    <button type="button" className={`catalogue__cta ${className}`} disabled>
      <LuSend aria-hidden /> {labels.cta}
    </button>
  ));

  return (
    <div className="catalogue">
      {/* ── EN-TÊTE ─────────────────────────────────────────────────────── */}
      <section className="catalogue__hero">
        <motion.div className="catalogue__hero-inner" {...reveal}>
          <span className={`catalogue__status catalogue__status--${status}`}>{labels.badge}</span>
          <p className="catalogue__kicker">Appel à candidatures · Cameroun et diaspora</p>
          <h1>Catalogue national des acteurs de l'intelligence artificielle</h1>
          <p className="catalogue__lead">
            L'annuaire des experts et acteurs camerounais de l'IA. Appel ouvert aux experts, entreprises
            et organisations camerounais exerçant dans le domaine de l'IA, au Cameroun comme à l'étranger.
          </p>
          <ul className="catalogue__facts">
            <li><LuBadgeCheck aria-hidden /> Gratuit, sans frais de référencement</li>
            <li><LuGlobe aria-hidden /> Candidature exclusivement en ligne</li>
            <li><LuCalendarClock aria-hidden /> Clôture le 28 février 2027 à 23 h 59</li>
          </ul>
          <div className="catalogue__hero-actions">
            {applyButton()}
            <a href="#calendrier" className="catalogue__ghost">Voir le calendrier</a>
          </div>
          <p className="catalogue__publish">
            Publication lors des <strong>JCIA 2027</strong>, les 27 et 28 avril 2027 au Hilton Hôtel de Yaoundé.
          </p>
        </motion.div>
      </section>

      {/* ── CONTEXTE & OBJECTIFS ────────────────────────────────────────── */}
      <section className="catalogue__section">
        <SectionHead tag="Contexte" title="Rendre visible l'expertise camerounaise en IA" />
        <div className="catalogue__context">
          <motion.div className="catalogue__prose" {...reveal}>
            <p>
              L'intelligence artificielle s'impose comme un levier majeur de transformation des économies
              et des sociétés. Le Cameroun a pris sa place dans cette dynamique, avec l'adoption en
              juillet 2025 d'une <strong>Stratégie Nationale de l'Intelligence Artificielle</strong> à
              l'issue des Concertations Nationales sur l'IA (CONIA), et l'essor continu d'un écosystème
              national de startups, de laboratoires, de chercheurs et de talents.
            </p>
            <p>
              Pourtant, cette expertise demeure dispersée et peu visible. Des compétences de haut niveau,
              au Cameroun comme au sein de la diaspora, ne sont pas toujours identifiées par les
              institutions, les entreprises, les investisseurs, les médias ou les partenaires
              internationaux.
            </p>
            <p>
              Pour y répondre, <strong>Intelligence Artificielle Cameroun (IAC) – Cameroon Artificial
              Intelligence Policy Institute (CAIPI)</strong> lancent cet appel en vue de constituer
              l'annuaire de référence, structuré et régulièrement actualisé, des personnes et organisations
              camerounaises de l'IA. Chaque fiche présente le profil, les domaines d'expertise, les
              références et les moyens de contact du candidat retenu. L'annuaire sera publié en ligne et
              pourra être complété par une édition imprimée.
            </p>
          </motion.div>
          <motion.aside className="catalogue__goal" {...reveal}>
            <LuTarget aria-hidden />
            <h3>Objectif général</h3>
            <p>
              Identifier, référencer et valoriser l'expertise camerounaise en intelligence artificielle,
              au Cameroun et dans la diaspora, afin de la rendre visible et mobilisable au service du
              développement national et continental.
            </p>
          </motion.aside>
        </div>

        <motion.div className="catalogue__card" {...reveal}>
          <h3>Objectifs spécifiques</h3>
          <ul className="catalogue__checks catalogue__checks--cols">
            {specificObjectives.map((o) => <li key={o}><LuCheck aria-hidden /> {o}</li>)}
          </ul>
        </motion.div>

        <div className="catalogue__stats">
          {expectedResults.map((r, i) => (
            <motion.div key={r.label} className="catalogue__stat" {...reveal} transition={{ delay: i * 0.08 }}>
              <strong>{r.value}</strong>
              <span>{r.label}</span>
            </motion.div>
          ))}
        </div>
        <p className="catalogue__note">
          Résultats attendus : un annuaire numérique consultable, une couverture des principaux domaines
          de l'IA et des secteurs prioritaires de la Stratégie Nationale (reliant l'expertise technique
          et technologique avec celle des métiers des sciences humaines et sociales sur l'IA), et un
          mécanisme d'actualisation périodique des fiches.
        </p>
      </section>

      {/* ── ÉLIGIBILITÉ ─────────────────────────────────────────────────── */}
      <section className="catalogue__section catalogue__section--alt">
        <SectionHead
          tag="Éligibilité"
          title="Qui peut candidater ?"
          intro="L'appel s'adresse aux acteurs de l'intelligence artificielle de nationalité camerounaise, résidant au Cameroun ou à l'étranger."
        />
        <div className="catalogue__profiles">
          {candidateProfiles.map((p, i) => (
            <motion.article key={p.title} className="catalogue__profile" {...reveal} transition={{ delay: i * 0.08 }}>
              <span className="catalogue__icon"><p.icon aria-hidden /></span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <p className="catalogue__condition">{p.condition}</p>
            </motion.article>
          ))}
        </div>
        <p className="catalogue__women"><LuUsers aria-hidden /> Les candidatures féminines sont vivement encouragées.</p>

        <h3 className="catalogue__subtitle">Domaines d'expertise couverts</h3>
        <div className="catalogue__domains">
          {domains.map((d, i) => (
            <motion.div key={d.title} className="catalogue__domain" {...reveal} transition={{ delay: (i % 4) * 0.06 }}>
              <d.icon aria-hidden />
              <h4>{d.title}</h4>
              <p>{d.examples}</p>
            </motion.div>
          ))}
        </div>

        <motion.div className="catalogue__card catalogue__card--warn" {...reveal}>
          <h3>Exclusions</h3>
          <ul className="catalogue__checks catalogue__checks--x">
            {exclusions.map((e) => <li key={e}><LuX aria-hidden /> {e}</li>)}
          </ul>
        </motion.div>
      </section>

      {/* ── DOSSIER ─────────────────────────────────────────────────────── */}
      <section className="catalogue__section">
        <SectionHead
          tag="Dossier"
          title="Constituer votre dossier de candidature"
          intro="Toutes les pièces sont à transmettre exclusivement via le formulaire officiel en ligne (Google Forms)."
        />
        <div className="catalogue__dossier">
          <motion.div className="catalogue__card" {...reveal}>
            <h3><LuFileText aria-hidden /> Pièces à fournir</h3>
            <ul className="catalogue__checks">
              {requiredDocuments.map((d) => <li key={d}><LuCheck aria-hidden /> {d}</li>)}
            </ul>
          </motion.div>
          <motion.div className="catalogue__card" {...reveal}>
            <h3><LuBookOpen aria-hidden /> Contenu de la fiche de présentation</h3>
            <ul className="catalogue__checks">
              {sheetContent.map((d) => <li key={d}><LuCheck aria-hidden /> {d}</li>)}
            </ul>
            <div className="catalogue__format">
              <h4>Forme de la fiche</h4>
              <ul>{sheetFormat.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── VALIDATION ──────────────────────────────────────────────────── */}
      <section className="catalogue__section catalogue__section--alt">
        <SectionHead tag="Sélection" title="Processus de validation" />
        <ol className="catalogue__steps">
          {validationSteps.map((s, i) => (
            <motion.li key={s.title} {...reveal} transition={{ delay: i * 0.08 }}>
              <span className="catalogue__step-num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </motion.li>
          ))}
        </ol>

        <div className="catalogue__grading">
          <motion.div className="catalogue__card" {...reveal}>
            <h3>Grille d'évaluation</h3>
            <ul className="catalogue__grid">
              {scoringGrid.map((c) => (
                <li key={c.criterion}>
                  <div className="catalogue__grid-top">
                    <strong>{c.criterion}</strong>
                    <span>{c.weight} %</span>
                  </div>
                  <div className="catalogue__bar" aria-hidden><span style={{ width: `${c.weight / 35 * 100}%` }} /></div>
                  <p>{c.desc}</p>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div className="catalogue__governance" {...reveal}>
            <div className="catalogue__threshold">
              <strong>60 / 100</strong>
              <span>note minimale pour qu'un dossier soit validé, sous réserve des conditions d'éligibilité</span>
            </div>
            <h3>Gouvernance</h3>
            <p>
              La maîtrise d'œuvre de l'annuaire est assurée par IAC – CAIPI : secrétariat, réception et
              vérification des dossiers, validation des profils, constitution et publication de
              l'annuaire, gestion des demandes de modification ou de retrait.
            </p>
            <p>
              Un comité de validation composé d'experts indépendants (enseignants-chercheurs,
              professionnels du secteur, représentants d'institutions partenaires) examine les dossiers.
              Ses membres signent une déclaration d'absence de conflit d'intérêts. Il siège en jury
              présidé par l'un de ses membres : notation et vote par membre, à la majorité simple, la
              voix du président ou de la présidente étant prépondérante en cas d'égalité.
            </p>
            <p>
              Le Ministère des Postes et Télécommunications, tutelle de l'économie numérique, veille à la
              conformité des décisions. Les décisions sont motivées et peuvent faire l'objet d'un
              réexamen sur demande écrite du candidat.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── AVANTAGES ───────────────────────────────────────────────────── */}
      <section className="catalogue__section">
        <SectionHead tag="Avantages" title="Pourquoi être référencé ?" />
        <div className="catalogue__benefits">
          {benefits.map((b, i) => (
            <motion.div key={b} className="catalogue__benefit" {...reveal} transition={{ delay: i * 0.06 }}>
              <LuBadgeCheck aria-hidden />
              <p>{b}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CALENDRIER ──────────────────────────────────────────────────── */}
      <section className="catalogue__section catalogue__section--alt" id="calendrier">
        <SectionHead tag="Chronogramme" title="Calendrier de l'appel" />
        <ol className="catalogue__timeline">
          {timeline.map((t, i) => (
            <motion.li key={t.label} className={t.highlight ? 'is-highlight' : ''} {...reveal} transition={{ delay: i * 0.06 }}>
              <time>{t.date}</time>
              <p>{t.label}</p>
            </motion.li>
          ))}
        </ol>
        <p className="catalogue__note catalogue__note--center">
          Le calendrier peut être ajusté par les organisateurs ; toute modification sera publiée sur le
          site officiel. Un dispositif d'actualisation permettra ensuite aux experts de mettre à jour leur fiche.
        </p>
      </section>

      {/* ── DISPOSITIONS ────────────────────────────────────────────────── */}
      <section className="catalogue__section">
        <SectionHead tag="Dispositions" title="Données personnelles et engagements" />
        <div className="catalogue__dossier">
          <motion.div className="catalogue__card" {...reveal}>
            <h3><LuLock aria-hidden /> Protection des données personnelles</h3>
            <p>
              Les données collectées sont traitées conformément à la législation camerounaise en vigueur,
              aux seules fins de la constitution, de la publication et de l'actualisation de l'annuaire.
              Seules les informations expressément autorisées par le candidat sont publiées. Les pièces
              d'identité servent uniquement à vérifier la nationalité et ne sont jamais publiées.
            </p>
            <p>
              Chaque candidat dispose d'un droit d'accès, de rectification et de suppression de ses
              données, y compris de retrait de sa fiche à tout moment, à exercer auprès de{' '}
              {SECRETARIAT.dataEmails.map((m, i) => (
                <span key={m}>{i > 0 && ' ou '}<a href={`mailto:${m}`}>{m}</a></span>
              ))}.
            </p>
          </motion.div>
          <motion.div className="catalogue__card" {...reveal}>
            <h3><LuBadgeCheck aria-hidden /> Engagements des candidats</h3>
            <ul className="catalogue__checks">
              {commitments.map((c) => <li key={c}><LuCheck aria-hidden /> {c}</li>)}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* ── CANDIDATER & CONTACT ────────────────────────────────────────── */}
      <section className="catalogue__apply">
        <motion.div className="catalogue__apply-inner" {...reveal}>
          <h2>Candidater</h2>
          <p>
            Le dossier complet doit être transmis via le{' '}
            <a href={CATALOGUE_FORM_URL} target="_blank" rel="noopener noreferrer">formulaire officiel en ligne</a>
            {' '}au plus tard le{' '}
            <strong>28 février 2027 à 23 h 59</strong>. Aucun dossier transmis par courriel, sur support
            physique ou hors délai ne sera examiné.
          </p>
          {applyButton("catalogue__cta--light")}

          <div className="catalogue__contact">
            <h3>Secrétariat de l'annuaire — IAC / CAIPI</h3>
            <p><LuMapPin aria-hidden /> {SECRETARIAT.address}</p>
            <p><LuPhone aria-hidden /> {SECRETARIAT.phones.join(' / ')}</p>
            <p>
              <LuMail aria-hidden />
              {SECRETARIAT.emails.map((m, i) => (
                <span key={m}>{i > 0 && ' ou '}<a href={`mailto:${m}`}>{m}</a></span>
              ))}
            </p>
            <p>
              <LuGlobe aria-hidden />
              {SECRETARIAT.sites.map((s, i) => (
                <span key={s}>{i > 0 && ' ou '}<a href={`https://${s}`} target="_blank" rel="noopener noreferrer">{s}</a></span>
              ))}
            </p>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default Catalogue;
