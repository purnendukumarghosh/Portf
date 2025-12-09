"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`${styles.nav} ${scrolled ? styles.navScrolled : ''}`}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    Purnendu<span style={{ color: 'var(--text-accent)' }}>.</span>
                </Link>

                <ul className={styles.links}>
                    <li><Link href="#about" className={styles.link}>About</Link></li>
                    <li><Link href="#skills" className={styles.link}>Skills</Link></li>
                    <li><Link href="#projects" className={styles.link}>Projects</Link></li>
                    <li><Link href="#contact" className={styles.link}>Contact</Link></li>
                </ul>

                {/* Mobile Menu Toggle would go here */}
            </div>
        </nav>
    );
}
