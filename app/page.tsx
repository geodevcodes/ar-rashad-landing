import Showcase from "@/components/Showcase";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#faf8f3]">
      <Navbar />
      <Showcase />
      <Footer />
    </div>
  );
}
