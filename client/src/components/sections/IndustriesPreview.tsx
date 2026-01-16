import { Factory, Pill, Shirt, UtensilsCrossed } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const industries = [
  {
    icon: <Pill className="w-8 h-8" />,
    title: "Pharmaceutical",
    description: "IP/BP/USP grade chemicals for drug manufacturing",
  },
  {
    icon: <Shirt className="w-8 h-8" />,
    title: "Textile & Dyeing",
    description: "Binders, auxiliaries, and processing chemicals",
  },
  {
    icon: <UtensilsCrossed className="w-8 h-8" />,
    title: "Food Processing",
    description: "Food-grade additives meeting safety standards",
  },
  {
    icon: <Factory className="w-8 h-8" />,
    title: "Industrial",
    description: "Bulk chemicals for manufacturing operations",
  },
];

export default function IndustriesPreview() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Industries We Serve
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Trusted by manufacturers across diverse sectors with industry-specific chemical solutions.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          {industries.map((industry) => (
            <div 
              key={industry.title}
              className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary/30 hover:shadow-md transition-all"
            >
              <div className="brand-gradient w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                {industry.icon}
              </div>
              <h3 className="font-bold mb-2">{industry.title}</h3>
              <p className="text-xs text-muted-foreground">{industry.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/industries">
            <Button variant="outline" className="gap-2">
              View All Industries <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
