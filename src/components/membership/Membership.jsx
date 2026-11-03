import { LuBuilding2 as BuildingIcon, LuUser as PersonIcon, LuStar, LuCheck } from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { WHATSAPP_COMMUNITY_URL, COMMUNITY_CTA_LABEL } from '../../config/site';
import './Membership.scss';

const plans = [
  {
    name: 'Communauté IA Cameroun',
    price: 'Gratuit',
    period: 'Groupe WhatsApp ouvert à tous',
    icon: PersonIcon,
    color: '#00d2ff',
    audience: 'Étudiants, chercheurs, professionnels, entrepreneurs',
    benefits: [
      'Échanges avec les passionnés et experts de l\'IA au Cameroun',
      'Actualités de l\'IAC et de l\'écosystème IA en temps réel',
      'Annonces des événements, conférences et JCIA',
      'Informations sur les formations, stages et appels à projets',
      'Partage de ressources et d\'opportunités entre membres',
    ],
    cta: COMMUNITY_CTA_LABEL,
    action: 'community',
  },
  {
    name: 'Membre Entreprise',
    price: 'Sur devis',
    period: 'Partenariat annuel',
    icon: BuildingIcon,
    color: '#312783',
    featured: true,
    audience: 'PME, grandes entreprises, institutions publiques',
    benefits: [
      'Tout ce qu\'offre la communauté IA Cameroun',
      'Visibilité sur le site et les supports IAC',
      'Accès prioritaire aux talents et stagiaires IAC',
      'Participation aux comités de pilotage stratégiques',
      'Co-organisation d\'événements et de formations',
      'Accompagnement personnalisé à la transformation IA',
      'Représentation dans les délégations internationales',
      'Rapport annuel d\'impact et de visibilité',
    ],
    cta: 'Nous Contacter',
    action: 'partner',
  },
];

// Plan entreprise → formulaire de partenariat (le plan individuel est un lien WhatsApp)
const scrollToPartnership = () => {
  document.getElementById('partenariat')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const Membership = () => (
  <section className="membership-section">
    <motion.div
      className="membership-section__header"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <span className="membership-tag">Rejoignez-nous</span>
      <h2 className="section-title" style={{ color: 'white' }}>{COMMUNITY_CTA_LABEL}</h2>
      <p>Intégrez le premier réseau national dédié à l'Intelligence Artificielle au Cameroun.</p>
    </motion.div>

    <div className="membership-cards">
      {plans.map((plan, i) => (
        <motion.div
          key={i}
          className={`membership-card ${plan.featured ? 'featured' : ''}`}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15 }}
          whileHover={{ y: -8 }}
          style={{ '--plan-color': plan.color }}
        >
          {plan.featured && <div className="membership-card__badge"><LuStar aria-hidden /> Recommandé</div>}

          <div className="membership-card__header">
            <div className="plan-icon"><plan.icon size={48} aria-hidden /></div>
            <h3>{plan.name}</h3>
            <div className="price">
              <strong>{plan.price}</strong>
              <span>{plan.period}</span>
            </div>
            <p className="audience">{plan.audience}</p>
          </div>

          <div className="membership-card__body">
            <ul>
              {plan.benefits.map((b, j) => (
                <li key={j}>
                  <span className="check"><LuCheck aria-hidden /></span> {b}
                </li>
              ))}
            </ul>

            {plan.action === 'community' ? (
              <a href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noopener noreferrer" className="btn-join">
                <FaWhatsapp aria-hidden /> {plan.cta}
              </a>
            ) : (
              <button type="button" className="btn-join" onClick={scrollToPartnership}>
                {plan.cta}
              </button>
            )}

            {i === 0 && (
              <p className="footer-note">
                Accès libre et gratuit via WhatsApp.<br />
                Contact : <strong>699 089 937</strong> | contact@iacameroun.com
              </p>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Membership;
