import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import ProductCategories from "@/components/sections/ProductCategories";
import ProductList from "@/components/sections/ProductList";
import TrustSection from "@/components/sections/TrustSection";
import InquiryForm from "@/components/sections/InquiryForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      <main>
        <Hero />
        <ProductCategories />
        <ProductList />
        <TrustSection />
        <InquiryForm />
      </main>
      <Footer />
    </div>
  );
}
