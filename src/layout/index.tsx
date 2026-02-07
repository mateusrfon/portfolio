import Navbar from "../navbar";
import "./styles.css";

type AppLayoutProps = {
  children: React.ReactNode;
};

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <>
      <Navbar />
      <div className="container">{children}</div>
    </>
  );
}
