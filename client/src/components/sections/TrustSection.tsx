import { ShieldCheck, Truck, FlaskConical, Award } from "lucide-react";

export default function TrustSection() {
  const features = [
    {
      icon: <Award className="w-10 h-10 text-white" />,
      title: "Quality Certified",
      text: "ISO 9001:2015, GMP, and HACCP certified manufacturing facilities ensuring consistent quality."
    },
    {
      icon: <FlaskConical className="w-10 h-10 text-white" />,
      title: "Lab Tested",
      text: "Every batch undergoes rigorous testing in our state-of-the-art laboratory before dispatch."
    },
    {
      icon: <Truck className="w-10 h-10 text-white" />,
      title: "Global Logistics",
      text: "Robust supply chain network capable of handling hazardous cargo and bulk shipments globally."
    },
    {
      icon: <ShieldCheck className="w-10 h-10 text-white" />,
      title: "Safety First",
      text: "Strict adherence to safety protocols and MSDS documentation for all chemical handling."
    }
  ];

  return (
    <section id="quality" className="py-24 bg-primary text-white relative overflow-hidden">
      {/* Abstract Background - Updated for Orange/Blue theme */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-orange/20 blur-[100px] rounded-full mix-blend-overlay" />
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-black/20 blur-[100px] rounded-full" />
      
      {/* Mesh gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-slate-900 opacity-90" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Uncompromising Quality Standards</h2>
          <p className="text-white/80 max-w-2xl mx-auto">
            We don't just supply chemicals; we deliver trust. Our commitment to quality is validated by international certifications and rigorous testing protocols.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:bg-white/20 transition-all duration-300 hover:-translate-y-1">
              <div className="brand-gradient w-16 h-16 rounded-full flex items-center justify-center mb-6 shadow-lg">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                {feature.text}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 flex justify-center gap-8 opacity-70 grayscale hover:grayscale-0 transition-all">
          {/* Placeholders for logos */}
          <div className="h-12 w-32 bg-white/10 rounded flex items-center justify-center font-bold text-lg border border-white/20">ISO 9001</div>
          <div className="h-12 w-32 bg-white/10 rounded flex items-center justify-center font-bold text-lg border border-white/20">GMP</div>
          <div className="h-12 w-32 bg-white/10 rounded flex items-center justify-center font-bold text-lg border border-white/20">HACCP</div>
          <div className="h-12 w-32 bg-white/10 rounded flex items-center justify-center font-bold text-lg border border-white/20">REACH</div>
        </div>
      </div>
    </section>
  );
}
