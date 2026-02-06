import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import HomePage from "./pages/Home.tsx";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router";
import AboutPage from "./pages/About.tsx";
import AppLayout from "./AppLayout.tsx";
import ContactPage from "./pages/Contact.tsx";
import ErrorPage from "./pages/Error.tsx";

const router = createBrowserRouter([
  {
    element: <AppLayout children={<Outlet />} />,
    children: [
      { path: "/", element: <HomePage /> },
      {
        path: "/about",
        element: <AboutPage />,
      },
      {
        path: "/contact",
        element: <ContactPage />,
      },
    ],
    errorElement: (
      <AppLayout>
        <ErrorPage />
      </AppLayout>
    ),
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
