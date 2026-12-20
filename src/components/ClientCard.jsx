import Gallery from './Gallery';
import styles from './ClientCard.module.css';

export default function ClientCard({ client }) {
  const { name, images, year, project, testimonial, link } = client;
  return (
    <article className={styles.card}>
      <Gallery title={name} images={images.map((src, i) => ({
        src, caption: name + ' website ' + (i + 1),
      }))} />
      <div>
        <span className="section-eyebrow">Client work · {year}</span>
        <h3>{name}</h3>
        <p>{project}</p>
        {testimonial && <blockquote>“{testimonial}”</blockquote>}
        {link && <a href={link}>Visit website ↗</a>}
      </div>
    </article>
  );
}
