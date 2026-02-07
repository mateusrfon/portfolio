import styles from "./styles.module.css";

export default function HomePage() {
  return (
    <section className={styles.container}>
      <h1 className={styles.title}>
        Software Developer focused on building clean and scalable web
        applications.
      </h1>

      <p className={styles.description}>
        I value clarity over cleverness and prefer understanding the problem
        deeply before choosing tools or patterns. My work is driven by
        maintainability, simplicity, and long-term thinking.
      </p>

      <p className={styles.addons}>
        <strong>Tech:</strong> React, TypeScript, Vite, NestJS, AWS (Lambda,
        DynamoDB)
      </p>

      <p className={styles.addons}>
        Currently building personal projects to strengthen my full-stack and
        cloud skills.
      </p>
    </section>
  );
}
