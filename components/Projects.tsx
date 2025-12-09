import Image from 'next/image';
import Link from 'next/link';
import styles from './Projects.module.css';

const projects = [
    {
        title: "Next-Gen E-Commerce Platform",
        description: "e-commerce platform featuring real-time data visualization.",
        tags: ["Next.js", "TypeScript", "firebase"],
        link: "#",
        repo: "#",
        image: "/project1.jpg"
    },
    {
        title: "Data Visualization Dashboard",
        description: "A comprehensive analytics dashboard for online retailers featuring real-time data visualization and inventory management.",
        tags: ["React", "Recharts", "Supabase", "Tailwind"],
        link: "#",
        repo: "#",
        image: "/project2.jpg"
    },
    {
        title: "Route Planner/Map Navigator",
        description: "A route planner/map navigator application.",
        tags: ["React", "firebase", "shortest path algorithm"],
        link: "#",
        repo: "#",
        image: "/project3.jpg"
    }
];

export default function Projects() {
    return (
        <section id="projects" className={styles.projects}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Selected Works</h2>
                    <p className={styles.subtitle}>A collection of projects intended to solve real-world problems.</p>
                </div>

                <div className={styles.grid}>
                    {projects.map((project, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <div className={styles.content}>
                                <h3 className={styles.projectTitle}>{project.title}</h3>
                                <p className={styles.description}>{project.description}</p>
                                <div className={styles.tags}>
                                    {project.tags.map(tag => (
                                        <span key={tag} className={styles.tag}>{tag}</span>
                                    ))}
                                </div>
                                <div className={styles.links}>
                                    <Link href={project.link} className={styles.link}>View Project</Link>
                                    <Link href={project.repo} className={styles.link}>GitHub</Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
