import React, { useState } from 'react';
import { useI18n } from '../i18n/I18nContext';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Code2,
  Megaphone,
  Coins,
  HeartPulse,
  Cpu,
  Radio,
  Wrench,
  Users,
  Scale,
  TrendingUp,
  Laptop,
  GraduationCap,
  ShieldCheck,
  Car,
  PhoneCall,
  Truck,
  Server,
  Smartphone,
  Headphones,
  Landmark,
  Crown,
  Target,
  UserCog,
  Layers,
  Factory,
  Zap,
  Cog,
  FileText,
  Package,
  Building2,
  Hammer,
  Globe,
  BarChart3,
  Utensils,
  Wifi,
  Search,
  CheckCircle2,
  Sparkles,
  Mail,
  Upload
} from 'lucide-react';
import CvUploadModal from './CvUploadModal';

const INDUSTRY_CARDS = [
  { name: 'Consulting', icon: Briefcase, color: 'from-blue-500 to-indigo-600', image: '/assets/industries/consulting.jpg' },
  { name: 'Development', icon: Code2, color: 'from-purple-500 to-indigo-600', image: '/assets/industries/development.jpg' },
  { name: 'Branding', icon: Megaphone, color: 'from-pink-500 to-rose-600', image: '/assets/industries/branding.jpg' },
  { name: 'Capital', icon: Coins, color: 'from-amber-500 to-orange-600', image: '/assets/industries/capital.png' },
  { name: 'Health Care', icon: HeartPulse, color: 'from-rose-500 to-red-600', image: '/assets/industries/healthcare.png' },
  { name: 'IT', icon: Cpu, color: 'from-cyan-500 to-blue-600', image: '/assets/industries/it.jpg' },
  { name: 'Tele-Communication', icon: Radio, color: 'from-indigo-500 to-violet-600', image: '/assets/industries/tele-communication.jpg' },
  { name: 'Engineering / Manufacturing', icon: Wrench, color: 'from-slate-600 to-slate-800', image: '/assets/industries/engineering.jpg' },
  { name: 'Human Resource', icon: Users, color: 'from-emerald-500 to-teal-600', image: '/assets/industries/hr.jpg' },
  { name: 'Legal', icon: Scale, color: 'from-amber-600 to-yellow-700', image: '/assets/industries/legal.jpg' },
  { name: 'Marketing and Advertisement', icon: TrendingUp, color: 'from-fuchsia-500 to-purple-600', image: '/assets/industries/marketing.jpg' },
  { name: 'Technology', icon: Laptop, color: 'from-sky-500 to-blue-600', image: '/assets/industries/technology.jpg' },
  { name: 'Education and E-Learning', icon: GraduationCap, color: 'from-indigo-500 to-blue-600', image: '/assets/industries/education.jpg' },
  { name: 'Insurance', icon: ShieldCheck, color: 'from-teal-500 to-emerald-600', image: '/assets/industries/insurance.jpg' },
  { name: 'Automotive', icon: Car, color: 'from-red-500 to-orange-600', image: '/assets/industries/automotive.jpg' },
  { name: 'Telecommunication', icon: PhoneCall, color: 'from-violet-500 to-purple-600', image: '/assets/industries/telecommunication.jpg' },
  { name: 'Procurement and Supply Chain', icon: Truck, color: 'from-blue-600 to-cyan-600', image: '/assets/industries/supply-chain.jpg' },
  { name: 'IT Infrastructure', icon: Server, color: 'from-slate-700 to-indigo-700', image: '/assets/industries/it-infrastructure.jpg' },
  { name: 'Mobile Tech', icon: Smartphone, color: 'from-cyan-500 to-teal-600', image: '/assets/industries/mobile-tech.jpg' },
  { name: 'ITeS', icon: Headphones, color: 'from-purple-500 to-pink-600', image: '/assets/industries/ites.jpg' },
  { name: 'Fintech', icon: Landmark, color: 'from-emerald-600 to-cyan-600', image: '/assets/industries/fintech.jpg' },
  { name: 'Top Management', icon: Crown, color: 'from-amber-500 to-rose-500', image: '/assets/industries/top-management.jpg' },
  { name: 'Strategic Management', icon: Target, color: 'from-indigo-600 to-purple-700', image: '/assets/industries/strategic-management.png' },
  { name: 'Executive Management', icon: UserCog, color: 'from-blue-600 to-indigo-700', image: '/assets/industries/executive-management.png' },
  { name: 'Supportive Management', icon: Layers, color: 'from-teal-500 to-blue-600', image: '/assets/industries/supportive-management.png' },
  { name: 'Textile Industries', icon: Factory, color: 'from-rose-500 to-pink-600', image: '/assets/industries/textile.jpg' },
  { name: 'Electric & Power Industries', icon: Zap, color: 'from-yellow-500 to-amber-600', image: '/assets/industries/electric-power.jpg' },
  { name: 'Auto-Mobile Industries', icon: Cog, color: 'from-blue-500 to-slate-700', image: '/assets/industries/automobile.jpg' },
  { name: 'Paper Industries', icon: FileText, color: 'from-emerald-500 to-green-600', image: '/assets/industries/paper.png' },
  { name: 'Plastic Industries', icon: Package, color: 'from-sky-500 to-indigo-600', image: '/assets/industries/plastic.jpg' },
  { name: 'Real Estate / Construction', icon: Building2, color: 'from-orange-500 to-red-600', image: '/assets/industries/real-estate.png' },
  { name: 'Manufacturing', icon: Factory, color: 'from-indigo-500 to-slate-700', image: '/assets/industries/manufacturing.jpg' },
  { name: 'Heavy Equipment / Engineering', icon: Hammer, color: 'from-amber-600 to-stone-700', image: '/assets/industries/heavy-equipment.jpg' },
  { name: 'BPO / ITES', icon: Globe, color: 'from-cyan-600 to-blue-700', image: '/assets/industries/bpo-ites.png' },
  { name: 'KPO Industry', icon: BarChart3, color: 'from-violet-600 to-indigo-600', image: '/assets/industries/kpo.jpg' },
  { name: 'Legal Industry', icon: Scale, color: 'from-slate-600 to-amber-700', image: '/assets/industries/legal-industry.png' },
  { name: 'Food and Beverage Industry', icon: Utensils, color: 'from-emerald-500 to-lime-600', image: '/assets/industries/food-beverage.png' },
  { name: 'Telecom Industry', icon: Wifi, color: 'from-blue-500 to-purple-600', image: '/assets/industries/telecom-industry.png' },
  { name: 'LPO Recruitment Services', icon: Users, color: 'from-pink-500 to-indigo-600', image: '/assets/industries/lpo-recruitment.jpg' },
  { name: 'Information Technology (I.T.)', icon: Cpu, color: 'from-blue-600 to-cyan-500', image: '/assets/industries/it-sector.jpg' },
  { name: 'Finance', icon: Coins, color: 'from-emerald-600 to-teal-700', image: '/assets/industries/finance.jpg' }
];

