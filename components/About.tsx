import Image from 'next/image';
import styles from './About.module.css';

export default function About() {
    return (
        <section id="about" className={styles.about}>
            <div className={styles.container}>
                <div className={styles.imageContent}>
                    <Image
                        src="/about.jpg"
                        alt="Purnendu Ghosh"
                        fill
                        style={{ objectFit: 'cover' }}
                        priority
                    />
                    <div className={styles.overlay}></div>
                </div>
                <div className={styles.textContent}>
                    <span className={styles.sectionTitle}>About Me</span>
                    <h2 className={styles.title}>Designing with purpose,<br /> building with passion.</h2>
                    <p className={styles.description}>
                        I am an engineer. I specialize in building high-quality applications that are not only performant but also visually stunning.
                    </p>
                    <p className={styles.description}>
                        With a background in computer science and a keen eye for design, I bridge the gap between engineering and aesthetics.
                    </p>
                </div>
            </div>
        </section>
    );
}
