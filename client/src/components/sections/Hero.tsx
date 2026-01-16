import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import heroImage from "@assets/generated_images/modern_chemical_laboratory_panoramic_view.png";

export default function Hero() {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Modern Chemical Laboratory" 
          className="w-full h-full object-cover"
        />
        {/* Darker overlay to make the gradient text pop */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/80 to-slate-900/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white text-sm font-medium mb-6 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
            ISO 9001:2015 Certified Manufacturer
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight mb-6">
            Precision Chemicals for <span className="brand-gradient-text">Global Industry</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl leading-relaxed">
            Your reliable partner for Pharma, Textile, Food, and Industrial grade chemicals. 
            We deliver quality, compliance, and scalable supply chain solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="brand-gradient hover:opacity-90 text-white text-lg px-8 h-14 border-0 shadow-xl shadow-primary/20 transition-all duration-300 transform hover:scale-[1.02]">
              View Products
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 bg-white/5 backdrop-blur-sm text-white hover:bg-white/10 text-lg px-8 h-14">
              Contact Sales
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Bottom Fade */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-background to-transparent z-10" />
    </div>
  );
}