const ROLE_CARDS = [
  { title: 'Director', icon: Crown, tag: 'Executive Leadership', image: '/assets/roles/role-1.jpg' },
  { title: 'Executive Director', icon: Building2, tag: 'Board & Strategy', image: '/assets/roles/role-2.png' },
  { title: 'Associate Director', icon: Target, tag: 'Practice Head', image: '/assets/roles/role-3.jpg' },
  { title: 'President Engg.', icon: Cpu, tag: 'Engineering Head', image: '/assets/roles/role-4.jpg' },
  { title: 'Vice President', icon: TrendingUp, tag: 'Business Unit Lead', image: '/assets/roles/role-5.jpg' },
  { title: 'Associate Vice President', icon: Briefcase, tag: 'Operations & Growth', image: '/assets/roles/role-6.png' },
  { title: 'Website Development', icon: Code2, tag: 'Full Stack & UI', image: '/assets/roles/role-7.jpg' },
  { title: 'Consultancy Services', icon: Users, tag: 'Advisory & Talent', image: '/assets/roles/role-8.jpg' },
  { title: 'Associate General Manager / Project Leader', icon: Layers, tag: 'Program Delivery', image: '/assets/roles/role-9.jpg' },
  { title: 'Senior Manager / Senior Team Leader', icon: UserCog, tag: 'Team Operations', image: '/assets/roles/role-10.jpg' },
  { title: 'Manager / Team Leader', icon: ShieldCheck, tag: 'Mid-Senior Lead', image: '/assets/roles/role-11.jpg' },
  { title: 'Dy. Manager / Senior Developer', icon: Laptop, tag: 'Tech & Delivery', image: '/assets/roles/role-12.jpg' },
  { title: 'Associate Manager / Developer', icon: Wrench, tag: 'Core Engineering', image: '/assets/roles/role-13.jpg' },
  { title: 'Senior Executive or Engineer / Analyst', icon: BarChart3, tag: 'Specialist', image: '/assets/roles/role-14.jpg' },
  { title: 'Executive or Engineer / Analyst', icon: Zap, tag: 'Associate', image: '/assets/roles/role-15.jpg' },
  { title: 'Junior Executive Engineer / Analyst', icon: GraduationCap, tag: 'Early Career', image: '/assets/roles/role-16.jpg' }
];

