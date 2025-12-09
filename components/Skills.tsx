import styles from './Skills.module.css';

const skills = [
    "React", "Next.js", "TypeScript", "Node.js", "TailwindCSS", "PostgreSQL",
    "GraphQL", "Docker", "AWS", "Git", "Figma", "UI/UX Design",
    // Duplicate for marquee effect
    "React", "Next.js", "TypeScript", "Node.js", "TailwindCSS", "PostgreSQL",
    "GraphQL", "Docker", "AWS", "Git", "Figma", "UI/UX Design",
];

export default function Skills() {
    return (
        <section id="skills" className={styles.skills}>
            <div className={styles.container}>
                <h2 className={styles.sectionTitle}>Technical Arsenal</h2>
            </div>
            <div className={styles.marqueeWrapper}>
                <div className={styles.marquee}>
                    {skills.map((skill, index) => (
                        <div key={index} className={styles.skillItem}>
                            {skill}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
