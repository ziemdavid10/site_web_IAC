import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LuX, LuChevronLeft, LuChevronRight, LuArrowRight, LuExpand } from 'react-icons/lu';
import { mediaGallery } from '../../data/mediaGallery';
import './HomeGallery.scss';

// Galerie photo de l'accueil : toutes les photos en mosaïque + visionneuse plein écran.
const HomeGallery = () => {
  const [index, setIndex] = useState(null);
  const total = mediaGallery.length;
  const isOpen = index !== null;

  const close = useCallback(() => setIndex(null), []);
  const go = useCallback((step) => setIndex((i) => (i + step + total) % total), [total]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen, close, go]);

  const current = isOpen ? mediaGallery[index] : null;

  return (
    <section className="home-gallery" aria-labelledby="home-gallery-title">
      <motion.div
        className="home-gallery__header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="home-gallery__tag">Galerie photo</span>
        <h2 id="home-gallery-title" className="section-title">L'IAC en images</h2>
        <p>
          Conférences, partenariats, rencontres institutionnelles et présences médiatiques :
          {' '}{total} moments forts de la communauté IA au Cameroun.
        </p>
      </motion.div>

      <div className="home-gallery__grid">
        {mediaGallery.map((item, i) => (
          <motion.button
            type="button"
            key={item.img}
            className="home-gallery__item"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -40px 0px' }}
            transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
            onClick={() => setIndex(i)}
            aria-label={`Agrandir la photo : ${item.title}`}
          >
            <img src={item.img} alt={item.title} loading="lazy" decoding="async" />
            <span className="home-gallery__overlay">
              <span className="home-gallery__cat">{item.category}</span>
              <span className="home-gallery__title">{item.title}</span>
              <LuExpand className="home-gallery__zoom" aria-hidden />
            </span>
          </motion.button>
        ))}
      </div>

      <div className="home-gallery__more">
        <Link to="/actualites" className="home-gallery__link">
          Toutes nos actualités <LuArrowRight aria-hidden />
        </Link>
      </div>

      {createPortal(
        <AnimatePresence>
          {current && (
            <motion.div
              className="home-gallery-viewer"
              role="dialog"
              aria-modal="true"
              aria-label={current.title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
            >
              <button type="button" className="home-gallery-viewer__close" onClick={close} aria-label="Fermer" autoFocus>
                <LuX aria-hidden />
              </button>
              <button
                type="button"
                className="home-gallery-viewer__nav home-gallery-viewer__nav--prev"
                onClick={(e) => { e.stopPropagation(); go(-1); }}
                aria-label="Photo précédente"
              >
                <LuChevronLeft aria-hidden />
              </button>

              <figure className="home-gallery-viewer__figure" onClick={(e) => e.stopPropagation()}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.img}
                    src={current.img}
                    alt={current.title}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  />
                </AnimatePresence>
                <figcaption>
                  <span>{current.category}</span>
                  <strong>{current.title}</strong>
                  <em>{index + 1} / {total}</em>
                </figcaption>
              </figure>

              <button
                type="button"
                className="home-gallery-viewer__nav home-gallery-viewer__nav--next"
                onClick={(e) => { e.stopPropagation(); go(1); }}
                aria-label="Photo suivante"
              >
                <LuChevronRight aria-hidden />
              </button>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  );
};

export default HomeGallery;
