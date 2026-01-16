import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductList from "@/components/sections/ProductList";
import ProductCategories from "@/components/sections/ProductCategories";

export default function Products() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      <main className="pt-20">
        <section className="py-16 bg-primary text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Product Catalog
            </h1>
            <p className="text-white/80 text-lg max-w-2xl">
              Comprehensive range of pharma, textile, food, and industrial grade chemicals. 
              All products manufactured under strict quality control.
            </p>
          </div>
        </section>
        
        <ProductCategories />
        <ProductList />
      </main>
      <Footer />
    </div>
  );
}
