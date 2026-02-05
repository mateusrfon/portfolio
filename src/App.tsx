import Navbar from "./navbar";
import "./index.css";

type AppLayoutProps = {
  children: React.ReactNode;
};

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <>
      <Navbar />
      <div className="app">{children}</div>
    </>
  );
}
