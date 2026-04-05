import { Scale, Facebook, Instagram, Linkedin, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Scale className="h-8 w-8 text-blue-900" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tighter text-blue-900 leading-none">LAW it</span>
                <span className="text-[10px] font-medium text-gray-500 uppercase tracking-widest">Μαρία Στ. Τσατσοπούλου</span>
              </div>
            </div>
            <p className="text-gray-600 max-w-sm mb-8 leading-relaxed">
              Σύγχρονες νομικές υπηρεσίες με επίκεντρο τον άνθρωπο και την αποτελεσματικότητα. Βραβευμένο γραφείο με παρουσία σε Αθήνα και Καλαμάτα.
            </p>
            <div className="flex gap-4">
              <a href="#" className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-900 hover:bg-blue-900 hover:text-white transition-all">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-900 hover:bg-blue-900 hover:text-white transition-all">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-900 hover:bg-blue-900 hover:text-white transition-all">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-blue-950 mb-6">Γρήγοροι Σύνδεσμοι</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-gray-600 hover:text-blue-900 transition-colors">Αρχική</a></li>
              <li><a href="#philosophy" className="text-gray-600 hover:text-blue-900 transition-colors">Η Φιλοσοφία μας</a></li>
              <li><a href="#services" className="text-gray-600 hover:text-blue-900 transition-colors">Υπηρεσίες</a></li>
              <li><a href="#contact" className="text-gray-600 hover:text-blue-900 transition-colors">Επικοινωνία</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-blue-950 mb-6">Νομικά</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-600 hover:text-blue-900 transition-colors">Όροι Χρήσης</a></li>
              <li><a href="#" className="text-gray-600 hover:text-blue-900 transition-colors">Πολιτική Απορρήτου</a></li>
              <li><a href="#" className="text-gray-600 hover:text-blue-900 transition-colors">Cookies</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} LAW it - Μαρία Στ. Τσατσοπούλου. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-sm font-bold text-blue-900 hover:text-blue-700 transition-colors"
          >
            Επιστροφή στην κορυφή
            <div className="h-8 w-8 rounded-full bg-blue-50 flex items-center justify-center group-hover:-translate-y-1 transition-transform">
              <ArrowUp className="h-4 w-4" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
