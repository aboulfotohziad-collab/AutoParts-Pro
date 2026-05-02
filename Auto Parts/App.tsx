import { useState, ReactNode } from 'react';
import { 
  Menu, 
  ShoppingCart, 
  Home, 
  Settings2, 
  Car, 
  History, 
  User, 
  Search, 
  ChevronRight, 
  Plus, 
  Filter, 
  Download, 
  ChevronLeft, 
  Check, 
  ArrowRight,
  Verified,
  Truck,
  Wrench,
  Clock,
  ShieldCheck,
  Star,
  StarHalf,
  Trash2,
  Minus,
  Briefcase
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { View, Vehicle, Part, ServiceRecord } from './types';

// Mock Data
const MOCK_VEHICLE: Vehicle = {
  id: '1',
  make: 'BMW',
  model: '3 Series',
  year: 2018,
  trim: '330i xDrive Sedan',
  color: 'Black Sapphire',
  mileage: 45000,
  healthScore: 94,
};

const MOCK_PARTS: Part[] = [
  {
    id: 'p1',
    name: 'Ceramic Performance Front Brake Pads',
    partNumber: 'BP-8842-BMW',
    price: 89.99,
    originalPrice: 114.00,
    status: 'In Stock',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCoyxz6917uZykFSeOI22fS6AH-Oarpo0DZl3RmmfF1haltiPR5ou38nnJSazFtdWEAYE86r5ho-w_30aXeWgnPzJ4gno9RJh2IF-uuej1RDMUkHoIQwviaOlePFiCxA2EeTNhunCj5s9WqSJmLhE9MaFfP5OL1_pTE3FwTfWaosXykNNOxa9MmnYLUvJ7OzLA9uUej06U_626BIyzxx9tSYs1bDNpIIKnbYxcze4INBYXn98-aVtgRGWMDz8812tvSX55S7K8Xpvbz',
    category: 'Brakes',
    compatibility: ['2018 BMW 3 Series'],
  },
  {
    id: 'p2',
    name: 'Cross-Drilled Vented Brake Rotor - Pair',
    partNumber: 'RT-5521-XDR',
    price: 215.50,
    status: 'In Stock',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8kaEyewx5MUnA_N_Jrs65xzvlTSUtMiT59WIchFq-vFACTtYNvNB46dWknqGMOp-NxHMTSrg9eOrVwtRbI57Elj5i6BWIqH8dBQIi0jQCWZDlBaOYHrCEKywTRbMV0csKniHgQ1SaNq-1CXIsmhaCXV63zEbIT9274oPVGFW1e40YaeWcrxb8T4-9bObYaOrTZv0wBMgCXUoN4ae840UuA8wK3henz7o2y8zzQVdGPbdPwXT-1-fSehW4LRoaPXrFvQNlHRLZBQMQ',
    category: 'Brakes',
    compatibility: ['2018 BMW 3 Series'],
  },
  {
    id: 'p3',
    name: 'High-Temp Dot 4 Synthetic Brake Fluid',
    partNumber: 'BF-DOT4-SYN',
    price: 18.25,
    status: 'Low Stock',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVvWRtei1CpmBdvgSaaFLecfc1J_qxBXM-XY3IQh9uEkihrc3sIOKMIckOLIr3uzC_B5cOaAjIewzIAFbfcHbzlhSdFyWOJui8BoJ8hW2jzPUUgTqUtn8QwRLVRO5GHh81xi7lxdU5dBXTeXbx76ltvzPS_pZzqKkqb6543MOPsp9Q5bZrMUzdOG6DxVKJUOyO5lDizDmiUpStAmqwqqmuNF4-bWB0QMrqsDLh-WDICtVZjUmvqp_3bMdNvFOcpTSgVakYShwVIooN',
    category: 'Fluids',
    compatibility: ['Universal fit for BMW models'],
  }
];

const MOCK_HISTORY: ServiceRecord[] = [
  {
    id: 's1',
    name: 'Full Synthetic Oil Change',
    date: 'June 12, 2023',
    location: 'AutoParts Pro Service Center #42',
    cost: 189.00,
    status: 'Completed',
    mileage: 15402,
    type: 'Oil Change',
  },
  {
    id: 's2',
    name: '4-Wheel Alignment & Balance',
    date: 'May 05, 2023',
    location: 'AutoParts Pro Service Center #42',
    cost: 245.00,
    status: 'Completed',
    mileage: 14800,
    type: 'Alignment',
  },
  {
    id: 's3',
    name: 'Brake Pad Replacement (Front)',
    date: 'Expected Oct 2023',
    location: 'AutoParts Pro Service Center #42',
    cost: 450.00,
    status: 'Scheduled',
    mileage: 18000,
    type: 'Brakes',
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<View>('home');
  const [cartCount, setCartCount] = useState(2);

  return (
    <div className="min-h-screen bg-surface flex flex-col pb-20 md:pb-0 md:pt-16">
      {/* Top App Bar */}
      <header className="fixed top-0 w-full h-16 bg-surface-container-lowest border-b border-outline-variant z-50 flex items-center justify-between px-margin-mobile md:px-margin-desktop">
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-surface-container transition-colors rounded-lg">
            <Menu className="w-6 h-6 text-primary" />
          </button>
          <h1 className="text-xl font-black uppercase tracking-tighter text-primary select-none">
            AutoParts Pro
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setActiveTab('cart')}
            className="p-2 hover:bg-surface-container transition-colors rounded-lg relative"
          >
            <ShoppingCart className="w-6 h-6 text-primary" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full" />
            )}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto overflow-x-hidden pt-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="w-full h-full"
          >
            {activeTab === 'home' && <HomeView onNavigate={setActiveTab} />}
            {activeTab === 'parts' && <PartsView onNavigate={setActiveTab} />}
            {activeTab === 'services' && <ServicesView onNavigate={setActiveTab} />}
            {activeTab === 'history' && <HistoryView />}
            {activeTab === 'profile' && <ProfileView />}
            {activeTab === 'cart' && <CartView onNavigate={setActiveTab} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation (Mobile Only) */}
      <nav className="fixed bottom-0 left-0 w-full h-20 bg-surface-container-lowest border-t border-outline-variant flex justify-around items-center px-2 py-2 md:hidden z-50">
        <NavButton 
          active={activeTab === 'home'} 
          icon={<Home />} 
          label="Home" 
          onClick={() => setActiveTab('home')} 
        />
        <NavButton 
          active={activeTab === 'parts'} 
          icon={<Settings2 />} 
          label="Parts" 
          onClick={() => setActiveTab('parts')} 
        />
        <NavButton 
          active={activeTab === 'services'} 
          icon={<Wrench />} 
          label="Services" 
          onClick={() => setActiveTab('services')} 
        />
        <NavButton 
          active={activeTab === 'history'} 
          icon={<History />} 
          label="History" 
          onClick={() => setActiveTab('history')} 
        />
        <NavButton 
          active={activeTab === 'profile'} 
          icon={<User />} 
          label="Profile" 
          onClick={() => setActiveTab('profile')} 
        />
      </nav>
    </div>
  );
}

