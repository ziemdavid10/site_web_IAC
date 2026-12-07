import { useState } from 'react';
import {
  LuCamera as CameraIcon,
  LuEarth as PublicIcon,
  LuEuro as EuroIcon,
  LuGlobe as GlobeIcon,
  LuGraduationCap as GraduationIcon,
  LuHandshake as HandshakeIcon,
  LuNewspaper as NewsIcon,
  LuTv as TvIcon,
  LuX,
} from 'react-icons/lu';
import { motion, AnimatePresence } from 'framer-motion';

import { mediaGallery } from '../../data/mediaGallery';
import './News.scss';

const categories = ['Tous', 'Médias', 'Événements', 'Partenariats', 'Académique', 'International', 'Gouvernance', 'Innovation', 'Interne'];

const newsHighlights = [
  {
    icon: HandshakeIcon,
    title: 'Accord de collaboration stratégique avec GAIGI',
    desc: 'Le 9 juillet 2026 à Genève, en marge du sommet mondial AI for Good de l\'UIT, le CAIPI et le Geneva AI Governance Institute (GAIGI) ont signé un accord de collaboration stratégique sur la gouvernance de l\'IA.',
    date: 'Juillet 2026',
    category: 'Partenariats',
  },
  {
    icon: TvIcon,
    title: 'Passage sur Canal 2 & CRTV',
    desc: 'Le Dr Fred NGABA et les membres de l\'IAC ont été interviewés par les grandes chaînes nationales pour présenter la vision de l\'IA au Cameroun.',
    date: '2024',
    category: 'Médias',
  },
  {
    icon: GlobeIcon,
    title: 'Assemblée GAIN à Riyad',
    desc: 'L\'IAC représente le Cameroun à l\'Assemblée Générale du Global AI Network (GAIN) à Riyad, Arabie Saoudite, renforçant les liens avec l\'écosystème IA mondial.',
    date: '2024',
    category: 'International',
  },
  {
    icon: EuroIcon,
    title: 'Partenariat avec l\'Union Européenne',
    desc: 'Signature d\'un accord de coopération avec l\'Union Européenne pour le développement de l\'IA éthique et responsable en Afrique centrale.',
    date: '2024',
    category: 'Partenariats',
  },
  {
    icon: PublicIcon,
    title: 'Évaluation nationale IA',
    desc: 'Participation à la réunion d\'évaluation de la préparation du Cameroun à l\'adoption de l\'IA, en présence des ministères et institutions publiques.',
    date: '2024',
    category: 'Gouvernance',
  },
  {
    icon: HandshakeIcon,
    title: 'Visite du PNUD',
    desc: 'Une délégation du Programme des Nations Unies pour le Développement visite les locaux de l\'IAC pour explorer des synergies sur l\'innovation locale.',
    date: '2024',
    category: 'Partenariats',
  },
  {
    icon: GraduationIcon,
    title: 'Conférences universitaires',
    desc: 'L\'IAC intervient dans les grandes universités camerounaises (Université de Douala, Université Catholique, IRIC) pour sensibiliser les étudiants à l\'IA.',
    date: '2024',
    category: 'Académique',
  },
];

const News = () => {
  const [activeFilter, setActiveFilter] = useState('Tous');
  const [lightbox, setLightbox] = useState(null);
  const [activeTab, setActiveTab] = useState('gallery');

  const filtered = activeFilter === 'Tous'
    ? mediaGallery
    : mediaGallery.filter(m => m.category === activeFilter);

  return (
    <section className="news-section" id="news">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="news__tag">Actualités & Médias</span>
        <h2>L'IAC en Action</h2>
        <p>Retrouvez nos dernières activités, partenariats et présences médiatiques.</p>

        <div className="news-tabs">
          <button className={activeTab === 'gallery' ? 'active' : ''} onClick={() => setActiveTab('gallery')}>
            <CameraIcon size={17} aria-hidden /> Galerie Photo
          </button>
          <button className={activeTab === 'highlights' ? 'active' : ''} onClick={() => setActiveTab('highlights')}>
            <NewsIcon size={17} aria-hidden /> Faits Marquants
          </button>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {activeTab === 'gallery' && (
          <motion.div key="gallery" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="gallery-filters">
              {categories.map(cat => (
                <button
                  key={cat}
                  className={activeFilter === cat ? 'active' : ''}
                  onClick={() => setActiveFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <motion.div className="photo-grid" layout>
              <AnimatePresence>
                {filtered.map((item, i) => (
                  <motion.div
                    key={item.img}
                    className="photo-card"
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: i * 0.03 }}
                    onClick={() => setLightbox(item)}
                  >
                    <img src={item.img} alt={item.title} loading="lazy" />
                    <div className="photo-card__overlay">
                      <span className="photo-card__cat">{item.category}</span>
                      <p>{item.title}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}

        {activeTab === 'highlights' && (
          <motion.div
            key="highlights"
            className="news-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {newsHighlights.map((item, i) => (
              <motion.div
                className="news-card"
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -5 }}
              >
                <div className="news-card__icon"><item.icon size={40} aria-hidden /></div>
                <div className="news-content">
                  <span className="news-cat">{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <span className="news-date">{item.date}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="lightbox__content"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={e => e.stopPropagation()}
            >
              <button className="lightbox__close" onClick={() => setLightbox(null)} aria-label="Fermer"><LuX aria-hidden /></button>
              <img src={lightbox.img} alt={lightbox.title} />
              <div className="lightbox__info">
                <span>{lightbox.category}</span>
                <p>{lightbox.title}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default News;
