import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";

export default function BookingPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      <BookingForm />
      <Footer />
    </main>
  );
}