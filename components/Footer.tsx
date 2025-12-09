import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <p className={styles.copy}>&copy; {new Date().getFullYear()} Purnendu Ghosh. All rights reserved.</p>
                <div className={styles.socials}>
                    <a href="https://github.com/purnendukumarghosh" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>GitHub</a>
                    <a href="https://www.linkedin.com/in/purnendu-ghosh-b217161b4/" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>LinkedIn</a>
                    <a href="#" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>Twitter</a>
                </div>
            </div>
        </footer>
    );
}
