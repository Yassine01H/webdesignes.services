"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

export default function Home() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    whatsapp: "",
    description: "",
  });
  
  
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    const result = await res.json();
    console.log('Server Antwort:', result);

    if (res.ok && result.success) {
      alert('Nachricht erfolgreich gesendet!');
      setForm({ name: '', email: '', whatsapp: '', description: '' });
    } else {
      alert('Fehler: ' + (result.error || 'Unbekannter Fehler'));
    }
  } catch (err) {
    console.error(err);
    alert('Netzwerkfehler: ' + err.message);
  }
};

  const benefits = [
    { icon: "📈", title: "Mehr Kunden gewinnen", desc: "Eine professionelle Website macht dich 24/7 sichtbar und bringt neue Anfragen." },
    { icon: "🤝", title: "Vertrauen aufbauen", desc: "Kunden vertrauen Unternehmen mehr, die online präsent und seriös wirken." },
    { icon: "⚡", title: "Schneller & moderner wirken", desc: "Eine schnelle, schöne Website hinterlässt einen starken ersten Eindruck." },
    { icon: "📱", title: "Überall erreichbar", desc: "Kunden finden dich auf Handy, Tablet und Computer – jederzeit." },
  ];

  return (
    <div className="min-h-screen bg-[#0a1628] text-slate-100">
      {/* Animated top bar - responsive */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-500 text-white overflow-hidden py-2 sm:py-2.5 border-b border-blue-400/30">
        <div className="animate-marquee whitespace-nowrap text-xs sm:text-sm">
          <span className="mx-4 sm:mx-8 font-medium">
            Moderne Websites für dein Business • <a href="mailto:webdesignes.services@gmail.com" className="underline hover:text-blue-100">webdesignes.services@gmail.com</a>
          </span>
          <span className="mx-4 sm:mx-8 font-medium">
            📈 Mehr Kunden gewinnen
          </span>
          <span className="mx-4 sm:mx-8 font-medium">
            🤝 Vertrauen aufbauen
          </span>
          <span className="mx-4 sm:mx-8 font-medium">
            ⚡ Schneller & moderner wirken
          </span>
          <span className="mx-4 sm:mx-8 font-medium">
            📱 Überall erreichbar
          </span>
        </div>
      </div>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />

        <div className={`relative z-10 text-center max-w-3xl transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <Image
            src="/logo.jpeg"
            alt="Logo"
            width={160}
            height={160}
            className="mx-auto mb-8 animate-float drop-shadow-2xl"
            priority
          />
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            web designes services
          </h1>
          <p className="text-2xl md:text-3xl text-blue-100 mb-6">
            Moderne Websites, die Kunden anziehen
          </p>
          <p className="text-lg text-slate-300 max-w-xl mx-auto mb-8">
            Ich erstelle schnelle, schöne und professionelle Websites für Unternehmen – damit du online sichtbar wirst und mehr Kunden gewinnst.
          </p>
          <a href="#contact" className="inline-block px-8 py-4 bg-blue-500 hover:bg-blue-600 rounded-full font-medium transition-all hover:scale-105 shadow-lg shadow-blue-500/30">
            Jetzt Projekt starten
          </a>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">Warum eine Website?</h2>
          <p className="text-center text-blue-200 mb-16 text-lg">Das sind die Vorteile für dein Business</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="bg-white/5 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-6 hover:scale-105 hover:border-blue-400/40 transition-all duration-300"
              >
                <div className="text-5xl mb-4">{b.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{b.title}</h3>
                <p className="text-slate-300 text-sm">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-24 px-6 bg-gradient-to-b from-transparent to-blue-950/40">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Was ich für dich mache</h2>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white/5 rounded-2xl p-6 border border-blue-500/20 hover:border-blue-400 transition-colors">
              <h3 className="text-xl font-semibold mb-3">Design</h3>
              <p className="text-slate-300">Modernes, klares Design, das zu deiner Marke passt und Vertrauen schafft.</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-6 border border-blue-500/20 hover:border-blue-400 transition-colors">
              <h3 className="text-xl font-semibold mb-3">Entwicklung</h3>
              <p className="text-slate-300">Schnelle, mobile-optimierte Websites mit Next.js und modernster Technik.</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-6 border border-blue-500/20 hover:border-blue-400 transition-colors">
              <h3 className="text-xl font-semibold mb-3">Support</h3>
              <p className="text-slate-300">Ich begleite dich von der Idee bis zur fertigen Website und danach.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Lass uns starten</h2>
          <p className="text-center text-slate-400 mb-10">Schreib mir deine Idee – ich antworte schnell.</p>

          <form onSubmit={handleSubmit} className="space-y-4 bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-blue-500/20">
            <input name="name" placeholder="Dein Name" value={form.name} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl bg-white/10 border border-blue-400/30 focus:border-blue-400 outline-none" />
            <input name="email" type="email" placeholder="Deine E-Mail" value={form.email} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl bg-white/10 border border-blue-400/30 focus:border-blue-400 outline-none" />
            <input name="whatsapp" placeholder="WhatsApp-Nummer" value={form.whatsapp} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-white/10 border border-blue-400/30 focus:border-blue-400 outline-none" />
            <textarea name="description" placeholder="Beschreibe dein Projekt..." value={form.description} onChange={handleChange} required rows={5} className="w-full px-4 py-3 rounded-xl bg-white/10 border border-blue-400/30 focus:border-blue-400 outline-none resize-none" />
            <button type="submit" className="w-full py-3 bg-blue-500 hover:bg-blue-600 rounded-xl font-medium transition-all hover:scale-105">
              Nachricht senden
            </button>
          </form>
        </div>
      </section>

      <footer className="py-8 text-center text-slate-500 text-sm border-t border-blue-900/50">
        © 2026 webdesignes.services
      </footer>
    </div>
  );
}