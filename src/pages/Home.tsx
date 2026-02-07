import "./styles.css";

export default function HomePage() {
  return (
    <section className="base">
      <h1 className="base-title">
        Software Developer focused on building clean and scalable web
        applications.
      </h1>

      <p className="base-description">
        I value clarity over cleverness and prefer understanding the problem
        deeply before choosing tools or patterns. My work is driven by
        maintainability, simplicity, and long-term thinking.
      </p>

      <p className="base-addons">
        <strong>Tech:</strong> React, TypeScript, Vite, NestJS, AWS (Lambda,
        DynamoDB)
      </p>

      <p className="base-addons">
        Currently building personal projects to strengthen my full-stack and
        cloud skills.
      </p>
    </section>
  );
}
