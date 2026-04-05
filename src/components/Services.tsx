import { motion } from 'motion/react';
import { Gavel, Users, Briefcase, Home, ShieldCheck, FileText } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: 'Αστικό Δίκαιο',
      description: 'Εξειδίκευση σε θέματα οικογενειακού, κληρονομικού και ενοχικού δικαίου. Προστασία των δικαιωμάτων σας σε κάθε στάδιο.',
      icon: <Users className="h-8 w-8" />,
      color: 'bg-blue-50 text-blue-900',
    },
    {
      title: 'Εμπορικό Δίκαιο',
      description: 'Νομική υποστήριξη επιχειρήσεων, σύσταση εταιρειών, συμβάσεις και επίλυση εμπορικών διαφορών με στρατηγική προσέγγιση.',
      icon: <Briefcase className="h-8 w-8" />,
      color: 'bg-emerald-50 text-emerald-900',
    },
    {
      title: 'Ακίνητα & Κτηματολόγιο',
      description: 'Πλήρης νομικός έλεγχος ακινήτων, μεταβιβάσεις, μισθώσεις και επίλυση διαφορών που αφορούν την ακίνητη περιουσία.',
      icon: <Home className="h-8 w-8" />,
      color: 'bg-amber-50 text-amber-900',
    },
    {
      title: 'Ποινικό Δίκαιο',
      description: 'Υπεράσπιση σε ποινικές υποθέσεις με έμφαση στο οικονομικό έγκλημα και την προστασία των ατομικών ελευθεριών.',
      icon: <Gavel className="h-8 w-8" />,
      color: 'bg-rose-50 text-rose-900',
    },
    {
      title: 'Διοικητικό Δίκαιο',
      description: 'Εκπροσώπηση ενώπιον των διοικητικών αρχών και των δικαστηρίων για υποθέσεις που αφορούν το δημόσιο τομέα.',
      icon: <FileText className="h-8 w-8" />,
      color: 'bg-purple-50 text-purple-900',
    },
    {
      title: 'Online Consulting',
      description: 'Σύγχρονες νομικές συμβουλές μέσω βιντεοκλήσης, προσφέροντας ταχύτητα και ευελιξία χωρίς την ανάγκη φυσικής παρουσίας.',
      icon: <ShieldCheck className="h-8 w-8" />,
      color: 'bg-indigo-50 text-indigo-900',
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">Οι Υπηρεσίες μας</h2>
          <p className="text-4xl lg:text-5xl font-serif font-bold text-blue-950 mb-6">
            Ολοκληρωμένες Νομικές Λύσεις για κάθε ανάγκη.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            Στο γραφείο μας παρέχουμε εξειδικευμένες υπηρεσίες σε ένα ευρύ φάσμα του δικαίου, συνδυάζοντας την επιστημονική κατάρτιση με την πρακτική εμπειρία.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-3xl bg-white border border-gray-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300"
            >
              <div className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-blue-950 mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
              <div className="mt-8 pt-8 border-t border-gray-50 opacity-0 group-hover:opacity-100 transition-opacity">
                <a href="#contact" className="text-blue-900 font-bold text-sm inline-flex items-center gap-2">
                  Μάθετε περισσότερα <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  );
}
