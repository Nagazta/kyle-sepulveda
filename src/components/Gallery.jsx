import { useState } from 'react';
import Modal from './Modal';
import styles from './Gallery.module.css';
import modalStyles from './Modal.module.css';

export default function Gallery({ title, images }) {
  const [index, setIndex] = useState(null);
  const move = delta => setIndex(i => (i + delta + images.length) % images.length);
  const navigate = event => {
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  };

  return (
    <>
      <button className={styles.cover} onClick={() => setIndex(0)}
        aria-label={`View ${title} gallery`} aria-haspopup="dialog">
        <img src={images[0].src} alt={images[0].caption} loading="lazy" decoding="async" />
        <span>{images.length} screenshots ⤢</span>
      </button>
      <Modal onKeyDown={navigate} isOpen={index !== null} onClose={() => setIndex(null)}
        label={title + ' screenshots'} className={modalStyles.modalWide}>
        {index !== null && (
          <div className={styles.viewer}>
            <h3>{title}</h3>
            <img className={styles.image} src={images[index].src} alt={images[index].caption} />
            <div className={styles.controls}>
              <button onClick={() => move(-1)} aria-label="Previous image">←</button>
              <p aria-live="polite">{index + 1} / {images.length} · {images[index].caption}</p>
              <button onClick={() => move(1)} aria-label="Next image">→</button>
            </div>
            <div className={styles.thumbs}>
              {images.map(({ src, caption }, i) => (
                <button key={src} aria-label={caption} aria-pressed={i === index} onClick={() => setIndex(i)}>
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
