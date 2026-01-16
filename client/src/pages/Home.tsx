import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import ProductCategories from "@/components/sections/ProductCategories";
import TrustSection from "@/components/sections/TrustSection";
import IndustriesPreview from "@/components/sections/IndustriesPreview";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      <main>
        <Hero />
        <ProductCategories />
        
        <section className="py-16 bg-secondary/30 border-y border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-4">
              Explore Our Full Product Catalog
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Browse detailed specifications, grades, and packaging options for all our chemical products.
            </p>
            <Link href="/products">
              <Button size="lg" className="brand-gradient hover:opacity-90 text-white gap-2">
                View All Products <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </section>
        
        <IndustriesPreview />
        <TrustSection />
        
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Ready to Partner With Us?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto text-lg">
              Get in touch for bulk pricing, samples, or technical documentation.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link href="/contact">
                <Button size="lg" className="brand-gradient hover:opacity-90 text-white">
                  Request a Quote
                </Button>
              </Link>
              <Link href="/quality">
                <Button size="lg" variant="outline">
                  View Certifications
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
