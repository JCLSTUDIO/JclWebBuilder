import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DashboardContent from "@/components/DashboardContent";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      <DashboardContent />
      <Footer />
    </main>
  );
}