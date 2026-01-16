import { ShieldCheck, Truck, FlaskConical, Award } from "lucide-react";

export default function TrustSection() {
  const features = [
    {
      icon: <Award className="w-10 h-10 text-primary" />,
      title: "Quality Certified",
      text: "ISO 9001:2015, GMP, and HACCP certified manufacturing facilities ensuring consistent quality."
    },
    {
      icon: <FlaskConical className="w-10 h-10 text-primary" />,
      title: "Lab Tested",
      text: "Every batch undergoes rigorous testing in our state-of-the-art laboratory before dispatch."
    },
    {
      icon: <Truck className="w-10 h-10 text-primary" />,
      title: "Global Logistics",
      text: "Robust supply chain network capable of handling hazardous cargo and bulk shipments globally."
    },
    {
      icon: <ShieldCheck className="w-10 h-10 text-primary" />,
      title: "Safety First",
      text: "Strict adherence to safety protocols and MSDS documentation for all chemical handling."
    }
  ];

  return (
    <section id="quality" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/10 blur-[100px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-cyan-600/10 blur-[100px] rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Uncompromising Quality Standards</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            We don't just supply chemicals; we deliver trust. Our commitment to quality is validated by international certifications and rigorous testing protocols.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-colors">
              <div className="bg-blue-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {feature.text}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 flex justify-center gap-8 opacity-70 grayscale hover:grayscale-0 transition-all">
          {/* Placeholders for logos */}
          <div className="h-12 w-32 bg-white/10 rounded flex items-center justify-center font-bold text-lg">ISO 9001</div>
          <div className="h-12 w-32 bg-white/10 rounded flex items-center justify-center font-bold text-lg">GMP</div>
          <div className="h-12 w-32 bg-white/10 rounded flex items-center justify-center font-bold text-lg">HACCP</div>
          <div className="h-12 w-32 bg-white/10 rounded flex items-center justify-center font-bold text-lg">REACH</div>
        </div>
      </div>
    </section>
  );
}
