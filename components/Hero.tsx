import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.background}></div>
            <div className={styles.container}>
                <div className={styles.greeting}>Hello, I'm Purnendu Kumar Ghosh</div>
                <h1 className={styles.headline}>
                    Building <span className="text-gradient">masterpieces.</span>
                </h1>
                <h2 className={styles.subheadline}>
                    Web3 Enthusiast || Full Stack dev || Data visualisation and MLOps
                </h2>
                <p className={styles.description}>
                    A THINKER || A CODER || A LEARNER || A LEADER
                </p>
                <div className={styles.ctaWrapper}>
                    <Link href="#projects" className={styles.cta}>
                        See my work
                    </Link>
                </div>
            </div>
        </section>
    );
};
