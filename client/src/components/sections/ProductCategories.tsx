import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import pharmaImg from "@assets/generated_images/pharma_manufacturing_pills.png";
import textileImg from "@assets/generated_images/textile_dyeing_vats.png";
import foodImg from "@assets/generated_images/food_safety_lab_testing.png";
import industrialImg from "@assets/generated_images/industrial_chemical_tanks.png";

const categories = [
  {
    id: "pharma",
    title: "Pharma Grade",
    description: "High-purity APIs and excipients complying with IP/BP/USP standards.",
    image: pharmaImg,
    color: "bg-blue-50",
  },
  {
    id: "textile",
    title: "Textile Chemicals",
    description: "Performance binders, auxiliaries, and dyeing agents for textile processing.",
    image: textileImg,
    color: "bg-purple-50",
  },
  {
    id: "food",
    title: "Food Grade",
    description: "Safe additives and preservatives meeting stringent food safety regulations.",
    image: foodImg,
    color: "bg-green-50",
  },
  {
    id: "industrial",
    title: "Industrial Grade",
    description: "Bulk solvents, acids, and bases for heavy industrial manufacturing.",
    image: industrialImg,
    color: "bg-slate-50",
  },
];

export default function ProductCategories() {
  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">
            Specialized Product Divisions
          </h2>
          <p className="text-lg text-slate-600">
            We operate dedicated production lines ensuring zero cross-contamination and industry-specific compliance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-xl aspect-[4/5] mb-4 shadow-md group-hover:shadow-xl transition-all duration-300">
                <img 
                  src={category.image} 
                  alt={category.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                <div className="absolute bottom-0 left-0 p-6 w-full">
                  <h3 className="text-xl font-bold text-white mb-1">{category.title}</h3>
                  <div className="w-12 h-1 bg-blue-500 rounded-full mb-3 group-hover:w-full transition-all duration-300" />
                </div>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-3">
                {category.description}
              </p>
              <div className="flex items-center text-primary font-medium text-sm group-hover:gap-2 transition-all">
                Explore Products <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
