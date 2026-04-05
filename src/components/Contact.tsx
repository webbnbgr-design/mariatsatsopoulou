import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, Video } from 'lucide-react';

export default function Contact() {
  const locations = [
    {
      city: 'Αθήνα',
      address: 'Έρνστ Τσίλλερ 50 & Σαρανταπόρου',
      phone: '+30 210 1234567',
      email: 'athens@lawit.gr',
      hours: 'Δευ - Παρ: 09:00 - 20:00',
    },
    {
      city: 'Καλαμάτα',
      address: 'Κεντρική Πλατεία Καλαμάτας',
      phone: '+30 27210 12345',
      email: 'kalamata@lawit.gr',
      hours: 'Δευ - Παρ: 09:00 - 18:00',
    },
  ];

  return (
    <section id="contact" className="py-24 bg-blue-950 text-white relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-900/10 -skew-x-12 transform translate-x-1/4" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-sm font-bold text-blue-400 uppercase tracking-widest mb-3">Επικοινωνία</h2>
          <p className="text-4xl lg:text-6xl font-serif font-bold mb-8">
            Είμαστε δίπλα σας, <br />
            <span className="text-blue-400">φυσικά ή ψηφιακά.</span>
          </p>
          <p className="text-lg text-blue-100/70 mb-16 leading-relaxed mx-auto max-w-2xl">
            Επιλέξτε το γραφείο που σας εξυπηρετεί ή κλείστε ένα online ραντεβού για άμεση νομική συμβουλή από την άνεση του χώρου σας.
          </p>

          <div className="grid md:grid-cols-2 gap-12 text-left">
            {locations.map((loc) => (
              <motion.div 
                key={loc.city} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group p-8 rounded-[32px] bg-blue-900/20 border border-blue-800/50 hover:bg-blue-900/30 transition-all"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-1 w-8 bg-blue-400 group-hover:w-12 transition-all" />
                  <h3 className="text-3xl font-bold tracking-tight">{loc.city}</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-4 text-blue-100/80">
                    <div className="p-2 bg-blue-400/10 rounded-lg">
                      <MapPin className="h-5 w-5 text-blue-400 shrink-0" />
                    </div>
                    <span className="text-base leading-relaxed">{loc.address}</span>
                  </div>
                  <div className="flex items-center gap-4 text-blue-100/80">
                    <div className="p-2 bg-blue-400/10 rounded-lg">
                      <Phone className="h-5 w-5 text-blue-400 shrink-0" />
                    </div>
                    <span className="text-base">{loc.phone}</span>
                  </div>
                  <div className="flex items-center gap-4 text-blue-100/80">
                    <div className="p-2 bg-blue-400/10 rounded-lg">
                      <Mail className="h-5 w-5 text-blue-400 shrink-0" />
                    </div>
                    <span className="text-base">{loc.email}</span>
                  </div>
                  <div className="flex items-center gap-4 text-blue-100/80">
                    <div className="p-2 bg-blue-400/10 rounded-lg">
                      <Clock className="h-5 w-5 text-blue-400 shrink-0" />
                    </div>
                    <span className="text-base">{loc.hours}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mt-16 p-8 rounded-[32px] bg-gradient-to-r from-blue-400 to-blue-500 text-blue-950 flex flex-col md:flex-row items-center justify-center gap-8 shadow-2xl shadow-blue-400/20"
          >
            <div className="h-20 w-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
              <Video className="h-10 w-10" />
            </div>
            <div className="text-center md:text-left">
              <p className="font-black text-2xl mb-1">Online Consulting</p>
              <p className="text-blue-900 font-bold">Διαθέσιμα ραντεβού μέσω Zoom, Skype & Viber</p>
            </div>
            <a 
              href="mailto:info@lawit.gr"
              className="bg-blue-950 text-white px-10 py-4 rounded-full font-bold hover:bg-blue-900 transition-all shadow-lg"
            >
              Κλείστε Ραντεβού
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
