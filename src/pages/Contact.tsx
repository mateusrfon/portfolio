import styles from "./styles.module.css";

export default function ContactPage() {
  return (
    <section className={styles.container}>
      <h2 className={styles.title}>Contact</h2>

      <section>
        <p className={styles.description}>
          If you’d like to talk about a project, an opportunity, or just ask a
          question, the easiest way to reach me is by email or LinkedIn.
        </p>
        <ul className={styles.addons}>
          <li>
            <strong>Email:</strong>{" "}
            <a href="mailto:mateusrfon@email.com">mateusrfon@email.com</a>
          </li>
          <li>
            <strong>LinkedIn:</strong>{" "}
            <a
              href="https://linkedin.com/in/mateusfonseca"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/mateusfonseca
            </a>
          </li>
          <li>
            <strong>GitHub:</strong>{" "}
            <a
              href="https://github.com/mateusrfon"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/mateusrfon
            </a>
          </li>
        </ul>
      </section>
    </section>
  );
}
