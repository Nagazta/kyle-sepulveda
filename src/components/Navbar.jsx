import { useRef, useState } from 'react';
import styles from './Navbar.module.css';

const links = ['Projects', 'Clients', 'About', 'Skills', 'Experience', 'Contact'];

export default function Navbar() {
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
        <a href="#hero" className={styles.logo} onClick={close}>Kyle Sepulveda</a>
        <button ref={toggle} className={styles.menu} aria-expanded={open}
          aria-controls="navigation-links" onClick={() => setOpen(!open)}>
          {open ? 'Close ×' : 'Menu ☰'}
        </button>
        <ul id="navigation-links" className={styles.navLinks} data-open={open}>
          {links.map(name => (
            <li key={name}>
              <a href={'#' + name.toLowerCase()} onClick={close}
                className={name === 'Contact' ? styles.hireCta : styles.navLink}>{name}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