export default function IndustriesPage({ onBackHome }) {
  const { t } = useI18n();
  const [filterText, setFilterText] = useState('');
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [cvModalPreset, setCvModalPreset] = useState({ industry: '', role: '' });
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const openModal = (industry = '', role = '') => {
    setCvModalPreset({ industry, role });
    setCvModalOpen(true);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => setSubscribed(false), 4500);
  };

  const filteredIndustries = INDUSTRY_CARDS.filter((item) =>
    item.name.toLowerCase().includes(filterText.toLowerCase().trim())
  );

  return (
    <div className="pt-20 sm:pt-24 pb-16 relative z-10">
      {/* =========================================================================
          1. HERO BANNER ("Industries | Home | Industries")
         ========================================================================= */}
      <section className="relative overflow-hidden border-b border-indigo-200/70 dark:border-purple-500/30">
        {/* Clear Overhead Office Photo */}
        <img
          src="/assets/industries-hero-bg.jpg"
          alt="Industries Hero"
          className="absolute inset-0 w-full h-full object-cover object-[50%_22%]"
        />
        {/* Balanced Dark Overlay so Photo & Centered Title Stay Crystal Clear */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/30 to-slate-950/45"
        />

        {/* Subtle Floating Glow Orbs */}
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#2c60ea]/20 blur-3xl animate-pulse pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#783cec]/20 blur-3xl animate-pulse pointer-events-none"
        />

        <button
          type="button"
          onClick={onBackHome}
          className="absolute top-4 left-4 sm:top-5 sm:left-6 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-950/55 hover:bg-slate-950/80 text-white border border-white/25 backdrop-blur-md transition-all cursor-pointer shadow-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t('common.backToHome', 'Back to Home')}</span>
        </button>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 sm:py-40 lg:py-48">

          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.65)] mb-3">
              {t('industries.heading', 'Industries')}
            </h1>
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-950/45 backdrop-blur-md border border-white/15 text-xs sm:text-sm font-semibold text-white shadow-sm">
              <button
                type="button"
                onClick={onBackHome}
                className="hover:text-cyan-300 transition-colors cursor-pointer"
              >
                {t('industries.breadcrumbHome', 'Home')}
              </button>
              <span className="text-slate-300">|</span>
              <span className="text-cyan-300">{t('industries.breadcrumbCurrent', 'Industries')}</span>
            </div>

            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => openModal('', '')}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] shadow-[0_10px_30px_rgba(44,96,234,0.45)] hover:shadow-[0_14px_36px_rgba(120,60,236,0.55)] hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer border border-white/20"
              >
                <Upload className="w-4 h-4" />
                <span>{t('common.uploadYourJd', 'Upload Your JD')}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. SEARCH AND CONNECT WITH THE RIGHT CANDIDATES (41 INDUSTRY CARDS)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display tracking-tight leading-[1.15] text-slate-900 dark:text-white mb-4">
              Search and{' '}
              <span className="bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] bg-clip-text text-transparent">
                connect
              </span>{' '}
              with the right candidates
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Explore specialized white-collar talent across 41+ industry verticals. Click any sector below to connect with vetted professionals or submit your profile directly.
            </p>
          </div>

          {/* Interactive Filter Search Box & Upload JD Button */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 dark:text-cyan-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                placeholder="Filter industries..."
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-300 dark:border-purple-500/40 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-cyan-400 shadow-sm"
              />
            </div>
            <button
              type="button"
              onClick={() => openModal('', '')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer shrink-0"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Your JD</span>
            </button>
          </div>
        </div>

        {/* 5-Column Industry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-6">
          {filteredIndustries.map((ind) => {
            const Icon = ind.icon;
            return (
              <button
                key={ind.name}
                type="button"
                onClick={() => openModal(ind.name, '')}
                className="group relative overflow-hidden rounded-2xl p-6 bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-cyan-400/70 shadow-sm hover:shadow-xl dark:hover:shadow-[0_0_28px_rgba(34,211,238,0.2)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center justify-center text-center min-h-[164px] cursor-pointer"
              >
                {/* Top animated accent line */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                />

                {ind.image ? (
                  <div className="w-20 h-16 rounded-xl overflow-hidden shadow-md mb-4 border border-slate-200/80 dark:border-slate-700/80 group-hover:scale-105 transition-transform duration-300 bg-white">
                    <img
                      src={ind.image}
                      alt={ind.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div
                    className={`w-20 h-16 rounded-xl bg-gradient-to-br ${ind.color} text-white flex items-center justify-center shadow-md mb-4 group-hover:scale-105 transition-transform duration-300`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                )}

                <span className="font-display font-bold text-[13px] sm:text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-300 transition-colors leading-snug">
                  {ind.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          3. FIND THE ONE THAT'S RIGHT FOR YOU (16 ROLE CARDS)
         ========================================================================= */}
      <section className="border-t border-indigo-200/70 dark:border-purple-500/25 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-2xl sm:text-4xl font-black font-display tracking-tight text-slate-900 dark:text-white">
              Find The{' '}
              <span className="bg-gradient-to-r from-[#2c60ea] to-[#783cec] bg-clip-text text-transparent">
                One
              </span>{' '}
              That&apos;s Right For{' '}
              <span className="bg-gradient-to-r from-[#783cec] to-[#ef4444] bg-clip-text text-transparent">
                You
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {ROLE_CARDS.map((item) => {
              const RoleIcon = item.icon;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => openModal('', item.title)}
                  className="group relative rounded-2xl p-6 bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-cyan-400/70 shadow-sm hover:shadow-xl dark:hover:shadow-[0_0_24px_rgba(120,60,236,0.22)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between gap-4 text-left cursor-pointer min-h-[152px]"
                >
                  <div className="flex items-start gap-4 w-full">
                    {item.image ? (
                      <div className="w-20 h-16 rounded-xl overflow-hidden border border-slate-200/80 dark:border-slate-700/80 shrink-0 shadow-sm group-hover:scale-105 transition-transform bg-white">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-20 h-16 rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-slate-800 dark:to-slate-900 border border-indigo-100 dark:border-slate-700/80 flex items-center justify-center text-indigo-600 dark:text-cyan-400 shrink-0 group-hover:scale-105 transition-transform">
                        <RoleIcon className="w-6 h-6" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0 pt-0.5">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-500 dark:text-cyan-400 block mb-1">
                        {item.tag}
                      </span>
                      <h3 className="font-display font-bold text-[15px] text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-300 transition-colors leading-snug">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center justify-end w-full">
                    <span className="w-8 h-8 rounded-full bg-gradient-to-r from-[#2c60ea] to-[#783cec] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:translate-x-1 transition-transform duration-300">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. SUBSCRIBE OUR NEWSLETTER BANNER
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="relative overflow-hidden rounded-3xl bg-white/95 dark:bg-[#0b1126]/95 border border-slate-200/90 dark:border-slate-700/80 border-l-4 border-l-[#2c60ea] dark:border-l-cyan-400 p-6 sm:p-10 shadow-md">
          {/* Subtle Ambient Corner Glow */}
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-gradient-to-br from-[#2c60ea]/10 via-[#783cec]/10 to-[#ef4444]/10 blur-2xl pointer-events-none"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="h-[2.5px] w-7 rounded-full bg-gradient-to-r from-[#2c60ea] to-[#783cec]" />
                <span className="inline-flex items-center gap-1.5 text-xs font-display font-black uppercase tracking-[0.2em] bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] bg-clip-text text-transparent">
                  <Sparkles className="w-3.5 h-3.5 text-[#2c60ea] dark:text-cyan-400" />
                  <span>Talent Network Updates</span>
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-slate-900 dark:text-white">
                Subscribe Our Newsletter
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Advertise your roles to top-tier professionals and stay connected with our curated white-collar talent database.
              </p>
            </div>

            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto"
            >
              <div className="relative flex-1 sm:w-72">
                <Mail className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email...."
                  className="w-full pl-11 pr-4 py-3.5 rounded-full bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#2c60ea] dark:focus:ring-cyan-400 shadow-sm"
                />
              </div>
              <button
                type="submit"
                className="px-7 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer shrink-0 flex items-center justify-center gap-2"
              >
                {subscribed ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                    <span>Subscribed</span>
                  </>
                ) : (
                  <span>Subscribe Now</span>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* CV Upload / Connect Modal */}
      <CvUploadModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        initialIndustry={cvModalPreset.industry}
        initialRole={cvModalPreset.role}
      />
    </div>
  );
}

