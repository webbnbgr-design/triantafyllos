import { motion } from "motion/react";
import { 
  Scale, 
  Gavel, 
  Users, 
  Briefcase, 
  MapPin, 
  Phone, 
  Star, 
  Quote, 
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";

const services = [
  {
    title: "Ποινικό Δίκαιο",
    icon: <Gavel className="w-8 h-8" />,
    description: "Παρέχουμε πλήρη υπεράσπιση και εκπροσώπηση σε κάθε στάδιο της ποινικής διαδικασίας. Από την προκαταρκτική εξέταση έως την ακροαματική διαδικασία, στεκόμαστε δίπλα σας με στρατηγική και αποφασιστικότητα, προστατεύοντας τα δικαιώματά σας."
  },
  {
    title: "Αστικό Δίκαιο",
    icon: <Users className="w-8 h-8" />,
    description: "Διαχειριζόμαστε υποθέσεις που αφορούν οικογενειακές διαφορές, κληρονομικά ζητήματα, συμβόλαια και εμπράγματο δίκαιο. Η προσέγγισή μας εστιάζει στην επίλυση διαφορών με γνώμονα το δικό σας συμφέρον και την εξασφάλιση των προσωπικών σας σχέσεων."
  },
  {
    title: "Εμπορικό Δίκαιο",
    icon: <Briefcase className="w-8 h-8" />,
    description: "Υποστηρίζουμε επιχειρήσεις και εμπόρους σε εταιρικές υποθέσεις, εμπορικές συμβάσεις και διαφορές. Στόχος μας είναι η νομική θωράκιση της δραστηριότητάς σας και η αποτελεσματική αντιμετώπιση προκλήσεων στο σύγχρονο επιχειρηματικό περιβάλλον."
  }
];

const reviews = [
  {
    name: "Γιώργος Π.",
    text: "Εξαιρετικός επαγγελματίας. Με βοήθησε σε μια πολύ δύσκολη υπόθεση με απόλυτη ειλικρίνεια και αποτελεσματικότητα.",
    rating: 5
  },
  {
    name: "Μαρία Κ.",
    text: "Ο κ. Τριανταφύλλου βλέπει πρώτα τον άνθρωπο. Αισθάνθηκα ασφάλεια από την πρώτη στιγμή της συνεργασίας μας.",
    rating: 5
  },
  {
    name: "Νίκος Σ.",
    text: "Άμεση ανταπόκριση και βαθιά γνώση του αντικειμένου. Το γραφείο του είναι η πρώτη μου επιλογή για κάθε νομικό ζήτημα.",
    rating: 5
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-amber-100 selection:text-amber-900">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2">
              <Scale className="w-8 h-8 text-amber-600" />
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-slate-900 uppercase">Τριανταφύλλου Αστέριος</span>
                <span className="text-xs font-medium text-amber-700 uppercase tracking-widest">Δικηγόρος</span>
              </div>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-sm font-medium hover:text-amber-600 transition-colors">Αρχική</a>
              <a href="#services" className="text-sm font-medium hover:text-amber-600 transition-colors">Υπηρεσίες</a>
              <a href="#reviews" className="text-sm font-medium hover:text-amber-600 transition-colors">Κριτικές</a>
              <a href="#contact" className="text-sm font-medium hover:text-amber-600 transition-colors">Επικοινωνία</a>
              <a 
                href="tel:+302100000000" 
                className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
              >
                Κλήση Τώρα
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-slate-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-b border-slate-200 px-4 py-6 flex flex-col gap-4"
          >
            <a href="#home" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">Αρχική</a>
            <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">Υπηρεσίες</a>
            <a href="#reviews" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">Κριτικές</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">Επικοινωνία</a>
            <a href="tel:+302100000000" className="bg-amber-600 text-white px-6 py-3 rounded-xl text-center font-bold">
              Κλήση Τώρα
            </a>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-10 pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-amber-400 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-slate-400 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-6">
                Νομική Υποστήριξη με <span className="text-amber-600 italic">Ανθρώπινο</span> Πρόσωπο
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed mb-8 max-w-xl">
                Το γραφείο μας αναλαμβάνει υποθέσεις σε όλο το φάσμα του δικαίου, δίνοντας έμφαση στην προσωπική ενασχόληση με κάθε φάκελο. Για εμάς, κάθε πελάτης είναι πρώτα άνθρωπος και μετά υπόθεση.
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="tel:+302100000000" 
                  className="bg-slate-900 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-slate-800 transition-all flex items-center gap-2 shadow-xl shadow-slate-200"
                >
                  <Phone className="w-5 h-5" />
                  Άμεση Επικοινωνία
                </a>
                <a 
                  href="#services" 
                  className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-full text-lg font-bold hover:bg-slate-50 transition-all flex items-center gap-2"
                >
                  Οι Υπηρεσίες μας
                  <ChevronRight className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative group">
                <img 
                  src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1000" 
                  alt="Law Office"
                  className="w-full h-full object-cover grayscale-[0.2] group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <p className="text-sm font-medium uppercase tracking-widest text-amber-400 mb-2">Εμπειρία & Αφοσίωση</p>
                  <p className="text-2xl font-bold italic">"Η δικαιοσύνη είναι η σταθερή και διαρκής θέληση να αποδίδεται στον καθένα το δίκαιό του."</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-4 tracking-tight">Τομείς Εξειδίκευσης</h2>
            <div className="w-20 h-1.5 bg-amber-600 mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-amber-200 hover:shadow-xl hover:shadow-amber-500/5 transition-all group"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-amber-600 shadow-sm mb-6 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-500 via-transparent to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4 tracking-tight">Τι λένε οι πελάτες μας</h2>
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-700 relative"
              >
                <Quote className="absolute top-6 right-8 w-12 h-12 text-slate-700 opacity-50" />
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-lg text-slate-300 italic mb-6 leading-relaxed">
                  "{review.text}"
                </p>
                <p className="font-bold text-white tracking-wide">{review.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Location Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 rounded-[3rem] overflow-hidden shadow-2xl border border-slate-100">
            <div className="grid lg:grid-cols-2">
              <div className="p-12 lg:p-20">
                <h2 className="text-4xl font-bold text-slate-900 mb-8 tracking-tight">Επικοινωνήστε μαζί μας</h2>
                <div className="space-y-8">
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-amber-600 shadow-sm shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-900 mb-1">Διεύθυνση</h4>
                      <p className="text-slate-600">Λεωφόρος Αλεξάνδρας 52, Αθήνα</p>
                      <p className="text-slate-500 text-sm mt-1">(Πεδίον Άρεως / Εξάρχεια)</p>
                      <p className="text-amber-700 text-sm font-medium mt-2 italic">Εύκολη πρόσβαση από το κέντρο της Αθήνας.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-amber-600 shadow-sm shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-900 mb-1">Τηλέφωνο</h4>
                      <a href="tel:+302100000000" className="text-2xl font-bold text-slate-900 hover:text-amber-600 transition-colors">
                        +30 210 0000000
                      </a>
                      <p className="text-slate-500 text-sm mt-1">Καλέστε μας για να κλείσουμε το προσωπικό σας ραντεβού.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 p-8 bg-amber-50 rounded-3xl border border-amber-100">
                  <p className="text-amber-900 font-medium leading-relaxed">
                    Συζητήστε το πρόβλημά σας απευθείας με τον κ. Τριανταφύλλου. Κάθε υπόθεση εξετάζεται με τη δέουσα προσοχή και εχεμύθεια.
                  </p>
                  <a 
                    href="tel:+302100000000" 
                    className="mt-6 inline-flex items-center gap-2 bg-amber-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-amber-700 transition-all shadow-lg shadow-amber-200"
                  >
                    <Phone className="w-5 h-5" />
                    Κλήση για Ραντεβού
                  </a>
                </div>
              </div>

              <div className="relative min-h-[400px] bg-slate-200">
                {/* Placeholder for Map or Office Image */}
                <img 
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000" 
                  alt="Office Interior"
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-slate-900/20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <Scale className="w-6 h-6 text-amber-600" />
              <span className="text-lg font-bold text-white uppercase tracking-tight">Τριανταφύλλου Αστέριος</span>
            </div>
            <p className="text-sm">
              © {new Date().getFullYear()} Δικηγορικό Γραφείο Αστέριου Τριανταφύλλου. Με επιφύλαξη παντός δικαιώματος.
            </p>
            <div className="flex gap-6">
              <span className="text-xs uppercase tracking-widest font-bold text-slate-500">Αθήνα</span>
              <span className="text-xs uppercase tracking-widest font-bold text-slate-500">Λεωφόρος Αλεξάνδρας 52</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
