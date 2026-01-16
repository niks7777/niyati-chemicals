import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, ShieldCheck, Box } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const products = [
  { name: "Calcium Chloride Dihydrate", grades: ["IP", "BP", "USP"], category: "Pharma", pack: "25kg Bag" },
  { name: "Magnesium Chloride Crystal", grades: ["Industrial", "Food"], category: "Industrial", pack: "50kg Drum" },
  { name: "Trisodium Phosphate Anhydrous", grades: ["IP", "BP", "USP"], category: "Pharma", pack: "25kg Bag" },
  { name: "Textile Binder Series", grades: ["Technical"], category: "Textile", pack: "200L Barrel" },
  { name: "Finishing Auxiliaries", grades: ["Premium"], category: "Textile", pack: "50kg Carboy" },
  { name: "Printing Binders", grades: ["Standard"], category: "Textile", pack: "200L Barrel" },
  { name: "Acid Slurry LABSA 90%", grades: ["Industrial"], category: "Industrial", pack: "Tanker / Drum" },
  { name: "Turkey Red Oil", grades: ["50%", "70%"], category: "Textile", pack: "200kg Drum" },
  { name: "Calcium Chloride Powder", grades: ["Food", "Industrial"], category: "Food", pack: "25kg Bag" },
  { name: "Trisodium Phosphate Powder", grades: ["Tech"], category: "Industrial", pack: "50kg Bag" },
  { name: "Zinc Sulphate Monohydrate", grades: ["Agro", "Feed"], category: "Industrial", pack: "25kg Bag" },
  { name: "Sodium Acetate Trihydrate", grades: ["USP", "Tech"], category: "Pharma", pack: "25kg Bag" },
  { name: "Caustic Soda Flakes", grades: ["99% Purity"], category: "Industrial", pack: "50kg Bag" },
  { name: "Hydrogen Peroxide 50%", grades: ["Technical"], category: "Textile", pack: "30kg Carboy" },
];

export default function ProductList() {
  return (
    <section className="py-24 bg-secondary/30 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
          <div>
            <h2 className="text-3xl font-display font-bold text-foreground mb-2">Product Catalog</h2>
            <p className="text-muted-foreground">Comprehensive list of available chemicals and specifications.</p>
          </div>
          <Button variant="outline" className="gap-2 border-primary/20 hover:bg-primary/5 text-primary">
            <FileText className="w-4 h-4" /> Download Full Catalog (PDF)
          </Button>
        </div>

        <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
          <Table>
            <TableHeader className="bg-secondary/50">
              <TableRow>
                <TableHead className="w-[300px] font-semibold text-foreground">Product Name</TableHead>
                <TableHead className="font-semibold text-foreground">Grade / Specification</TableHead>
                <TableHead className="font-semibold text-foreground">Category</TableHead>
                <TableHead className="font-semibold text-foreground">Packaging</TableHead>
                <TableHead className="text-right font-semibold text-foreground">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product, index) => (
                <TableRow key={index} className="hover:bg-secondary/30">
                  <TableCell className="font-medium text-foreground">{product.name}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      {product.grades.map(g => (
                        <Badge key={g} variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 border-primary/10 font-normal">
                          {g}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-muted-foreground flex items-center gap-2">
                      {product.category === "Pharma" && <ShieldCheck className="w-4 h-4 text-brand-orange" />}
                      {product.category}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-muted-foreground text-sm flex items-center gap-2">
                      <Box className="w-3.5 h-3.5" /> {product.pack}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="text-brand-orange hover:text-brand-orange/80 hover:bg-brand-orange/10 h-8">
                      Inquire
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  );
}
