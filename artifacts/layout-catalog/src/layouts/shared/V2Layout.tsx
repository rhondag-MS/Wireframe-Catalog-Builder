import Header from "../v2-modern/Header";
import Footer from "../v2-modern/Footer";

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      {children}
      <Footer />
    </div>
  );
}
