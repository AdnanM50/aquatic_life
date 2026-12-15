'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import {
  Sparkles,
  Tag,
  Copy,
  Check,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Zap,
  Award,
  Pause,
  Play,
  Flame,
  Clock,
  ShieldCheck,
  Gift,
  Snowflake,
  Moon,
  Crown,
} from 'lucide-react';

interface PromoPoster {
  id: string;
  category: 'black-friday' | 'eid' | 'christmas' | 'winter' | 'product';
  tagIcon: React.ReactNode;
  tag: string;
  discount: string;
  discountBadge: string;
  badgeTop: string;
  badgeBottom: string;
  titleKicker: string;
  title: string;
  titleHighlight: string;
  description: string;
  code: string;
  image: string;
  imageAlt: string;
  urgencyText: string;
  specs: { label: string; value: string }[];
  ctaText: string;
  ctaHref: string;
  theme: {
    bgGradient: string;
    ambientGlow1: string;
    ambientGlow2: string;
    accentColor: string;
    accentText: string;
    accentBorder: string;
    tabActiveBg: string;
    tabBadgeBg: string;
    pillBorder: string;
    ctaGradient: string;
    ctaGlow: string;
  };
}

const PROMO_POSTERS: PromoPoster[] = [
  {
    id: 'poster-black-friday',
    category: 'black-friday',
    tagIcon: <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />,
    tag: 'Black Friday Sale',
    discount: '60% OFF',
    discountBadge: 'MEGA 60% OFF',
    badgeTop: '⚡ BLACK FRIDAY ULTRA DROP',
    badgeBottom: 'Midnight Exclusive • Limited Stock',
    titleKicker: 'BIGGEST ANNUAL EVENT',
    title: 'MIDNIGHT CLEARANCE',
    titleHighlight: 'UP TO 60% OFF STOREWIDE',
    description:
      'Massive once-a-year aquatic clearance! Ultra-clear rimless biotope tanks, automated CO2 solenoid packages, high-flow canister filtration, and rare show specimens at record-low prices before the timer runs out.',
    code: 'BLACKFRIDAY60',
    image: '/betta-vertical.png',
    imageAlt: 'Black Friday Show Betta and Aquascape Deals',
    urgencyText: 'FLASH SALE ENDS TONIGHT',
    specs: [
      { label: 'Discount', value: 'Up to 60% Off' },
      { label: 'Shipping', value: 'Free Overnight Box' },
      { label: 'Stock', value: 'First 100 Orders Only' },
    ],
    ctaText: 'SHOP BLACK FRIDAY DEALS',
    ctaHref: '#products',
    theme: {
      bgGradient: 'from-[#05060a] via-[#100a02] to-[#040814]',
      ambientGlow1: 'bg-amber-500/15',
      ambientGlow2: 'bg-orange-600/20',
      accentColor: 'text-amber-400',
      accentText: 'text-amber-300',
      accentBorder: 'border-amber-500/40',
      tabActiveBg: 'bg-gradient-to-r from-amber-500/25 via-orange-500/20 to-amber-600/25 border-amber-400/60 text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.3)]',
      tabBadgeBg: 'bg-amber-400 text-slate-950',
      pillBorder: 'border-amber-400/40 text-amber-300 bg-amber-950/40',
      ctaGradient: 'from-amber-500 via-orange-500 to-red-600 hover:from-amber-400 hover:via-orange-400 hover:to-red-500',
      ctaGlow: 'shadow-amber-500/30',
    },
  },
  {
    id: 'poster-eid',
    category: 'eid',
    tagIcon: <Moon className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />,
    tag: 'Eid Celebration Sale',
    discount: '35% OFF',
    discountBadge: 'EID GIFT 35%',
    badgeTop: '🌙 EID MUBARAK SPECIAL',
    badgeBottom: 'Festive Blessing Gift Set Included',
    titleKicker: 'EID CELEBRATION RELEASE',
    title: 'FESTIVE ELEGANCE',
    titleHighlight: 'ROYAL BIOTOPE & BETTA GIFTS',
    description:
      'Celebrate Eid with elegance and living serenity. Specially curated complete nano planted setups, rare Halfmoon Bettas, and gift packages with premium halal nutrition formulas for aquatic lovers and families.',
    code: 'EIDMUBARAK35',
    image: '/betta-horizontal.png',
    imageAlt: 'Eid Mubarak Aquatic Gift Bundles',
    urgencyText: 'EID SPECIAL EDITION',
    specs: [
      { label: 'Savings', value: '35% Off Biotope Sets' },
      { label: 'Free Gift', value: 'Luxury Gift Box' },
      { label: 'Lineage', value: 'Royal Halfmoon Bettas' },
    ],
    ctaText: 'CLAIM EID BLESSING 35%',
    ctaHref: '#products',
    theme: {
      bgGradient: 'from-[#020d0a] via-[#041c14] to-[#010a12]',
      ambientGlow1: 'bg-emerald-500/15',
      ambientGlow2: 'bg-teal-500/20',
      accentColor: 'text-emerald-400',
      accentText: 'text-emerald-300',
      accentBorder: 'border-emerald-500/40',
      tabActiveBg: 'bg-gradient-to-r from-emerald-600/30 via-teal-600/20 to-emerald-500/30 border-emerald-400/60 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.3)]',
      tabBadgeBg: 'bg-emerald-400 text-slate-950',
      pillBorder: 'border-emerald-400/40 text-emerald-300 bg-emerald-950/40',
      ctaGradient: 'from-emerald-500 via-teal-500 to-cyan-600 hover:from-emerald-400 hover:via-teal-400 hover:to-cyan-500',
      ctaGlow: 'shadow-emerald-500/30',
    },
  },
  {
    id: 'poster-christmas',
    category: 'christmas',
    tagIcon: <Gift className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />,
    tag: 'Christmas Gala',
    discount: '45% OFF',
    discountBadge: 'HOLIDAY 45% OFF',
    badgeTop: '🎄 CHRISTMAS HOLIDAY GALA',
    badgeBottom: 'Guaranteed Delivery Before Christmas',
    titleKicker: 'HOLIDAY SPECTACULAR',
    title: 'CHRISTMAS WONDERLAND',
    titleHighlight: 'UNWRAP 45% HOLIDAY BUNDLES',
    description:
      'Unwrap underwater magic under your Christmas tree! High-density in-vitro tissue culture plants, precision Japanese aquascaping toolsets, and festive beginner-to-master nano bundles packed with holiday cheer.',
    code: 'XMASJOY45',
    image: '/plant-cutout.png',
    imageAlt: 'Christmas Holiday Aquascaping Bundles',
    urgencyText: 'LIMITED HOLIDAY STOCK',
    specs: [
      { label: 'Holiday Deal', value: '45% Off Bundles' },
      { label: 'Bonus Tool', value: 'Stainless Scissor Kit' },
      { label: 'Shipping', value: 'Express Holiday Freight' },
    ],
    ctaText: 'UNWRAP 45% CHRISTMAS DEALS',
    ctaHref: '#products',
    theme: {
      bgGradient: 'from-[#0b0306] via-[#1a060e] to-[#040e14]',
      ambientGlow1: 'bg-rose-500/18',
      ambientGlow2: 'bg-red-600/20',
      accentColor: 'text-rose-400',
      accentText: 'text-rose-300',
      accentBorder: 'border-rose-500/40',
      tabActiveBg: 'bg-gradient-to-r from-rose-600/30 via-red-600/20 to-rose-500/30 border-rose-400/60 text-rose-300 shadow-[0_0_20px_rgba(244,63,94,0.3)]',
      tabBadgeBg: 'bg-rose-500 text-white',
      pillBorder: 'border-rose-400/40 text-rose-300 bg-rose-950/40',
      ctaGradient: 'from-rose-500 via-red-600 to-amber-500 hover:from-rose-400 hover:via-red-500 hover:to-amber-400',
      ctaGlow: 'shadow-rose-500/30',
    },
  },
  {
    id: 'poster-winter',
    category: 'winter',
    tagIcon: <Snowflake className="w-3.5 h-3.5 text-sky-400" />,
    tag: 'Winter Warmth Sale',
    discount: '30% OFF',
    discountBadge: 'WINTER 30% OFF',
    badgeTop: '❄️ WINTER THERMAL PROTECT',
    badgeBottom: 'Thermal Safe Transit • Anti-Freeze Safe',
    titleKicker: 'COLD WEATHER DEFENSE',
    title: 'WINTER AQUATIC CARE',
    titleHighlight: 'PRECISION THERMAL & CO2 KITS',
    description:
      'Keep your tropical inhabitants flourishing in the dead of winter. Intelligent titanium submersible heaters, digital thermal probes, and cold-weather ecosystem conditioning treatments at 30% discount.',
    code: 'WINTERWARM30',
    image: '/co2-cutout.png',
    imageAlt: 'Winter Aquatic Heating and CO2 Systems',
    urgencyText: 'WINTER SEASON ESSENTIALS',
    specs: [
      { label: 'Protection', value: '±0.2°C Temperature Precision' },
      { label: 'Freight Safe', value: 'Heat-Pack Shipped' },
      { label: 'Discount', value: '30% Off Thermal Tech' },
    ],
    ctaText: 'SHOP WINTER ESSENTIALS',
    ctaHref: '#products',
    theme: {
      bgGradient: 'from-[#020b18] via-[#041935] to-[#010811]',
      ambientGlow1: 'bg-sky-400/20',
      ambientGlow2: 'bg-blue-600/25',
      accentColor: 'text-sky-300',
      accentText: 'text-sky-200',
      accentBorder: 'border-sky-400/40',
      tabActiveBg: 'bg-gradient-to-r from-sky-600/30 via-cyan-600/20 to-sky-500/30 border-sky-400/60 text-sky-300 shadow-[0_0_20px_rgba(56,189,248,0.3)]',
      tabBadgeBg: 'bg-sky-400 text-slate-950',
      pillBorder: 'border-sky-400/40 text-sky-300 bg-sky-950/40',
      ctaGradient: 'from-sky-500 via-cyan-500 to-blue-600 hover:from-sky-400 hover:via-cyan-400 hover:to-blue-500',
      ctaGlow: 'shadow-sky-500/30',
    },
  },
  {
    id: 'poster-product-vip',
    category: 'product',
    tagIcon: <Crown className="w-3.5 h-3.5 text-cyan-300 fill-cyan-300" />,
    tag: 'Exotic Specimen Vault',
    discount: 'BUY 2 GET 1',
    discountBadge: 'VIP BUY 2 GET 1',
    badgeTop: '👑 VIP BREEDER ALLOCATION',
    badgeBottom: 'AAA+ Show Pedigree Certified',
    titleKicker: 'LIMITED BIOTOPE RELEASE',
    title: 'SHOWGRADE GALAXY',
    titleHighlight: 'SAMURAI DRAGON BETTAS',
    description:
      'Direct allocations from international championship competition lines. Flawless 180° symmetrical spread Betta splendens with pressurized pure-oxygen thermal pods and 100% live arrival guarantee.',
    code: 'AQUAKING',
    image: '/betta-vertical.png',
    imageAlt: 'Galaxy Koi & Samurai Showgrade Bettas',
    urgencyText: 'CERTIFIED MASTER LINEAGE',
    specs: [
      { label: 'Specimen', value: '180° Symmetrical Flare' },
      { label: 'Transport', value: 'Pure O2 Thermal Pod' },
      { label: 'Bonus', value: 'Buy 2 Get 1 Free Flora' },
    ],
    ctaText: 'EXPLORE SHOWGRADE SPECIMENS',
    ctaHref: '#products',
    theme: {
      bgGradient: 'from-[#020914] via-[#051833] to-[#020a16]',
      ambientGlow1: 'bg-cyan-500/20',
      ambientGlow2: 'bg-teal-500/20',
      accentColor: 'text-cyan-300',
      accentText: 'text-cyan-200',
      accentBorder: 'border-cyan-400/40',
      tabActiveBg: 'bg-gradient-to-r from-cyan-500/25 via-blue-600/20 to-teal-500/25 border-cyan-400/60 text-cyan-300 shadow-[0_0_20px_rgba(0,229,255,0.3)]',
      tabBadgeBg: 'bg-cyan-400 text-slate-950',
      pillBorder: 'border-cyan-400/40 text-cyan-300 bg-cyan-950/40',
      ctaGradient: 'from-cyan-400 via-sky-500 to-blue-600 hover:from-cyan-300 hover:via-sky-400 hover:to-blue-500',
      ctaGlow: 'shadow-cyan-500/30',
    },
  },
];

