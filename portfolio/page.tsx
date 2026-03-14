import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PortfolioContent from "@/components/PortfolioContent";

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      <PortfolioContent />
      <Footer />
    </main>
  );
}