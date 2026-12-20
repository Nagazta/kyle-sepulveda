import { profile } from "../data/profile";
import { useEffect, useRef, useState } from 'react';
import styles from './Navbar.module.css';

const links = ['Experience', 'Projects', 'Lab', 'Clients', 'Skills', 'About', 'Contact'];

export default function Navbar({ casePage }) {
  const prefix = casePage ? '/' : '';
  const [active, setActive] = useState(casePage ? 'projects' : '');
  useEffect(() => {
    if (casePage) return;
    const sections = [...document.querySelectorAll('main > section[id]')];
    const track = () => {
      const last = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const current = sections.filter(s => s.getBoundingClientRect().top <= 145).at(-1);
      setActive(last ? 'contact' : current?.id);
    };
    track();
    window.addEventListener('scroll', track, { passive: true });
    return () => window.removeEventListener('scroll', track);
  }, [casePage]);
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const close = () => setOpen(false);

  return (
    <nav aria-label="Main navigation" className={styles.navbar}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}
      onKeyDown={e => {
        if (open && e.key === 'Escape') {
          close();
          toggle.current.focus();
        }
      }}>
      <div className={`container ${styles.navContainer}`}>
        <a href={prefix + '#hero'} className={styles.logo} onClick={close}>Kyle Sepulveda</a>
        <button ref={toggle} className={styles.menu} aria-expanded={open}
          aria-controls="navigation-links" onClick={() => setOpen(!open)}>
          {open ? 'Close ×' : 'Menu ☰'}
        </button>
        <ul id="navigation-links" className={styles.navLinks} data-open={open}>
          {links.map(name => (
            <li key={name}>
              <a href={prefix + '#' + name.toLowerCase()} aria-current={active === name.toLowerCase() ? 'location' : undefined} onClick={close}
                className={name === 'Contact' ? styles.hireCta : styles.navLink}>{name === 'Lab' ? 'QA Lab' : name}</a>
            </li>
          ))}
          <li><a href={profile.resume} className={styles.navLink} download>Résumé ↓</a></li>
        </ul>
      </div>
    </nav>
  );
}
