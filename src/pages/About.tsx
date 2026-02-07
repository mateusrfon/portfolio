import styles from "./styles.module.css";

export default function AboutPage() {
  return (
    <section className={styles.container}>
      <h1 className={styles.title}>About</h1>

      <p className={styles.description}>
        I approach software development as a problem-solving discipline. Before
        writing code, I focus on understanding constraints, trade-offs, and the
        real goal behind a request.
      </p>

      <section>
        <h2 className={styles.addons}>
          When working on a project, I prioritize:
        </h2>
        <ul className={styles.addons}>
          <li>Clear and readable code over clever abstractions</li>
          <li>Simple solutions before complex architectures</li>
          <li>Explicit decisions instead of hidden behavior</li>
          <li>Long-term maintainability over short-term speed</li>
        </ul>
      </section>

      <section>
        <h2 className={styles.addons}>Experience snapshot</h2>
        <p className={styles.addons}>
          My experience is mainly focused on web development, with an emphasis
          on front-end architecture and a growing focus on back-end and cloud
          systems.
        </p>
        <ul className={styles.addons}>
          <li>Front-end development with React and TypeScript</li>
          <li>Back-end APIs using Node.js and NestJS</li>
          <li>
            Serverless and cloud-based services with AWS (Lambda, DynamoDB)
          </li>
          <li>
            Personal and study-driven projects with full technical ownership
          </li>
        </ul>
      </section>

      <section>
        <h2 className={styles.addons}>Skills</h2>

        <h3 className={styles.addons}>Frontend</h3>
        <span className={styles.addons}>
          React, TypeScript, Vite, HTML, CSS
        </span>

        <h3 className={styles.addons}>Backend</h3>
        <span className={styles.addons}>
          Node.js, NestJS, PostgreSQL, MySQL
        </span>

        <h3 className={styles.addons}>Cloud</h3>
        <span className={styles.addons}>AWS Lambda, DynamoDB</span>
      </section>

      <section>
        <h2 className={styles.addons}>Now</h2>
        <p className={styles.addons}>
          Currently, I’m focused on building personal projects that integrate
          front-end, back-end, and infrastructure, aiming to deepen my
          understanding of full-stack development and system design.
        </p>
      </section>
    </section>
  );
}
