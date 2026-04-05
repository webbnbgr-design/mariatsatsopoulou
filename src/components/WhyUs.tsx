import { motion } from 'motion/react';
import { Award, CheckCircle2, TrendingUp, HeartHandshake, Star } from 'lucide-react';

export default function WhyUs() {
  const highlights = [
    {
      title: 'Αετοί των Νομικών',
      description: 'Βραβευμένο γραφείο με την κορυφαία βαθμολογία 5.0/5 στην Αθήνα.',
      icon: <Award className="h-6 w-6 text-blue-900" />,
    },
    {
      title: 'Σύγχρονη Προσέγγιση',
      description: 'Online ραντεβού και ψηφιακή διαχείριση υποθέσεων για μέγιστη ευελιξία.',
      icon: <TrendingUp className="h-6 w-6 text-blue-900" />,
    },
    {
      title: 'Προσωπική Επαφή',
      description: 'Κάθε υπόθεση αντιμετωπίζεται με την αφοσίωση και την προσοχή που της αξίζει.',
      icon: <HeartHandshake className="h-6 w-6 text-blue-900" />,
    },
    {
      title: 'Αποτελεσματικότητα',
      description: 'Στρατηγική σκέψη και νομική αρτιότητα για την επίτευξη των στόχων σας.',
      icon: <CheckCircle2 className="h-6 w-6 text-blue-900" />,
    },
  ];

  return (
    <section id="philosophy" className="py-24 bg-blue-50/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">Γιατί εμάς</h2>
            <p className="text-4xl lg:text-5xl font-serif font-bold text-blue-950 mb-8">
              Η αριστεία στη νομική εκπροσώπηση είναι η δέσμευσή μας.
            </p>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Η διάκρισή μας στον θεσμό «Αετοί των Νομικών» με τέλεια βαθμολογία 5.0/5 δεν είναι απλώς ένας αριθμός. Είναι η αναγνώριση της αφοσίωσής μας στην ποιότητα, την ηθική και την αποτελεσματικότητα. Στο γραφείο μας, ο νόμος γίνεται προσβάσιμος και κατανοητός.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {highlights.map((item) => (
                <div key={item.title} className="flex gap-4 p-4 rounded-2xl bg-white border border-blue-100 shadow-sm">
                  <div className="flex-shrink-0 p-2 bg-blue-50 rounded-lg h-fit">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-950 mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-500 leading-snug">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
              <img
                src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=1000"
                alt="Professional Law Office"
                className="w-full h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-blue-900/10 mix-blend-multiply" />
            </div>
            
            {/* Stats Overlay */}
            <div className="absolute -top-10 -right-10 bg-blue-900 text-white p-8 rounded-3xl shadow-2xl hidden md:block">
              <div className="text-center">
                <p className="text-5xl font-bold mb-1">5.0</p>
                <div className="flex justify-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs font-bold uppercase tracking-widest opacity-80">Βαθμολογία Κριτικών</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

