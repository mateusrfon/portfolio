import { createBrowserRouter, Outlet } from "react-router";
import AppLayout from "../layout";
import HomePage from "../pages/Home";
import AboutPage from "../pages/About";
import ContactPage from "../pages/Contact";
import ErrorPage from "../pages/Error";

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

export default router;
