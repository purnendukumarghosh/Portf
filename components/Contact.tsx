import Link from 'next/link';
import styles from './Contact.module.css';

export default function Contact() {
    return (
        <section id="contact" className={styles.contact}>
            <div className={styles.container}>
                <h2 className={styles.title}>Let's start a project together</h2>
                <p className={styles.text}>
                    Interested in working together? I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
                </p>
                <Link href="mailto:Purnendukrghosh@gmail.com" className={styles.button}>
                    Get in Touch
                </Link>
            </div>
        </section>
    );
}
