import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Target,
  Zap,
  ShieldCheck,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Calendar
} from 'lucide-react';
import { ROICalculator } from '@/components/ROICalculator';
import { CalendlyWidget } from '@/components/CalendlyWidget';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/sonner';
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};
const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1
    }
  },
  viewport: { once: true }
};
export function HomePage() {
  const scrollToBooking = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('booking');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };
  return (
    <div className="min-h-screen bg-zinc-950 text-foreground selection:bg-brand-amber selection:text-white">
      {/* Hero Section */}
      <header className="relative overflow-hidden pt-24 pb-20 md:pt-36 md:pb-32">
        <div className="absolute inset-0 bg-gradient-dark pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-10 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-brand-amber text-xs font-bold uppercase tracking-[0.2em] border-amber-500/20 shadow-glow"
            >
              <Zap className="h-3.5 w-3.5 fill-current" />
              Exclusivo para E-commerce {">"} €30K/mes
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.95] text-balance"
            >
              Escalamos tu Marca a <span className="text-gradient-gold">€100K Mensuales</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed"
            >
              No somos una agencia. Somos tu <span className="text-white font-bold">Growth Partner</span>.
              Implementamos ingeniería de atención y conversión para dominar tu nicho.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="flex flex-col items-center justify-center gap-6"
            >
              <a href="#booking" onClick={scrollToBooking} className="btn-premium group transition-all">
                Reservar Auditoría Gratuita
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <p className="text-sm text-zinc-500 flex items-center gap-2 font-medium">
                <CheckCircle2 className="h-4 w-4 text-brand-amber" /> Solo 2 plazas disponibles para el próximo mes
              </p>
            </motion.div>
          </div>
        </div>
      </header>
      {/* The Problem Section */}
      <section className="py-24 md:py-32 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-20 space-y-4">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">¿Por qué estás estancado?</h2>
            <p className="text-zinc-400 max-w-xl mx-auto text-lg">La mayoría de las marcas fallan en los mismos 3 pilares críticos.</p>
          </motion.div>
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                title: "Tráfico de Baja Calidad",
                desc: "Estás lanzando anuncios sin una estrategia de data-segmentación real, atrayendo curiosos, no compradores.",
                icon: AlertCircle
              },
              {
                title: "Fuga de Conversión",
                desc: "Tu tienda pierde el 98% de las visitas por falta de persuasión psicológica y optimización de UX.",
                icon: Target
              },
              {
                title: "LTV Insostenible",
                desc: "Dependes 100% de captación nueva. Sin retención, tu margen se lo queda Mark Zuckerberg.",
                icon: BarChart3
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="glass-card p-8 md:p-10 rounded-2xl space-y-6 hover:border-brand-amber/40 transition-all duration-300 group cursor-default"
              >
                <div className="h-14 w-14 rounded-xl bg-brand-amber/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-brand-amber/20 transition-all duration-300 shadow-glow">
                  <item.icon className="h-7 w-7 text-brand-amber" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold tracking-tight">{item.title}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      {/* ROI Calculator Section */}
      <section id="calculator" className="py-32 md:py-40 relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-amber/5 rounded-full blur-[120px] -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-20 space-y-4">
            <span className="text-brand-amber font-bold text-sm tracking-[0.3em] uppercase">El Simulador de Impacto</span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter">Visualiza tu Escalado</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-lg leading-relaxed">
              Ajusta los parámetros para ver cuánto dinero estás dejando sobre la mesa hoy mismo.
            </p>
          </motion.div>
          <ROICalculator />
        </div>
      </section>
      {/* Case Study Section */}
      <section className="py-24 md:py-32 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-[2.5rem] overflow-hidden grid grid-cols-1 lg:grid-cols-2 border-white/5">
            <div className="p-10 md:p-16 lg:p-20 space-y-10">
              <div className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-black uppercase tracking-widest border border-emerald-500/20">
                Case Study: Scandinavian
              </div>
              <h2 className="text-4xl md:text-5xl font-black leading-tight tracking-tight">De €12K a €114K en solo 90 días</h2>
              <div className="space-y-5">
                {[
                  "Optimización completa de Creativos (UGC Engineering)",
                  "Re-estructuración del Funnel de Ventas (High-Ticket)",
                  "Escalado Vertical Agresivo en Meta & TikTok Ads"
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-brand-amber/20 flex items-center justify-center">
                      <CheckCircle2 className="h-4 w-4 text-brand-amber" />
                    </div>
                    <span className="text-zinc-300 font-medium">{text}</span>
                  </div>
                ))}
              </div>
              <div className="pt-6">
                <Button variant="outline" asChild className="rounded-full border-zinc-700 hover:bg-zinc-800 px-8 py-6 text-base font-bold">
                  <a href="#booking" onClick={scrollToBooking}>Ver Detalles del Caso</a>
                </Button>
              </div>
            </div>
            <div className="bg-zinc-900/50 flex items-center justify-center p-10 md:p-16 lg:p-20 border-t lg:border-l lg:border-t-0 border-white/10 relative">
               <div className="space-y-8 w-full max-w-sm">
                  <div className="flex justify-between items-end border-b border-white/5 pb-4 group">
                    <span className="text-zinc-500 text-sm font-bold uppercase tracking-widest group-hover:text-zinc-300 transition-colors">ROAS Global</span>
                    <span className="text-3xl font-black text-brand-amber shadow-glow">4.8x</span>
                  </div>
                  <div className="flex justify-between items-end border-b border-white/5 pb-4 group">
                    <span className="text-zinc-500 text-sm font-bold uppercase tracking-widest group-hover:text-zinc-300 transition-colors">Crecimiento</span>
                    <span className="text-3xl font-black text-brand-amber shadow-glow">+850%</span>
                  </div>
                  <div className="flex justify-between items-end border-b border-white/5 pb-4 group">
                    <span className="text-zinc-500 text-sm font-bold uppercase tracking-widest group-hover:text-zinc-300 transition-colors">Nuevos Clientes</span>
                    <span className="text-3xl font-black text-brand-amber shadow-glow">+12.4K</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>
      {/* Booking Section */}
      <section id="booking" className="py-24 md:py-40 bg-zinc-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-amber/10 text-brand-amber text-xs font-bold uppercase tracking-widest border border-brand-amber/20 shadow-glow">
              <Calendar className="h-3.5 w-3.5" />
              Agenda Reservada
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter">Reserva tu Auditoría</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-lg leading-relaxed">
              En esta llamada de 15 minutos analizaremos tus números actuales y trazaremos la hoja de ruta para tu próximo salto de facturación.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <CalendlyWidget />
          </motion.div>
        </div>
      </section>
      {/* Warranty Section */}
      <section className="py-32 md:py-48 bg-zinc-950 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-12 md:p-20 rounded-[3rem] border-brand-amber/30 relative shadow-gold-glow"
          >
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-brand-amber p-5 rounded-2xl shadow-glow scale-110">
              <ShieldCheck className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-8 tracking-tight">Garantía Pro-Growth</h2>
            <p className="text-xl md:text-2xl text-zinc-200 leading-relaxed italic font-medium">
              "Si no logramos aumentar tu facturación en los primeros 60 días, trabajamos gratis hasta conseguirlo. Sin preguntas. Sin letra pequeña. El riesgo es 100% nuestro."
            </p>
          </motion.div>
        </div>
      </section>
      {/* Footer / Final CTA */}
      <footer className="py-24 md:py-32 border-t border-white/5 bg-zinc-950 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-16">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-7xl font-black tracking-tighter">¿Estás listo para escalar?</h2>
            <p className="text-zinc-500 text-lg">Solo aceptamos 1 nuevo Growth Partner al mes para asegurar calidad extrema.</p>
          </div>
          <div className="flex flex-col items-center gap-8">
            <a href="#booking" onClick={scrollToBooking} className="btn-premium group shadow-glow-lg">
              Aplicar para una Auditoría
              <ArrowUpRight className="ml-2 h-6 w-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-600 font-bold tracking-[0.3em]">
              <span>AGENCIA</span>
              <div className="h-1.5 w-1.5 rounded-full bg-zinc-800" />
              <span>CONSULTORÍA</span>
              <div className="h-1.5 w-1.5 rounded-full bg-zinc-800" />
              <span>SOCIOS DE CRECIMIENTO</span>
            </div>
          </div>
          <div className="pt-16 border-t border-white/5 text-zinc-700 text-[10px] font-bold uppercase tracking-[0.4em]">
            © {new Date().getFullYear()} PRO GROWTH SOLUTION SL. TODOS LOS DERECHOS RESERVADOS.
          </div>
        </div>
      </footer>
      <WhatsAppButton />
      <Toaster richColors closeButton theme="dark" />
    </div>
  );
}