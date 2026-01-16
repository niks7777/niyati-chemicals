import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Factory, Pill, Shirt, UtensilsCrossed, Droplets, Cog } from "lucide-react";
import { motion } from "framer-motion";

const industries = [
  {
    icon: <Pill className="w-12 h-12" />,
    title: "Pharmaceutical Manufacturing",
    description: "We supply IP/BP/USP grade excipients, APIs, and process chemicals to leading pharma companies. Our products meet stringent regulatory requirements for drug manufacturing.",
    products: ["Calcium Chloride Dihydrate IP/BP/USP", "Sodium Acetate Trihydrate", "Trisodium Phosphate Anhydrous"],
  },
  {
    icon: <Shirt className="w-12 h-12" />,
    title: "Textile & Dyeing Industry",
    description: "Complete range of textile auxiliaries including binders, finishing agents, and printing chemicals. Optimized for color fastness and fabric quality.",
    products: ["Textile Binder Series", "Finishing Auxiliaries", "Turkey Red Oil 50%/70%", "Hydrogen Peroxide 50%"],
  },
  {
    icon: <UtensilsCrossed className="w-12 h-12" />,
    title: "Food Processing Industry",
    description: "Food-grade additives and processing aids that meet FSSAI and international food safety standards. Safe for human consumption applications.",
    products: ["Calcium Chloride Food Grade", "Sodium Acetate", "Phosphates"],
  },
  {
    icon: <Factory className="w-12 h-12" />,
    title: "Industrial & Chemical Processing",
    description: "Bulk industrial chemicals for manufacturing, water treatment, and chemical synthesis. Available in tanker loads and custom packaging.",
    products: ["Caustic Soda Flakes/Lye", "Acid Slurry LABSA 90%", "Zinc Sulphate", "Hydrogen Peroxide"],
  },
  {
    icon: <Droplets className="w-12 h-12" />,
    title: "Water Treatment",
    description: "Specialized chemicals for municipal and industrial water treatment applications. Effective for coagulation, pH adjustment, and disinfection.",
    products: ["Calcium Chloride", "Caustic Soda", "Ferric Chloride"],
  },
  {
    icon: <Cog className="w-12 h-12" />,
    title: "Oil & Gas Industry",
    description: "Drilling fluids, completion fluids, and oilfield chemicals for upstream and downstream operations. Bulk supply with on-site delivery.",
    products: ["Calcium Chloride Brine", "Zinc Bromide", "Potassium Chloride"],
  },
];

export default function Industries() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      <main className="pt-20">
        <section className="py-16 bg-primary text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Industries We Serve
            </h1>
            <p className="text-white/80 text-lg max-w-2xl">
              Trusted by manufacturers across diverse sectors. We understand industry-specific 
              requirements and deliver tailored chemical solutions.
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {industries.map((industry, index) => (
                <motion.div
                  key={industry.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="bg-card border border-border rounded-xl p-8 hover:shadow-lg hover:border-primary/20 transition-all duration-300"
                >
                  <div className="brand-gradient w-20 h-20 rounded-xl flex items-center justify-center text-white mb-6">
                    {industry.icon}
                  </div>
                  <h3 className="text-xl font-display font-bold mb-3">{industry.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {industry.description}
                  </p>
                  <div className="border-t border-border pt-4">
                    <p className="text-xs font-semibold text-primary mb-2">Key Products:</p>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      {industry.products.map((product) => (
                        <li key={product} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                          {product}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
