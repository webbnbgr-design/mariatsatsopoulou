import { motion } from 'motion/react';
import { ArrowRight, Star, Video, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-blue-50/50 rounded-l-[100px] transform translate-x-1/4" />
      <div className="absolute top-1/4 left-0 -z-10 w-24 h-24 bg-blue-100/30 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-900 text-sm font-semibold mb-6 border border-blue-100">
              <Star className="h-4 w-4 fill-blue-900" />
              <span>Βραβευμένο Γραφείο 5.0/5</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-serif font-bold text-blue-950 leading-[1.1] mb-6">
              LAW it: <br />
              <span className="text-blue-600">Νομική</span> Υποστήριξη <br />
              στην Ψηφιακή Εποχή.
            </h1>
            
            <p className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed">
              Στο Δικηγορικό Γραφείο της Μαρίας Στ. Τσατσοπούλου, συνδυάζουμε την κλασική νομική εμπειρία με τις πιο σύγχρονες τεχνολογίες. Προσφέρουμε <strong>Online Consulting</strong> για να είμαστε δίπλα σας, όπου κι αν βρίσκεστε.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-blue-900 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-800 transition-all shadow-xl shadow-blue-900/20 group"
              >
                Κλείστε Online Ραντεβού
                <Video className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 bg-white text-blue-900 border-2 border-blue-900/10 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all"
              >
                Οι Υπηρεσίες μας
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>

            <div className="mt-12 flex items-center gap-8 border-t border-gray-100 pt-8">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <MapPin className="h-5 w-5 text-blue-900" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Παρουσία σε</p>
                  <p className="text-sm font-semibold text-blue-950">Αθήνα & Καλαμάτα</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <Star className="h-5 w-5 text-blue-900 fill-blue-900" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Βαθμολογία</p>
                  <p className="text-sm font-semibold text-blue-950">5.0/5 Αετοί των Νομικών</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-[40px] overflow-hidden shadow-2xl shadow-blue-900/20 border-8 border-white">
              <img
                src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1000"
                alt="Law Office"
                className="w-full h-[600px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/40 to-transparent" />
            </div>
            
            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-xs"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="h-12 w-12 bg-blue-900 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  M
                </div>
                <div>
                  <p className="font-bold text-blue-950">Μαρία Τσατσοπούλου</p>
                  <p className="text-xs text-gray-500 font-medium">Δικηγόρος Παρ' Αρείω Πάγω</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed italic">
                "Η νομική προστασία δεν είναι πολυτέλεια, είναι δικαίωμα προσβάσιμο σε όλους."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
