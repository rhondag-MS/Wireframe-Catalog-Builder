import Header from "../v1-original/Header";
import Footer from "../v1-original/Footer";

export default function V1Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      {children}
      <Footer />
    </div>
  );
}