export default function PromoMarketingSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  // Simulated live ticking countdown timer (e.g. 11h : 38m : 42s)
  const [timeLeft, setTimeLeft] = useState({ hours: 11, minutes: 42, seconds: 18 });

  const activePoster = PROMO_POSTERS[activeIndex];
  const SLIDE_DURATION = 8000; // 8 seconds per poster

  // Countdown timer tick
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Autoplay progression bar & slide transition
  useEffect(() => {
    if (!isPlaying) return;

    const intervalStep = 50; // update progress every 50ms
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + (intervalStep / SLIDE_DURATION) * 100;
        if (next >= 100) {
          setActiveIndex((current) => (current + 1) % PROMO_POSTERS.length);
          return 0;
        }
        return next;
      });
    }, intervalStep);

    return () => clearInterval(timer);
  }, [isPlaying, activeIndex]);

  // Reset progress on slide change
  const handleSelectPoster = (index: number) => {
    setActiveIndex(index);
    setProgress(0);
  };

  const nextPoster = () => {
    setActiveIndex((prev) => (prev + 1) % PROMO_POSTERS.length);
    setProgress(0);
  };

  const prevPoster = () => {
    setActiveIndex((prev) => (prev - 1 + PROMO_POSTERS.length) % PROMO_POSTERS.length);
    setProgress(0);
  };

  const handleCopy = (code: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2500);
    }
  };

  return (
    <section
      id="promo-sale"
      className="relative w-full overflow-hidden select-none bg-[#020611] transition-colors duration-700"
    >
      {/* ========================================================================= */}
      {/* DYNAMIC POSTER CANVAS: Responsive, height 70-80vh on desktop */}
      {/* ========================================================================= */}
      <div className="relative w-full min-h-[660px] lg:min-h-[720px] lg:max-h-[820px] flex flex-col justify-between overflow-hidden">
        
        {/* Dynamic Thematic Atmosphere Background */}
        <div
          className={`absolute inset-0 bg-gradient-to-b ${activePoster.theme.bgGradient} transition-all duration-1000 pointer-events-none`}
        >
          {/* Ambient Lighting Orbs */}
          <div
            className={`absolute -top-24 left-1/4 w-[600px] h-[600px] rounded-full blur-[140px] transition-all duration-1000 ${activePoster.theme.ambientGlow1}`}
          />
          <div
            className={`absolute bottom-0 right-10 w-[650px] h-[650px] rounded-full blur-[150px] transition-all duration-1000 ${activePoster.theme.ambientGlow2}`}
          />
          <div className="absolute top-1/3 left-10 w-[380px] h-[380px] bg-cyan-400/10 rounded-full blur-[100px]" />

          {/* Bioluminescent Sunbeams */}
          <div className="absolute -top-32 left-1/3 w-40 h-[130%] bg-gradient-to-b from-white/10 via-white/5 to-transparent -rotate-12 blur-2xl animate-light-ray-1" />
          <div className="absolute -top-32 right-1/4 w-48 h-[130%] bg-gradient-to-b from-cyan-400/10 via-blue-500/5 to-transparent -rotate-15 blur-3xl animate-light-ray-2" />

          {/* Floating Starlight / Bubbles */}
          <div className="absolute top-20 left-[12%] w-3 h-3 rounded-full bg-cyan-300/30 blur-[1px] animate-float-gentle border border-cyan-200/50" />
          <div className="absolute top-48 right-[18%] w-4 h-4 rounded-full bg-amber-300/25 blur-[1px] animate-float-gentle [animation-delay:2s] border border-amber-200/40" />
          <div className="absolute bottom-32 left-[30%] w-2.5 h-2.5 rounded-full bg-emerald-300/30 blur-[0.5px] animate-float-gentle [animation-delay:3.5s]" />

          {/* Subtle Grid Water Texture */}
          <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />
        </div>

        {/* ========================================================================= */}
        {/* TOP POSTER NAVIGATION BAR & ULTRA-COOL CAROUSEL CONTROL HUB               */}
        {/* ========================================================================= */}
        <div className="relative z-30 max-w-[1600px] mx-auto w-full px-4 sm:px-8 lg:px-14 pt-5 sm:pt-7">
          <div className="flex flex-col xl:flex-row items-center justify-between gap-4 border-b border-white/10 pb-4">
            
            {/* 1. COOL CAMPAIGN TABS: Black Friday, Eid, Christmas, Winter, Product */}
            <div className="flex items-center space-x-2 sm:space-x-3 overflow-x-auto w-full xl:w-auto scrollbar-none py-1.5 px-0.5">
              {PROMO_POSTERS.map((poster, index) => {
                const isActive = activeIndex === index;
                return (
                  <button
                    key={poster.id}
                    type="button"
                    onClick={() => handleSelectPoster(index)}
                    className={`relative cursor-pointer px-3.5 sm:px-4 py-2 rounded-2xl text-xs font-bold transition-all duration-300 whitespace-nowrap flex items-center space-x-2 border group overflow-hidden ${
                      isActive
                        ? `${poster.theme.tabActiveBg} scale-[1.03]`
                        : 'bg-white/[0.04] text-slate-300 border-white/10 hover:text-white hover:bg-white/[0.09] hover:border-white/20'
                    }`}
                  >
                    {/* Live Progress Bar on Active Tab */}
                    {isActive && isPlaying && (
                      <span
                        className="absolute bottom-0 left-0 h-[2.5px] bg-gradient-to-r from-transparent via-white to-cyan-300 transition-all duration-75"
                        style={{ width: `${progress}%` }}
                      />
                    )}

                    {/* Category Icon */}
                    <span className="shrink-0 transition-transform duration-300 group-hover:scale-110">
                      {poster.tagIcon}
                    </span>

                    {/* Campaign Name */}
                    <span className="font-semibold tracking-wide">{poster.tag}</span>

                    {/* Percentage Discount Badge */}
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-black tracking-wider uppercase transition-colors shadow-xs ${
                        isActive
                          ? poster.theme.tabBadgeBg
                          : 'bg-white/10 text-white/90 group-hover:bg-white/20'
                      }`}
                    >
                      {poster.discount}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 2. AWESOME AQUATIC CAROUSEL CONTROL HUB */}
            <div className="flex items-center space-x-3 self-end xl:self-auto shrink-0">
              
              {/* Slide Counter [ 01 / 05 ] */}
              <div className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-white/[0.05] border border-white/10 backdrop-blur-md text-xs font-mono font-bold text-slate-300">
                <span className="text-cyan-300 font-black">0{activeIndex + 1}</span>
                <span className="text-white/30">/</span>
                <span className="text-slate-400">0{PROMO_POSTERS.length}</span>
              </div>

              {/* Autoplay / Pause Toggle Button */}
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                title={isPlaying ? 'Pause auto-slide' : 'Resume auto-slide'}
                className="cursor-pointer p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-slate-300 hover:text-white transition-all duration-200 active:scale-95 shadow-sm"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 text-cyan-300" />
                ) : (
                  <Play className="w-4 h-4 text-emerald-400 fill-emerald-400" />
                )}
              </button>

              {/* Awesome Futuristic Neo-Aquatic Navigation Buttons */}
              <div className="flex items-center space-x-1.5 p-1 rounded-2xl bg-white/[0.04] border border-white/15 backdrop-blur-md shadow-lg shadow-black/40">
                
                {/* PREV BUTTON */}
                <button
                  type="button"
                  onClick={prevPoster}
                  aria-label="Previous promotional campaign poster"
                  className="cursor-pointer group relative w-9 h-9 rounded-xl flex items-center justify-center text-slate-300 hover:text-white bg-white/[0.06] hover:bg-cyan-500/20 hover:border hover:border-cyan-400/40 transition-all duration-200 active:scale-95 hover:shadow-[0_0_15px_rgba(0,229,255,0.35)]"
                >
                  <ChevronLeft className="w-5 h-5 transition-transform duration-200 group-hover:-translate-x-0.5" />
                </button>

                {/* NEXT BUTTON (Glows to encourage discovery) */}
                <button
                  type="button"
                  onClick={nextPoster}
                  aria-label="Next promotional campaign poster"
                  className="cursor-pointer group relative w-9 h-9 rounded-xl flex items-center justify-center text-slate-950 bg-gradient-to-r from-cyan-400 to-sky-400 hover:from-cyan-300 hover:to-sky-300 shadow-md shadow-cyan-400/30 transition-all duration-200 active:scale-95 hover:shadow-[0_0_20px_rgba(0,229,255,0.6)]"
                >
                  <ChevronRight className="w-5 h-5 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>

              </div>

            </div>

          </div>
        </div>

        {/* ========================================================================= */}
        {/* POSTER HERO SHOWCASE: Dramatic Campaign Art, Bold Typography & CTAs        */}
        {/* ========================================================================= */}
        <div className="relative z-20 max-w-[1600px] mx-auto w-full px-4 sm:px-8 lg:px-14 flex-1 flex items-center py-6 sm:py-8">
          
          {/* FLOATING SIDE ARROW PADDLES (Desktop Floating Experience) */}
          <button
            type="button"
            onClick={prevPoster}
            aria-label="Previous poster"
            className="hidden 2xl:flex absolute -left-2 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-2xl bg-black/40 hover:bg-cyan-500/25 border border-white/15 hover:border-cyan-400/50 backdrop-blur-xl text-white items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 hover:shadow-[0_0_25px_rgba(0,229,255,0.4)] cursor-pointer group"
          >
            <ChevronLeft className="w-6 h-6 transition-transform duration-200 group-hover:-translate-x-1" />
          </button>

          <button
            type="button"
            onClick={nextPoster}
            aria-label="Next poster"
            className="hidden 2xl:flex absolute -right-2 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-2xl bg-black/40 hover:bg-cyan-500/25 border border-white/15 hover:border-cyan-400/50 backdrop-blur-xl text-white items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 hover:shadow-[0_0_25px_rgba(0,229,255,0.4)] cursor-pointer group"
          >
            <ChevronRight className="w-6 h-6 transition-transform duration-200 group-hover:translate-x-1" />
          </button>

          {/* MAIN POSTER GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center w-full">
            
            {/* LEFT COLUMN: Campaign Headlines, Live Countdown, Specs & Voucher */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              
              {/* Urgency Kicker & Campaign Pill */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <span
                  className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase border shadow-md ${activePoster.theme.pillBorder}`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{activePoster.titleKicker}</span>
                </span>

                {/* Live Countdown Timer Badge */}
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-black/50 border border-white/15 text-slate-300 text-xs font-mono backdrop-blur-md">
                  <Clock className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                  <span className="text-[11px] font-bold text-amber-300">ENDS IN:</span>
                  <span className="font-bold text-white tracking-widest">
                    {String(timeLeft.hours).padStart(2, '0')}h : {String(timeLeft.minutes).padStart(2, '0')}m : {String(timeLeft.seconds).padStart(2, '0')}s
                  </span>
                </div>
              </div>

              {/* POSTER MAIN TITLE WITH HUGE HIGH-CONTRAST SALE CALLOUT */}
              <div className="space-y-1">
                <p className="text-xs sm:text-sm font-extrabold tracking-widest text-white/70 uppercase">
                  {activePoster.urgencyText}
                </p>
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black font-jakarta tracking-tight leading-[1.05] text-white">
                  {activePoster.title}{' '}
                  <span
                    className={`block sm:inline text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-white to-cyan-300`}
                  >
                    {activePoster.titleHighlight}
                  </span>
                </h2>
              </div>

              {/* Campaign Story & Value Prop */}
              <p className="text-xs sm:text-sm md:text-base font-normal leading-relaxed text-slate-300 max-w-xl">
                {activePoster.description}
              </p>

              {/* Key Promotional Matrix Badges */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pt-1">
                {activePoster.specs.map((spec, i) => (
                  <div
                    key={i}
                    className="px-3 py-1.5 rounded-xl border border-white/10 bg-white/[0.04] backdrop-blur-sm text-xs flex items-center space-x-1.5 shadow-sm"
                  >
                    <span className="font-semibold text-slate-400">{spec.label}:</span>
                    <span className={`font-black ${activePoster.theme.accentColor}`}>
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Voucher Code Copy & Primary CTA Action */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                
                {/* Coupon Code Pill */}
                <div className="p-2 sm:p-2.5 rounded-2xl border border-white/15 bg-black/60 backdrop-blur-md flex items-center justify-between space-x-3 shadow-lg shadow-black/50">
                  <div className="flex items-center space-x-2 pl-2">
                    <Tag className={`w-4 h-4 ${activePoster.theme.accentColor}`} />
                    <span className="font-mono font-black text-sm sm:text-base tracking-widest text-white">
                      {activePoster.code}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(activePoster.code)}
                    className={`cursor-pointer px-3.5 py-1.5 rounded-xl text-xs font-black transition-all duration-200 flex items-center space-x-1.5 shadow-md active:scale-95 ${
                      copiedCode === activePoster.code
                        ? 'bg-emerald-500 text-white'
                        : `${activePoster.theme.tabBadgeBg} hover:opacity-90`
                    }`}
                  >
                    {copiedCode === activePoster.code ? (
                      <>
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                        <span>COPIED!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>COPY CODE</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Primary CTA Button */}
                <a
                  href={activePoster.ctaHref}
                  className={`cursor-pointer inline-flex items-center justify-center space-x-2 px-6 sm:px-7 py-3.5 rounded-2xl bg-gradient-to-r ${activePoster.theme.ctaGradient} text-white font-extrabold text-xs sm:text-sm tracking-wide shadow-xl ${activePoster.theme.ctaGlow} hover:scale-[1.03] active:scale-95 transition-all duration-300`}
                >
                  <span>{activePoster.ctaText}</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </a>

              </div>

            </div>

            {/* RIGHT COLUMN: Visual Poster Card Artwork Frame */}
            <div className="lg:col-span-5 relative flex items-center justify-center py-4">
              <div className="relative w-full max-w-[430px] aspect-4/3 sm:aspect-square flex items-center justify-center">
                
                {/* Glowing Thematic Halo */}
                <div
                  className={`absolute inset-4 rounded-full blur-3xl transition-colors duration-700 opacity-60 ${activePoster.theme.ambientGlow1}`}
                />

                {/* Cyber Caustic Orbit Ring */}
                <div className="absolute inset-0 rounded-full border border-white/10 animate-spin-slow pointer-events-none" />
                <div className="absolute inset-6 rounded-full border border-dashed border-cyan-400/20 pointer-events-none" />

                {/* High-Resolution Artwork / Cutout Photo */}
                <div className="relative z-10 w-full h-full flex items-center justify-center p-3 sm:p-5">
                  <Image
                    src={activePoster.image}
                    alt={activePoster.imageAlt}
                    width={560}
                    height={460}
                    priority
                    className="object-contain filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)] hover:scale-105 transition-transform duration-500 select-none pointer-events-none max-h-[300px] sm:max-h-[360px]"
                  />
                </div>

                {/* Floating Top Poster Badge */}
                <div className="absolute top-2 left-2 sm:left-4 z-20 px-3.5 py-1.5 rounded-xl font-black text-xs tracking-wider uppercase shadow-xl flex items-center space-x-1.5 animate-float-gentle border border-white/20 bg-black/80 backdrop-blur-md text-white">
                  <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>{activePoster.badgeTop}</span>
                </div>

                {/* Floating Bottom Trust Badge */}
                <div className="absolute bottom-2 right-2 sm:right-4 z-20 px-3 py-1.5 rounded-xl text-[11px] font-bold shadow-xl flex items-center space-x-1.5 backdrop-blur-md border border-white/15 bg-black/80 text-cyan-200 animate-float-gentle [animation-delay:1.5s]">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{activePoster.badgeBottom}</span>
                </div>

              </div>
            </div>

          </div>

        </div>

        {/* ========================================================================= */}
        {/* SEAMLESS BOTTOM WAVE DIVIDER MERGING INTO REVIEWS SECTION (#ffffff)       */}
        {/* ========================================================================= */}
        <div className="relative w-full overflow-hidden leading-none pointer-events-none z-30 -mb-[1px]">
          <svg
            className="relative block w-full h-10 sm:h-16 md:h-20"
            viewBox="0 0 1440 120"
            fill="none"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="promoWaveEdgeGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#ff5722" stopOpacity="0.8" />
              </linearGradient>
            </defs>

            {/* Seamless transition body: Pure solid white merging into ReviewsSection */}
            <path
              fill="#ffffff"
              d="M0,45 C320,115 540,10 840,70 C1080,120 1300,30 1440,55 L1440,122 L0,122 Z"
            />

            {/* Bioluminescent Crest Glow Line */}
            <path
              fill="none"
              stroke="url(#promoWaveEdgeGlow)"
              strokeWidth="2.5"
              d="M0,45 C320,115 540,10 840,70 C1080,120 1300,30 1440,55"
            />
          </svg>
        </div>

      </div>
    </section>
  );
}