function NavButton({ active, icon, label, onClick }: { active: boolean, icon: ReactNode, label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center justify-center flex-1 transition-all ${
        active ? 'text-primary' : 'text-on-surface-variant'
      }`}
    >
      <div className={`p-1.5 rounded-lg mb-1 transition-colors ${active ? 'bg-primary-container text-white' : ''}`}>
        {active ? icon : icon}
      </div>
      <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    </button>
  );
}

// --- VIEW COMPONENTS ---

function HomeView({ onNavigate }: { onNavigate: (v: View) => void }) {
  return (
    <div className="space-y-gutter px-margin-mobile pb-8">
      {/* Hero with Grid Pattern */}
      <section className="relative bg-primary-container rounded-xl overflow-hidden py-12 px-6 text-center shadow-xl">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg height="100%" width="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        <div className="relative z-10 max-w-lg mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8 tracking-tight">Find Parts for Your Vehicle</h2>
          <div className="space-y-3">
            <select className="w-full h-12 px-4 bg-white border border-outline-variant rounded-lg text-primary focus:ring-2 focus:ring-secondary outline-none appearance-none">
              <option disabled selected>Select Make</option>
              <option>BMW</option>
              <option>Toyota</option>
              <option>Honda</option>
            </select>
            <select className="w-full h-12 px-4 bg-white border border-outline-variant rounded-lg text-primary focus:ring-2 focus:ring-secondary outline-none appearance-none">
              <option disabled selected>Select Model</option>
              <option>3 Series</option>
              <option>X5</option>
              <option>M3</option>
            </select>
            <select className="w-full h-12 px-4 bg-white border border-outline-variant rounded-lg text-primary focus:ring-2 focus:ring-secondary outline-none appearance-none">
              <option disabled selected>Select Year</option>
              <option>2018</option>
              <option>2020</option>
              <option>2024</option>
            </select>
            <div className="flex items-center gap-4 py-2">
              <div className="h-[1px] flex-1 bg-white/20" />
              <span className="text-white/60 text-xs font-bold uppercase tracking-widest">OR</span>
              <div className="h-[1px] flex-1 bg-white/20" />
            </div>
            <div className="relative">
              <Search className="absolute left-4 top-3 h-6 w-6 text-outline" />
              <input 
                type="text" 
                placeholder="Search by part name or number..." 
                className="w-full h-12 pl-12 pr-4 bg-white border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary outline-none"
              />
            </div>
            <button 
              onClick={() => onNavigate('parts')}
              className="w-full h-14 mt-4 bg-white text-primary font-bold rounded-lg shadow-lg hover:bg-surface-container transition-all active:scale-[0.98] flex items-center justify-center gap-2"
            >
              SEARCH PARTS <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-6 opacity-80">
            <FeatureIcon icon={<Verified />} label="OEM Certified" />
            <FeatureIcon icon={<Truck />} label="Fast Delivery" />
            <FeatureIcon icon={<Wrench />} label="Expert Support" />
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section>
        <h3 className="text-xl font-bold mb-4">Popular Categories</h3>
        <div className="grid grid-cols-2 gap-4">
          <CategoryCard 
            label="Brakes & Rotors" 
            img="https://lh3.googleusercontent.com/aida-public/AB6AXuDIW_Rr77XObhfYhe6vmlEOr8rQGmMWNjcEBk_yOJFX6unjmvCKfs-ABizMj3h6Eq3CzkW0krE0dck38bqzw0N5damtGRbvkQM58P3MLoVHiFghJA2kQ9GEd7hs-B1UIkQe3Rpl8jDnG1JF5iFdflgL_Wsbi3QI64U4YwWV1pJuIqF3hEr3aOG47H3VAKBAZNEMwEBzGw-vWm6HsD2fUswHnWduMpu042sKeBzInPIoqVLgxon2J0YhKdBCAsBRYDpKgeYD-eIkg5zm" 
          />
          <CategoryCard 
            label="Engine Parts" 
            img="https://lh3.googleusercontent.com/aida-public/AB6AXuC3g6Vn7SJG6bxvB0p2zB2O_BgKuKCA1RQrR8op-o4FhOzYMELN4JNoO5J3w2PkT6lG_JcfKfuW6UJoq0yAylSNfVuGu9aQqMq8r3RNIKVm3rzHTKI-Er26vnkt5lI321IVDfnDXGIWUta4esBwW7D4dintnO92DL-A3Rtvl-8UQ2cT_kBhwyNQavHHtsEpjHWG_pQsn24QU-8-VmYy6eeQk2kMhPTC11tOOGATlWch3IfwlSJPNUaLEPcI_8jqhrYkelXqGuCUfmLd" 
          />
        </div>
      </section>
    </div>
  );
}

function FeatureIcon({ icon, label }: { icon: ReactNode, label: string }) {
  return (
    <div className="flex items-center gap-2 text-white">
      <div className="w-5 h-5">{icon}</div>
      <span className="text-xs font-medium">{label}</span>
    </div>
  );
}

function CategoryCard({ label, img }: { label: string, img: string }) {
  return (
    <div className="group relative h-40 bg-surface-container rounded-xl overflow-hidden group cursor-pointer shadow-sm">
      <img src={img} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
        <span className="text-white font-bold text-sm tracking-wide">{label}</span>
      </div>
    </div>
  );
}

function PartsView({ onNavigate }: { onNavigate: (v: View) => void }) {
  const [showReviewModal, setShowReviewModal] = useState(false);

  return (
    <div className="pb-8">
      {/* Search & Filter Bar */}
      <div className="sticky top-16 bg-white border-b border-outline-variant px-margin-mobile py-4 z-40 space-y-3">
        <div className="flex flex-wrap gap-2">
          <div className="inline-flex items-center bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-bold">
            <Car className="w-3 h-3 mr-1" /> 2018 BMW 3 Series
          </div>
          <div className="inline-flex items-center bg-surface-container-high text-on-surface-variant px-3 py-1 rounded-full text-xs font-bold">
            Brakes <Plus className="w-3 h-3 ml-1 rotate-45" />
          </div>
        </div>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-primary">24 Results</h2>
          <button className="flex items-center gap-1 border border-outline px-3 py-1.5 rounded-lg text-sm font-bold">
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>
      </div>

      <div className="px-margin-mobile py-4 space-y-4">
        {MOCK_PARTS.map(part => (
          <div key={part.id} className="bg-white rounded-xl p-4 border border-outline-variant shadow-sm flex flex-col sm:flex-row gap-4">
            <div className="w-full sm:w-32 h-32 bg-surface-container-low rounded-lg overflow-hidden flex items-center justify-center p-2">
              <img src={part.image} className="max-w-full max-h-full object-contain" />
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-primary leading-tight">{part.name}</h3>
                <Star className="w-5 h-5 text-outline cursor-pointer" />
              </div>
              <p className="text-[10px] text-outline font-bold uppercase tracking-wider">PART #{part.partNumber}</p>
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                  part.status === 'In Stock' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {part.status.toUpperCase()}
                </span>
                <span className="text-xs text-on-surface-variant italic">Fits your vehicle</span>
              </div>
              <div className="flex items-end justify-between pt-2">
                <div>
                  <span className="text-xl font-black text-primary">${part.price}</span>
                  {part.originalPrice && (
                    <span className="text-xs text-outline line-through ml-2">${part.originalPrice}</span>
                  )}
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setShowReviewModal(true)}
                    className="h-10 px-3 border border-outline-variant rounded-lg text-xs font-bold text-on-surface-variant hover:bg-surface-container transition-colors"
                  >
                    Reviews
                  </button>
                  <button 
                    onClick={() => onNavigate('cart')}
                    className="bg-primary text-white h-10 px-4 rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-primary-container transition-colors"
                  >
                    <ShoppingCart className="w-4 h-4" /> Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {showReviewModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm p-margin-mobile flex items-end md:items-center justify-center"
          >
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="bg-primary-container text-white w-full max-w-lg rounded-t-2xl md:rounded-xl overflow-hidden"
            >
              <div className="p-6 border-b border-white/10 flex justify-between items-center">
                <h3 className="font-bold">Write a Review</h3>
                <button onClick={() => setShowReviewModal(false)} className="p-2 hover:bg-white/10 rounded-full">
                  <Plus className="w-6 h-6 rotate-45" />
                </button>
              </div>
              <div className="p-6 space-y-6">
                <div className="flex items-center gap-4 bg-slate-800/40 p-3 rounded-lg border border-slate-700/50">
                  <div className="w-12 h-12 bg-white rounded overflow-hidden">
                    <img src={MOCK_PARTS[0].image} className="w-full h-full object-contain" />
                  </div>
                  <div className="text-sm">
                    <p className="font-bold leading-none">{MOCK_PARTS[0].name}</p>
                    <p className="text-xs opacity-60 mt-1">#CP-992-FRONT</p>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-xs font-bold uppercase tracking-widest opacity-60 mb-3">Rate this part</p>
                  <div className="flex justify-center gap-2 text-amber-400">
                    <Star fill="currentColor" />
                    <Star fill="currentColor" />
                    <Star fill="currentColor" />
                    <Star fill="currentColor" />
                    <Star />
                  </div>
                </div>
                <input 
                  type="text" 
                  placeholder="Review Title" 
                  className="w-full h-12 bg-slate-800 border border-slate-700 rounded-lg px-4 text-sm focus:ring-2 focus:ring-secondary outline-none"
                />
                <textarea 
                  placeholder="Your experience..." 
                  className="w-full h-32 bg-slate-800 border border-slate-700 rounded-lg p-4 text-sm focus:ring-2 focus:ring-secondary outline-none resize-none"
                />
                <button 
                  onClick={() => setShowReviewModal(false)}
                  className="w-full h-14 bg-white text-primary font-bold rounded-lg shadow-lg active:scale-95 transition-all"
                >
                  Submit Review
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ServicesView({ onNavigate }: { onNavigate: (v: View) => void }) {
  const [step, setStep] = useState(2);

  return (
    <div className="px-margin-mobile py-8 space-y-8 pb-32">
      {/* Progress */}
      <div className="max-w-md mx-auto relative flex items-center justify-between">
        <div className="absolute top-5 left-0 w-full h-0.5 bg-surface-container-highest -z-10" />
        <StepIndicator active={step >= 1} completed={step > 1} label="Select" num={1} />
        <StepIndicator active={step >= 2} completed={step > 2} label="Schedule" num={2} />
        <StepIndicator active={step >= 3} completed={step > 3} label="Confirm" num={3} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Left Col */}
        <div className="lg:col-span-8 space-y-gutter">
          <section className="bg-white p-6 rounded-xl border border-outline-variant shadow-sm">
            <h3 className="text-lg font-bold mb-4">Current Vehicle</h3>
            <div className="p-4 bg-surface-container rounded-lg flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary-container rounded flex items-center justify-center text-white">
                  <Car />
                </div>
                <div>
                  <p className="font-bold text-sm">2018 BMW 3 Series</p>
                  <p className="text-xs text-on-surface-variant">330i xDrive Sedan • Black Sapphire</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-outline" />
            </div>
          </section>

          <section className="bg-white p-6 rounded-xl border border-outline-variant shadow-sm">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold">Select Date</h3>
                  <div className="flex gap-2">
                    <ChevronLeft className="w-5 h-5" />
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center font-bold text-[10px] text-outline mb-2">
                  <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: 31 }).map((_, i) => (
                    <button 
                      key={i} 
                      className={`h-10 rounded-lg text-xs font-bold transition-colors ${
                        i+1 === 10 ? 'bg-primary text-white' : 'hover:bg-surface-container'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              </div>
              <div className="w-px bg-outline-variant hidden md:block" />
              <div className="flex-1">
                <h3 className="font-bold mb-4">Select Time</h3>
                <div className="space-y-4">
                  <TimeGroup label="Morning" times={['08:00 AM', '09:30 AM', '10:45 AM']} selected="09:30 AM" />
                  <TimeGroup label="Afternoon" times={['01:00 PM', '02:30 PM', '04:15 PM']} />
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Col / Summary */}
        <div className="lg:col-span-4">
          <div className="bg-primary text-white p-6 rounded-xl shadow-xl space-y-6">
            <h3 className="text-lg font-bold border-b border-white/20 pb-4">Appointment Summary</h3>
            <SummaryItem icon={<Wrench />} label="Service" val="Full Engine Diagnostic" sub="$189.00 Est." />
            <SummaryItem icon={<Clock />} label="Schedule" val="Wednesday, Oct 10th" sub="09:30 AM (90 mins)" />
            <div className="pt-4 border-t border-white/20">
              <div className="flex justify-between items-end mb-6">
                <span className="text-sm opacity-80">Estimated Total</span>
                <span className="text-2xl font-black">$189.00</span>
              </div>
              <button className="w-full h-12 bg-white text-primary font-bold rounded-lg hover:bg-surface transition-colors flex items-center justify-center gap-2">
                Review Appointment <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StepIndicator({ active, completed, label, num }: { active: boolean, completed: boolean, label: string, num: number }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ring-4 ring-surface ${
        completed ? 'bg-primary text-white' : active ? 'bg-primary text-white' : 'bg-surface-container-highest text-outline'
      }`}>
        {completed ? <Check className="w-4 h-4" /> : num}
      </div>
      <span className={`text-[10px] font-bold uppercase ${active ? 'text-primary' : 'text-outline'}`}>{label}</span>
    </div>
  );
}

function TimeGroup({ label, times, selected }: { label: string, times: string[], selected?: string }) {
  return (
    <div>
      <p className="text-[10px] text-outline font-bold uppercase mb-2">{label}</p>
      <div className="flex flex-wrap gap-2">
        {times.map(t => (
          <button key={t} className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold ${
            t === selected ? 'bg-primary-container text-white border-primary' : 'bg-white border-outline-variant'
          }`}>
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

function SummaryItem({ icon, label, val, sub }: { icon: ReactNode, label: string, val: string, sub: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="text-on-primary-fixed">{icon}</div>
      <div>
        <p className="text-[10px] text-white/60 font-bold uppercase">{label}</p>
        <p className="font-bold text-sm tracking-tight">{val}</p>
        <p className="text-xs text-white/80">{sub}</p>
      </div>
    </div>
  );
}

function HistoryView() {
  return (
    <div className="px-margin-mobile py-8 space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-3xl font-black text-primary">Service History</h2>
          <p className="text-sm text-on-surface-variant">Records for 2018 BMW 3 Series</p>
        </div>
        <div className="bg-surface-container-low px-3 py-1.5 rounded font-bold text-xs border border-outline-variant flex items-center gap-2">
          <Car className="w-4 h-4" /> GARAGE: BMW-4500
        </div>
      </div>

      <div className="bg-primary text-white rounded-xl p-8 flex flex-col md:flex-row items-center gap-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl" />
        <div className="text-center md:text-left z-10">
          <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">Vehicle Health Score</span>
          <div className="flex items-baseline justify-center md:justify-start gap-1">
            <span className="text-6xl font-black tracking-tighter">94</span>
            <span className="text-xl font-bold opacity-40">/100</span>
          </div>
          <p className="text-xs text-white/70 max-w-[200px] mt-2">Condition is excellent. Maintenance recommended in 2,450 miles.</p>
        </div>
        <div className="flex-1 w-full h-32 flex items-end gap-1.5 z-10">
          {[80, 85, 75, 90, 100].map((h, i) => (
            <div key={i} className={`flex-1 rounded-t-sm transition-all duration-1000 ${i === 4 ? 'bg-white' : 'bg-white/20'}`} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-lg">Recent Records</h3>
        {MOCK_HISTORY.map(record => (
          <div key={record.id} className="bg-white border border-outline-variant rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 bg-surface-container rounded-lg flex items-center justify-center text-primary">
                {record.type === 'Oil Change' ? <Clock /> : record.type === 'Brakes' ? <Wrench /> : <History />}
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-primary">{record.name}</h4>
                <p className="text-xs text-on-surface-variant">{record.date} • {record.location}</p>
                <div className="flex gap-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                    record.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {record.status}
                  </span>
                  <span className="text-[10px] font-bold bg-surface-container px-2 py-0.5 rounded-full text-outline uppercase">{record.mileage} MI</span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between md:flex-col md:items-end border-t md:border-0 pt-4 md:pt-0">
              <div className="text-right">
                <p className="text-[10px] font-bold text-outline uppercase">Cost</p>
                <p className="font-black text-lg">${record.cost}</p>
              </div>
              <button className="flex items-center gap-1 text-primary text-xs font-bold hover:underline">
                <Download className="w-3 h-3" /> Invoice
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProfileView() {
  return (
    <div className="px-margin-mobile py-8 space-y-8 pb-32">
      <header className="bg-white rounded-xl p-6 border border-outline-variant shadow-sm flex flex-col md:flex-row items-center gap-6">
        <div className="relative">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-surface-container">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA56utQuUYMQd3_lKrra7kd_-6xkFUzwCbd2VjgZIkMilkQSOFCb-8FM-JZmVNEB7K9nJwUOp6xCA40lizu936UhnTgkb_VprbE3P2u76Fnei63MvIpXkXBFFFUcFX7MDYKyjY_7G5yFIqC-6tkrotCkKLHmbksL1T-UKcP7CIfsYGDO0KpoiKTSmkW2TfiO3ozhhtrIgf_q6qsJiGa1uMAyxoyulySCrv7g0zT9n5_Sc9vebpMobkc-YJ-MU-3Wl8ZhucZ_0rRoJ6v" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-0 right-0 bg-primary p-1 rounded-full border-2 border-white text-white">
            <Verified className="w-4 h-4" />
          </div>
        </div>
        <div className="flex-grow text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center gap-2 mb-1">
            <h2 className="text-2xl font-black text-primary">Marcus Rennert</h2>
            <span className="inline-flex px-2 py-0.5 bg-secondary-container text-on-secondary-container text-[10px] font-bold rounded uppercase tracking-widest">Pro Member</span>
          </div>
          <p className="text-sm text-on-surface-variant">Member since October 2021 • m.rennert@bmw-pro.com</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ProfileCard icon={<Car />} label="My Garage" value="2 Vehicles" sub="2018 BMW 330i, 2021 Porsche 911" />
        <ProfileCard icon={<Briefcase />} label="Orders" value="1 Active" sub="Brake Pads arriving Friday" />
        <ProfileCard icon={<History />} label="Services" value="12 Completed" sub="Last: Oil Change (June 2023)" />
        <ProfileCard icon={<ShieldCheck />} label="Account & Security" value="Verified" sub="Two-factor authentication active" />
      </div>
    </div>
  );
}

function ProfileCard({ icon, label, value, sub }: { icon: ReactNode, label: string, value: string, sub: string }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-outline-variant shadow-sm hover:border-primary transition-colors cursor-pointer group">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-10 h-10 bg-surface-container flex items-center justify-center rounded-lg text-primary group-hover:bg-primary group-hover:text-white transition-colors">
          {icon}
        </div>
        <span className="font-bold text-sm">{label}</span>
      </div>
      <p className="text-xl font-black text-primary">{value}</p>
      <p className="text-xs text-on-surface-variant mt-1">{sub}</p>
    </div>
  );
}

function CartView({ onNavigate }: { onNavigate: (v: View) => void }) {
  return (
    <div className="px-margin-mobile py-8 pb-32">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-4">
          <h2 className="text-3xl font-black text-primary mb-8">Shopping Cart</h2>
          {MOCK_PARTS.slice(0, 2).map((part, i) => (
            <div key={part.id} className="bg-white border border-outline-variant rounded-xl p-4 flex gap-4 shadow-sm">
              <div className="w-24 h-24 bg-surface-container flex-shrink-0 rounded-lg overflow-hidden flex items-center justify-center p-2">
                <img src={part.image} className="max-w-full max-h-full object-contain" />
              </div>
              <div className="flex-grow flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-sm tracking-tight">{part.name}</h3>
                    <p className="text-[10px] text-outline font-bold uppercase tracking-wider">#{part.partNumber}</p>
                  </div>
                  <button className="text-error hover:bg-error-container p-2 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex justify-between items-center mt-4">
                  <div className="flex items-center bg-surface-container rounded-lg border border-outline-variant">
                    <button className="p-1 px-2"><Minus className="w-3 h-3" /></button>
                    <span className="px-3 font-bold text-sm">{i + 1}</span>
                    <button className="p-1 px-2"><Plus className="w-3 h-3" /></button>
                  </div>
                  <span className="font-black text-lg text-primary">${part.price}</span>
                </div>
              </div>
            </div>
          ))}
          <button 
            onClick={() => onNavigate('parts')}
            className="w-full h-12 flex items-center justify-center gap-2 text-primary font-bold text-sm hover:underline mt-4"
          >
            <ChevronLeft className="w-4 h-4" /> Continue Shopping
          </button>
        </div>

        <div className="lg:col-span-4">
          <div className="bg-white border border-outline-variant rounded-xl p-8 shadow-sm space-y-6 sticky top-24">
            <h3 className="text-xl font-bold border-b border-outline-variant pb-4">Order Summary</h3>
            <div className="space-y-4">
              <SummaryRow label="Subtotal" val="$305.49" />
              <SummaryRow label="Shipping" val="Free" highlight />
              <SummaryRow label="Estimated Tax" val="$24.44" />
              <div className="pt-4 border-t border-outline-variant">
                <div className="flex justify-between items-end">
                  <span className="font-bold text-primary">Total</span>
                  <span className="text-3xl font-black text-primary">$329.93</span>
                </div>
              </div>
            </div>
            <button className="w-full h-14 bg-primary text-white font-bold rounded-xl shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2">
              CHECKOUT <ArrowRight className="w-4 h-4" />
            </button>
            <div className="p-4 bg-surface-container-low border border-dashed border-outline-variant rounded-lg text-center">
              <span className="text-xs font-bold text-outline uppercase tracking-widest">Apply Promo Code</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryRow({ label, val, highlight }: { label: string, val: string, highlight?: boolean }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-sm text-on-surface-variant font-medium">{label}</span>
      <span className={`font-bold text-sm ${highlight ? 'text-green-600' : 'text-primary'}`}>{val}</span>
    </div>
  );
}

 