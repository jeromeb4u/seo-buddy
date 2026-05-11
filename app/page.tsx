"use client";

import { useState, useEffect, useRef } from "react";
import {
  Search,
  FileText,
  Link2,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  Star,
  Zap,
  BarChart3,
  BookOpen,
  Settings,
  MousePointerClick,
  Menu,
  X,
} from "lucide-react";

// --- NavBar ---
function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "scroll-nav bg-surface" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Search className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-xl text-text">SEOBuddy</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-muted font-medium">
          <a href="#features" className="hover:text-primary transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-primary transition-colors">How It Works</a>
          <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
          <a href="#" className="hover:text-primary transition-colors">Login</a>
          <a href="#analyzer" className="bg-primary text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all hover:scale-105">
            Try Free
          </a>
        </div>

        <button className="md:hidden text-text" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-surface border-b border-border px-6 py-4 flex flex-col gap-4">
          <a href="#features" className="text-muted font-medium" onClick={() => setMobileOpen(false)}>Features</a>
          <a href="#how-it-works" className="text-muted font-medium" onClick={() => setMobileOpen(false)}>How It Works</a>
          <a href="#pricing" className="text-muted font-medium" onClick={() => setMobileOpen(false)}>Pricing</a>
          <a href="#" className="text-muted font-medium">Login</a>
          <a href="#analyzer" className="bg-primary text-white px-5 py-2 rounded-lg font-semibold text-center" onClick={() => setMobileOpen(false)}>
            Try Free
          </a>
        </div>
      )}
    </nav>
  );
}

// --- Hero Section ---
function HeroSection() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-up">
          <h1 className="text-4xl md:text-5xl font-bold text-text leading-tight mb-6">
            Publish with confidence.<br />
            <span className="text-primary">Get ranked.</span>
          </h1>
          <p className="text-lg text-muted mb-8 max-w-lg">
            SEOBuddy instantly analyzes your content and gives you exact fixes — no SEO degree required. Just paste, score, fix, publish.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#analyzer" className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all hover:scale-105 flex items-center justify-center gap-2">
              Try the Analyzer <ChevronRight className="w-4 h-4" />
            </a>
            <a href="#how-it-works" className="text-primary border border-primary px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all flex items-center justify-center gap-2">
              See How It Works
            </a>
          </div>
        </div>

        <div className="animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <AnalyzerPreview />
        </div>
      </div>
    </section>
  );
}

// --- Analyzer Preview Card ---
function AnalyzerPreview() {
  return (
    <div className="bg-surface border border-border rounded-xl p-6 shadow-lg shadow-blue-100">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-muted">Live Preview</span>
        <span className="text-xs bg-green-100 text-success px-2 py-1 rounded-full font-medium">DEMO</span>
      </div>
      <div className="bg-bg rounded-lg p-4 mb-4">
        <p className="text-xs text-muted mb-2">SEO Score</p>
        <div className="flex items-center gap-3">
          <span className="text-5xl font-bold text-success">78</span>
          <div className="text-sm text-muted">
            <p>Good content!</p>
            <p>3 quick fixes found</p>
          </div>
        </div>
      </div>
      <div className="space-y-2">
        {["Add 'content marketing' to your H2", "Meta too short by 23 chars", "Add 1 internal link"].map((tip, i) => (
          <div key={i} className="flex items-center gap-2 text-sm text-text">
            <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
            {tip}
          </div>
        ))}
      </div>
    </div>
  );
}

