import { AlfredMask } from "@/AlfredMask"
import { Spotlight } from "@/components/ui/spotlight"

/* ── tiny cn helper (already in lib/utils but inlined for safety) ── */
function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(" ")
}

/* ─────────── NAV ─────────── */
function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/70 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="text-yellow-400 font-black text-xl tracking-widest">ALFRED</span>
        <div className="hidden md:flex items-center gap-8 text-sm text-neutral-400">
          {["Features","vs Alexa","Pricing","About"].map(l => (
            <a key={l} href={`#${l.replace(/\s/g,'').toLowerCase()}`}
               className="hover:text-white transition-colors">{l}</a>
          ))}
        </div>
        <a href="#pricing"
           className="bg-yellow-400 text-black font-bold text-sm px-5 py-2 rounded-lg hover:bg-yellow-300 transition-colors">
          Get Alfred
        </a>
      </div>
    </nav>
  )
}

/* ─────────── HERO (Spline card) ─────────── */
function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-16 px-6 bg-neutral-950">
      <div className="w-full max-w-6xl mx-auto">

        {/* Main card */}
        <div className="w-full rounded-2xl border border-white/8 bg-black/[0.96] relative overflow-hidden"
             style={{ minHeight: 520 }}>
          <Spotlight className="-top-20 left-0 md:left-60 md:-top-20" fill="white" />

          <div className="flex flex-col md:flex-row items-center gap-8 px-8 md:px-14 py-16 md:py-20">

            {/* Left — copy */}
            <div className="flex-1 z-10">
              <h1 className="text-yellow-400 font-black text-6xl md:text-7xl tracking-tight leading-none mb-4">
                ALFRED
              </h1>
              <p className="text-white font-bold text-2xl md:text-3xl leading-snug mb-4">
                The Private AI Butler<br/>for Your Smart Home
              </p>
              <p className="text-neutral-400 text-base mb-8 max-w-md leading-relaxed">
                Control your home with voice. Powered by <strong className="text-white">local AI</strong> — no cloud,
                no data leaks, no Big Tech. Your home. <strong className="text-white">Your rules.</strong>
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                <a href="#pricing"
                   className="bg-yellow-400 text-black font-bold px-6 py-3 rounded-xl hover:bg-yellow-300 transition-colors">
                  Get Alfred Today
                </a>
                <a href="#features"
                   className="border border-white/20 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/5 transition-colors">
                  See How It Works
                </a>
              </div>

              <div className="flex gap-8">
                {[["100%","Offline & Private"],["Any IoT Device","Compatible"],["10+ Features","Built-in"]].map(([v,l]) => (
                  <div key={l}>
                    <div className="text-white font-black text-xl">{v}</div>
                    <div className="text-neutral-500 text-xs">{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — mask */}
            <div className="flex-1 flex items-center justify-center" style={{ minHeight: 380 }}>
              <AlfredMask />
            </div>
          </div>
        </div>

        {/* Trust bar */}
        <div className="mt-8 flex flex-wrap justify-center gap-8 text-sm text-neutral-500">
          {["🔒 Zero Cloud Dependency","🎙️ Real-Time Voice Control","💡 Any IoT Device"].map(t => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────── FEATURES ─────────── */
const features = [
  { icon:"🎙️", c:"bg-yellow-400/10", title:"Wake Word Detection",  desc:"Always-on listening processed entirely on-device. No audio ever leaves your home." },
  { icon:"🤖", c:"bg-cyan-400/10",   title:"Local AI Responses",    desc:"Powered by Ollama 3.2 running locally. Answers natural language questions — completely offline." },
  { icon:"💡", c:"bg-pink-400/10",   title:"Full Device Control",   desc:"Lights, thermostats, cameras, TVs, locks — Philips Hue, Nest, Yale. Every brand, every room." },
  { icon:"🔒", c:"bg-green-400/10",  title:"Total Data Sovereignty", desc:"SSH key security, minimal open ports, no third-party servers. Your data stays at home." },
  { icon:"🔧", c:"bg-cyan-400/10",   title:"Modular Architecture",  desc:"Built on Wyoming Protocol. Expand to new rooms and devices without replacing the core." },
  { icon:"🗣️", c:"bg-yellow-400/10", title:"Natural Voice I/O",     desc:"Whisper for speech-to-text, Piper for lifelike TTS. Alfred understands and speaks back." },
]

function Features() {
  return (
    <section id="features" className="py-28 px-6 bg-neutral-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-3">Capabilities</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Everything Alexa Does.<br/>
            <span className="bg-gradient-to-r from-yellow-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent">
              Without Giving Away Your Data.
            </span>
          </h2>
          <p className="text-neutral-500 max-w-xl mx-auto">Alfred gives you a fully intelligent home assistant — voice control, automation, smart responses — all on your own hardware.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(f => (
            <div key={f.title}
                 className="bg-white/[0.03] border border-white/7 rounded-2xl p-7
                            hover:border-yellow-400/25 hover:-translate-y-1 transition-all duration-300">
              <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-5", f.c)}>{f.icon}</div>
              <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-neutral-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────── VS COMPARISON ─────────── */
const rows = [
  ["100% Offline Operation",          true, false, false, false],
  ["No Voice Data Sent to Cloud",     true, false, false, false],
  ["Works with All Device Brands",    true, "partial", "partial", "partial"],
  ["No Platform Subscription",        true, false, false, false],
  ["Local AI Language Model",         true, false, false, false],
  ["Available in Kuwait / GCC",       true, "partial", "partial", "partial"],
  ["SSH Security Hardening",          true, false, false, false],
]
function Cell({ v }: { v: boolean | string }) {
  if (v === true)      return <td className="py-4 px-5 text-center text-green-400 font-bold">✓</td>
  if (v === false)     return <td className="py-4 px-5 text-center text-red-400">✗</td>
  return <td className="py-4 px-5 text-center text-yellow-400 text-xs font-semibold">Partial</td>
}

function Compare() {
  return (
    <section id="vsalexa" className="py-28 px-6 bg-neutral-900/50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-3">Comparison</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Alfred vs. The{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-cyan-400 bg-clip-text text-transparent">Competition</span>
          </h2>
          <p className="text-neutral-500 max-w-xl mx-auto">The big assistants sell your data to fund their business. Alfred doesn't have to.</p>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-white/7">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-white/[0.03] border-b border-white/7">
                <th className="py-4 px-5 text-left text-white font-bold">Feature</th>
                <th className="py-4 px-5 text-center text-yellow-400 font-bold">⚡ Alfred</th>
                <th className="py-4 px-5 text-center text-neutral-500 font-semibold">Alexa</th>
                <th className="py-4 px-5 text-center text-neutral-500 font-semibold">Google Home</th>
                <th className="py-4 px-5 text-center text-neutral-500 font-semibold">Siri</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, ...vals], i) => (
                <tr key={i} className="border-b border-white/5 bg-white/[0.015] hover:bg-white/[0.03] transition-colors">
                  <td className="py-4 px-5 text-white font-medium">{label as string}</td>
                  {(vals as (boolean|string)[]).map((v,j) => <Cell key={j} v={v}/>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

/* ─────────── STATS ─────────── */
const stats = [
  { n:"45%", label:"Concerned about smart assistants recording conversations" },
  { n:"41%", label:"Unaware that Alexa & Siri send voice data to cloud servers" },
  { n:"45%", label:"Interested in a fully offline smart home assistant" },
  { n:"45%", label:"Would switch to Alfred if it matched Alexa's capabilities" },
]
function Stats() {
  return (
    <section className="py-28 px-6 bg-neutral-950">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-3">Kuwait Survey</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Kuwaitis Want{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">Privacy</span>
          </h2>
          <p className="text-neutral-500 max-w-xl mx-auto">We surveyed households and students across Kuwait. The demand for a privacy-first assistant is real — and unmet.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {stats.map(s => (
            <div key={s.n}
                 className="bg-white/[0.03] border border-white/7 rounded-2xl p-7 text-center
                            hover:border-cyan-400/25 hover:-translate-y-1 transition-all">
              <div className="text-4xl font-black mb-3 bg-gradient-to-br from-yellow-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent">
                {s.n}
              </div>
              <p className="text-neutral-500 text-xs leading-relaxed">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────── TECH ─────────── */

/* ─────────── PRICING ─────────── */
const plans = [
  { name:"Basic", price:"15", featured:false, features:["Free professional installation","Full smart home voice control","Local AI assistant (offline)","All device brands supported","Email support & troubleshooting"] },
  { name:"Pro",   price:"35", featured:true,  features:["Everything in Basic","Priority support","Remote assistance","Monthly system check-in","Faster response guarantee"] },
  { name:"Enterprise", price:"75", featured:false, features:["Everything in Pro","24/7 dedicated support","On-site visits included","Multi-location setup","Custom integrations"] },
]
function Pricing() {
  return (
    <section id="pricing" className="py-28 px-6 bg-neutral-950">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-yellow-400 text-xs font-bold uppercase tracking-widest mb-3">Pricing</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Simple,{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-cyan-400 bg-clip-text text-transparent">Transparent</span>
            {" "}Plans
          </h2>
          <p className="text-neutral-500 max-w-xl mx-auto">Every plan includes free installation and hardware at cost (250 KD). No hidden fees. No data sold. Ever.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map(p => (
            <div key={p.name}
                 className={cn(
                   "rounded-2xl p-8 relative border transition-all",
                   p.featured
                     ? "border-yellow-400 bg-yellow-400/[0.04] shadow-[0_0_40px_rgba(255,229,0,0.08)]"
                     : "border-white/7 bg-white/[0.02]"
                 )}>
              {p.featured && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2
                                bg-yellow-400 text-black text-xs font-black px-4 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              <div className="text-neutral-500 text-xs font-bold uppercase tracking-widest mb-3">{p.name}</div>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-5xl font-black text-white">{p.price}</span>
                <span className="text-neutral-500 text-sm">KD / month</span>
              </div>
              <p className="text-neutral-600 text-xs mb-7">+ 250 KD hardware (one-time, at cost)</p>
              <ul className="space-y-3 mb-8">
                {p.features.map(f => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-neutral-400">
                    <span className="text-green-400 font-bold mt-0.5">✓</span>{f}
                  </li>
                ))}
              </ul>
              <a href="#about"
                 className={cn(
                   "block text-center font-bold py-3 rounded-xl transition-all text-sm",
                   p.featured
                     ? "bg-yellow-400 text-black hover:bg-yellow-300"
                     : "border border-white/10 text-white hover:border-cyan-400/50 hover:text-cyan-400"
                 )}>
                Get Started
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────── ABOUT / CSR ─────────── */
function About() {
  return (
    <section id="about" className="py-28 px-6 bg-neutral-900/50">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-3">Our Story</p>
          <h2 className="text-4xl font-black text-white mb-5">
            Built with{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">Purpose</span>
          </h2>
          <p className="text-neutral-500 mb-8 leading-relaxed">Alfred was built with one belief: powerful AI and full privacy should not be a trade-off. We're on a mission to bring truly private, local AI to every home.</p>
          <div className="rounded-2xl border border-yellow-400/20 bg-yellow-400/[0.04] p-8 text-center">
            <div className="text-5xl mb-3">🏆</div>
            <div className="text-yellow-400 font-black text-xl mb-1">100% Private</div>
            <div className="text-neutral-500 text-sm">No cloud. No data leaks.<br/>Your home, your rules.</div>
          </div>
        </div>
        <div>
          <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-3">Responsibility</p>
          <h2 className="text-4xl font-black text-white mb-7">
            We Give{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-cyan-400 bg-clip-text text-transparent">Back</span>
          </h2>
          <div className="space-y-4">
            {[
              ["🎓","Open Source First","Built on proven open-source tools — no black boxes, no vendor lock-in, no hidden pipelines."],
              ["🤝","Supporting Vulnerable Users","Helping elderly and less tech-savvy users adopt secure smart home technology."],
              ["📣",'"Own Your Data" Campaign',"Showing Kuwaitis exactly what Alexa collects — and what Alfred does instead."],
            ].map(([icon,title,desc]) => (
              <div key={title as string}
                   className="flex gap-4 p-5 bg-white/[0.03] border border-white/7 rounded-xl">
                <span className="text-2xl flex-shrink-0">{icon}</span>
                <div>
                  <div className="text-white font-bold text-sm mb-1">{title as string}</div>
                  <div className="text-neutral-500 text-xs leading-relaxed">{desc as string}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────── CTA ─────────── */
function CTA() {
  return (
    <section className="py-32 px-6 bg-neutral-950 text-center relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none"
           style={{background:'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(0,212,255,0.06), transparent)'}}>
      </div>
      <div className="relative max-w-2xl mx-auto">
        <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-4">Get Started</p>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-5">
          Your Home Deserves a Butler,{" "}
          <span className="bg-gradient-to-r from-yellow-400 to-cyan-400 bg-clip-text text-transparent">Not a Spy.</span>
        </h2>
        <p className="text-neutral-500 mb-10 text-lg">Join the growing community of privacy-conscious homes in Kuwait. Alfred is ready to serve — on your terms.</p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a href="mailto:contact@alfred-ai.kw"
             className="bg-yellow-400 text-black font-bold px-8 py-4 rounded-xl
                        hover:bg-yellow-300 transition-all shadow-[0_0_32px_rgba(255,229,0,0.25)]">
            Request Installation
          </a>
          <a href="#features"
             className="border border-white/10 text-white font-semibold px-8 py-4 rounded-xl
                        bg-white/5 hover:border-cyan-400/50 hover:text-cyan-400 transition-all">
            Learn More
          </a>
        </div>
      </div>
    </section>
  )
}

/* ─────────── FOOTER ─────────── */
function Footer() {
  return (
    <footer className="border-t border-white/5 bg-neutral-900/50 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="text-yellow-400 font-black text-xl tracking-widest mb-1">ALFRED</div>
          <div className="text-neutral-600 text-sm">The Private AI Butler — Kuwait & GCC</div>
        </div>
        <div className="text-right">
          <div className="text-neutral-600 text-sm">Alfred · 2025</div>
          <div className="text-neutral-600 text-sm">© 2025 Alfred. All rights reserved.</div>
        </div>
      </div>
    </footer>
  )
}

/* ─────────── ROOT ─────────── */
export default function App() {
  return (
    <div style={{fontFamily:"'Inter','Segoe UI',system-ui,sans-serif"}}>
      <Nav />
      <Hero />
      <Features />
      <Compare />
      <Stats />
      <Pricing />
      <About />
      <CTA />
      <Footer />
    </div>
  )
}
