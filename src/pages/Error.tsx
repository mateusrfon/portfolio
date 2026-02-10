import { isRouteErrorResponse, useRouteError } from "react-router";
import styles from "./styles.module.css";

export default function ErrorPage() {
  const error = useRouteError() as { status: number };

  let message = "";

  if (isRouteErrorResponse(error)) {
    switch (error.status) {
      case 404:
        message = "Page not found.";
        break;
      case 401:
        return "Unauthorized access.";
      case 500:
        message = "Internal server error.";
        break;
      default:
        break;
    }
  } else {
    message = "Unexpected error.";
  }

  return (
    <section className={styles.container}>
      <h1>{message}</h1>
    </section>
  );
}