// --- Analyzer Demo ---
function AnalyzerDemo() {
  const [text, setText] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [done, setDone] = useState(false);
  const [score, setScore] = useState(0);
  const [checklist, setChecklist] = useState<string[]>([]);

  const MOCK_RESULTS = [
    { score: 72, items: ["Add 'SEO tips' to one of your H2 headings", "Move your primary keyword into the first 100 words", "Meta description is 18 characters too short", "Add one internal link to related content"] },
    { score: 85, items: ["Meta description is 5 characters too short", "Consider adding a FAQ section", "Keyword density is optimal"] },
    { score: 64, items: ["No H2 headings found — add at least 2", "Primary keyword not in first paragraph", "Meta description missing entirely", "Add 'best [topic]' to your title"] },
  ];

  const handleAnalyze = () => {
    if (!text.trim()) return;
    setAnalyzing(true);
    setDone(false);
    setScore(0);
    setTimeout(() => {
      const result = MOCK_RESULTS[Math.floor(Math.random() * MOCK_RESULTS.length)];
      setScore(result.score);
      setChecklist(result.items);
      setAnalyzing(false);
      setDone(true);
    }, 1500);
  };

  const handleReset = () => {
    setText("");
    setDone(false);
    setScore(0);
    setChecklist([]);
  };

  const scoreColor = score >= 80 ? "text-success" : score >= 60 ? "text-amber-500" : "text-red-500";
  const scoreBg = score >= 80 ? "bg-green-100" : score >= 60 ? "bg-amber-100" : "bg-red-100";

  return (
    <section id="analyzer" className="py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">Try It Right Now</h2>
          <p className="text-muted text-lg">Paste any article or video description. Get your score in seconds.</p>
        </div>

        <div className="bg-surface border border-border rounded-xl p-6 md:p-8 shadow-lg">
          <textarea
            className="w-full h-40 bg-bg border border-border rounded-lg p-4 text-text text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/30 placeholder:text-muted/50"
            placeholder="Paste your article or video description here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={analyzing}
          />
          <div className="mt-4 flex justify-center">
            <button
              onClick={done ? handleReset : handleAnalyze}
              disabled={!text.trim() || analyzing}
              className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center gap-2"
            >
              {analyzing ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                  Analyzing...
                </>
              ) : done ? (
                "Try Again"
              ) : (
                "Analyze My Content"
              )}
            </button>
          </div>

          {done && (
            <div className="mt-8 animate-fade-up">
              <div className={`${scoreBg} rounded-xl p-6 text-center mb-6`}>
                <p className="text-sm font-medium text-muted mb-2">Your SEO Score</p>
                <div className={`text-6xl font-bold ${scoreColor} animate-score-up`}>{score}</div>
                <p className="text-sm text-muted mt-2">
                  {score >= 80 ? "Great! Just a few polish touches." : score >= 60 ? "Getting there! Here are some fixes." : "Needs work — but we found exactly what to fix."}
                </p>
              </div>

              <div className="space-y-3">
                {checklist.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 bg-bg border border-border rounded-lg p-4 animate-check-in"
                    style={{ animationDelay: `${i * 120}ms` }}
                  >
                    <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <span className="text-text text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 text-center">
                <button className="bg-success text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-all hover:scale-105">
                  Fix These Issues
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// --- Features Grid ---
const FEATURES = [
  { icon: Zap, title: "Instant SEO Score", desc: "One click, one number, no mystery. Know exactly where your content stands before you publish." },
  { icon: BarChart3, title: "Keyword Density Fixer", desc: "Knows when you're stuffing or starving your keywords. Suggests exactly how much to use." },
  { icon: FileText, title: "Heading Structure Analyzer", desc: "Checks your H1/H2/H3 hierarchy at a glance. Makes sure search engines can read your content." },
  { icon: Settings, title: "Meta Description Generator", desc: "Auto-suggests a meta description from your content. One click to copy, paste, done." },
  { icon: Link2, title: "Internal Link Suggestions", desc: "Finds the perfect spots to add links that pass SEO juice to your other pages." },
  { icon: BookOpen, title: "Readability Score", desc: "Flesch-Kincaid grade level for real humans. Because if your readers bounce, your rank drops." },
];

function FeaturesGrid() {
  return (
    <section id="features" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">Everything you need to rank</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">Not a dozen confusing metrics. Just the fixes that actually move the needle.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <div key={i} className="bg-surface border border-border rounded-xl p-6 hover:shadow-lg hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <f.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-lg text-text mb-2">{f.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- How It Works ---
function HowItWorks() {
  const steps = [
    { num: "01", title: "Paste Your Content", desc: "Drop your article, blog post, or video description into the analyzer. Takes 5 seconds." },
    { num: "02", title: "AI Breaks It Down", desc: "Our algorithm scans keyword density, headings, meta, readability, and more — in real time." },
    { num: "03", title: "Fix & Publish", desc: "Get a checklist of exact changes. Make them. Publish with confidence." },
  ];
  return (
    <section id="how-it-works" className="py-20 px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">Three steps to content that ranks</h2>
          <p className="text-muted text-lg">No account needed to start. No credit card. Just results.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <div key={i} className="text-center relative">
              {i < 2 && <div className="hidden md:block absolute top-10 right-0 translate-x-1/2 text-border"><ChevronRight className="w-8 h-8" /></div>}
              <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">{s.num}</span>
              </div>
              <h3 className="font-bold text-xl text-text mb-2">{s.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Stats Bar ---
function StatsBar() {
  const stats = [
    { value: "50,000+", label: "Creators Analyzed" },
    { value: "4.9/5", label: "Average Rating" },
    { value: "2M+", label: "Content Pieces Scored" },
  ];
  return (
    <section className="py-12 px-6 border-y border-border bg-surface">
      <div className="max-w-6xl mx-auto grid grid-cols-3 gap-8 text-center">
        {stats.map((s, i) => (
          <div key={i}>
            <div className="text-3xl font-bold text-primary mb-1">{s.value}</div>
            <div className="text-sm text-muted">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// --- Testimonials ---
const TESTIMONIALS = [
  { name: "Maya Chen", role: "YouTuber · 180K subscribers", avatar: "MC", quote: "I went from guessing if my titles were good to knowing exactly what to fix. My click-through rate went up 34% in two months." },
  { name: "Jordan Rivers", role: "Blog Founder · NomadNewsletter", avatar: "JR", quote: "I literally didn't know what a meta description was before SEOBuddy. Now I optimized every single post and my organic traffic doubled." },
  { name: "Priya Sharma", role: "Content Marketer · TechSaaS Co", avatar: "PS", quote: "Replaced a $200/month SEO tool with SEOBuddy. The actionable checklist is better than any generic audit I've ever paid for." },
];

function Testimonials() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">Creators who stopped guessing</h2>
          <p className="text-muted text-lg">Real results from real people who got tired of publishing into the void.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="bg-surface border border-border rounded-xl p-6 hover:shadow-lg hover:scale-105 transition-all duration-300">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />)}
              </div>
              <p className="text-text text-sm leading-relaxed mb-6">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm">{t.avatar}</div>
                <div>
                  <div className="font-semibold text-text text-sm">{t.name}</div>
                  <div className="text-xs text-muted">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Pricing ---
const PLANS = [
  { name: "Starter", price: "$0", period: "/mo", desc: "Dip your toes in. 5 analyses a month, no card needed.", features: ["5 analyses per month", "Basic SEO score", "Keyword check", "Heading check"], cta: "Get Started", highlight: false },
  { name: "Growth", price: "$15", period: "/mo", desc: "For creators who publish regularly and care about results.", features: ["50 analyses per month", "Full feature access", "Content history", "Meta generator", "Internal link suggestions"], cta: "Start Free Trial", highlight: true },
  { name: "Pro", price: "$39", period: "/mo", desc: "Unlimited. Export reports. No limits, no excuses.", features: ["Unlimited analyses", "Export PDF reports", "Priority support", "All Growth features"], cta: "Start Free Trial", highlight: false },
];

function Pricing() {
  return (
    <section id="pricing" className="py-20 px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">Simple, honest pricing</h2>
          <p className="text-muted text-lg">Start free. Upgrade when you're ready. No hidden fees, no lock-in.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PLANS.map((p, i) => (
            <div key={i} className={`rounded-xl border p-6 flex flex-col relative ${p.highlight ? "border-primary shadow-lg shadow-blue-100 bg-surface scale-105" : "border-border bg-surface"}`}>
              {p.highlight && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">Most Popular</span>}
              <div className="mb-4">
                <h3 className="font-bold text-xl text-text mb-1">{p.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-primary">{p.price}</span>
                  <span className="text-muted">{p.period}</span>
                </div>
                <p className="text-sm text-muted mt-2">{p.desc}</p>
              </div>
              <ul className="space-y-3 mb-6 flex-1">
                {p.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-text">
                    <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-lg font-semibold transition-all hover:scale-105 ${p.highlight ? "bg-primary text-white hover:bg-blue-700" : "border border-primary text-primary hover:bg-blue-50"}`}>
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- CTA Section ---
function CTASection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">Ready to publish content that actually ranks?</h2>
        <p className="text-muted text-lg mb-8">Join 50,000+ creators who stopped guessing and started growing.</p>
        <button className="bg-primary text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition-all hover:scale-105">
          Get Started Free — No Card Needed
        </button>
      </div>
    </section>
  );
}

// --- Footer ---
function Footer() {
  return (
    <footer className="bg-text text-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <Search className="w-4 h-4 text-primary" />
              </div>
              <span className="font-bold text-xl">SEOBuddy</span>
            </div>
            <p className="text-blue-200 text-sm">Instant SEO analysis for creators who just want to publish content that ranks.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-blue-200 text-sm">
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#analyzer" className="hover:text-white transition-colors">Analyzer</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-blue-200 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-blue-200 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-blue-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-blue-300 text-sm">&copy; 2025 SEOBuddy. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="text-blue-300 hover:text-white transition-colors text-sm">Twitter</a>
            <a href="#" className="text-blue-300 hover:text-white transition-colors text-sm">YouTube</a>
            <a href="#" className="text-blue-300 hover:text-white transition-colors text-sm">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// --- Main Page ---
export default function Home() {
  return (
    <main>
      <NavBar />
      <HeroSection />
      <AnalyzerDemo />
      <FeaturesGrid />
      <HowItWorks />
      <StatsBar />
      <Testimonials />
      <Pricing />
      <CTASection />
      <Footer />
    </main>
  );
}