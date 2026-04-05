import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      name: 'Ιωάννης Παπαδόπουλος',
      role: 'Επιχειρηματίας',
      text: 'Η Μαρία είναι εξαιρετική επαγγελματίας. Η καθοδήγησή της στο εμπορικό δίκαιο ήταν καθοριστική για την επιτυχία της εταιρείας μου. Η δυνατότητα online ραντεβού μου έλυσε τα χέρια.',
      rating: 5,
    },
    {
      name: 'Ελένη Κωνσταντίνου',
      role: 'Ιδιώτης',
      text: 'Άμεση ανταπόκριση και βαθιά γνώση του αντικειμένου. Με βοήθησε σε μια δύσκολη υπόθεση κληρονομικού δικαίου με απόλυτη επιτυχία. Την συστήνω ανεπιφύλακτα.',
      rating: 5,
    },
    {
      name: 'Νίκος Γεωργίου',
      role: 'Ελεύθερος Επαγγελματίας',
      text: 'Σύγχρονο γραφείο με ανθρώπινο πρόσωπο. Η βαθμολογία 5.0/5 είναι απόλυτα δικαιολογημένη. Επαγγελματισμός και συνέπεια σε κάθε βήμα.',
      rating: 5,
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">Τι λένε οι πελάτες μας</h2>
          <p className="text-4xl font-serif font-bold text-blue-950">Εμπιστοσύνη που χτίζεται με αποτελέσματα.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-blue-50/30 border border-blue-100 relative"
            >
              <Quote className="absolute top-6 right-8 h-10 w-10 text-blue-900/10" />
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed mb-6 italic">
                "{review.text}"
              </p>
              <div>
                <p className="font-bold text-blue-950">{review.name}</p>
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
