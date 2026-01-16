import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import InquiryForm from "@/components/sections/InquiryForm";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      <main className="pt-20">
        <section className="py-16 bg-primary text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Contact Us
            </h1>
            <p className="text-white/80 text-lg max-w-2xl">
              Get in touch for bulk orders, samples, technical support, or any inquiries. 
              Our sales team responds within 24 hours.
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-1 space-y-8">
                <div>
                  <h2 className="text-2xl font-display font-bold mb-6">Get In Touch</h2>
                  <p className="text-muted-foreground mb-8">
                    Whether you need a quote, technical specifications, or want to discuss 
                    custom requirements, we're here to help.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="brand-gradient w-12 h-12 rounded-lg flex items-center justify-center text-white shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Head Office</h3>
                      <p className="text-sm text-muted-foreground">
                        123 Industrial Park Way,<br />
                        Chemical District, NY 10012<br />
                        United States
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="brand-gradient w-12 h-12 rounded-lg flex items-center justify-center text-white shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <p className="text-sm text-muted-foreground">
                        Sales: +1 (555) 123-4567<br />
                        Support: +1 (555) 123-4568
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="brand-gradient w-12 h-12 rounded-lg flex items-center justify-center text-white shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <p className="text-sm text-muted-foreground">
                        Sales: sales@chemcorp.com<br />
                        Support: support@chemcorp.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="brand-gradient w-12 h-12 rounded-lg flex items-center justify-center text-white shrink-0">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Business Hours</h3>
                      <p className="text-sm text-muted-foreground">
                        Monday - Friday: 9:00 AM - 6:00 PM<br />
                        Saturday: 9:00 AM - 1:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2">
                <InquiryForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
