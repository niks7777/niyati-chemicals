import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ShieldCheck, FlaskConical, Truck, Award, FileCheck, Users, Clock, Microscope } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const certifications = [
  { name: "ISO 9001:2015", description: "Quality Management System" },
  { name: "ISO 14001:2015", description: "Environmental Management" },
  { name: "GMP Certified", description: "Good Manufacturing Practice" },
  { name: "HACCP", description: "Food Safety Management" },
  { name: "REACH Compliant", description: "EU Chemical Regulation" },
  { name: "FSSAI Licensed", description: "Food Safety Standards" },
];

const qualityFeatures = [
  {
    icon: <Microscope className="w-8 h-8" />,
    title: "In-House Laboratory",
    description: "State-of-the-art analytical laboratory for comprehensive quality testing including purity analysis, heavy metal testing, and microbial assays.",
  },
  {
    icon: <FileCheck className="w-8 h-8" />,
    title: "Documentation",
    description: "Complete documentation package with every shipment including Certificate of Analysis (COA), Material Safety Data Sheet (MSDS), and batch records.",
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Expert Team",
    description: "Qualified chemists and quality control professionals with decades of combined experience in pharmaceutical and industrial chemistry.",
  },
  {
    icon: <Clock className="w-8 h-8" />,
    title: "Consistent Supply",
    description: "Reliable manufacturing capacity with buffer stock management to ensure uninterrupted supply chain for your operations.",
  },
];

export default function Quality() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      <main className="pt-20">
        <section className="py-16 bg-primary text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Quality & Certifications
            </h1>
            <p className="text-white/80 text-lg max-w-2xl">
              Our commitment to quality is validated by international certifications 
              and rigorous testing protocols at every stage of production.
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-display font-bold mb-4">Our Certifications</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We maintain the highest industry standards through continuous improvement and third-party audits.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary/30 hover:shadow-md transition-all"
                >
                  <div className="brand-gradient w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-bold text-sm mb-1">{cert.name}</h3>
                  <p className="text-xs text-muted-foreground">{cert.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-secondary/30 border-y border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-display font-bold mb-4">Quality Assurance Process</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Every batch undergoes rigorous testing before dispatch to ensure compliance with specifications.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {qualityFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="bg-card border border-border rounded-xl p-6"
                >
                  <div className="text-primary mb-4">{feature.icon}</div>
                  <h3 className="font-bold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-display font-bold mb-4">Request Documentation</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Need MSDS, COA, or other technical documentation? Our team is ready to assist.
            </p>
            <Link href="/contact">
              <Button size="lg" className="brand-gradient hover:opacity-90 text-white">
                Request MSDS / COA
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
