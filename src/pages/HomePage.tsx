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
export function HomePage() {
  const scrollToBooking = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  return (
    <div className="min-h-screen bg-zinc-950 text-foreground selection:bg-brand-amber selection:text-white">
      {/* Hero Section */}
      <header className="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24">
        <div className="absolute inset-0 bg-gradient-dark pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-brand-amber text-xs font-bold uppercase tracking-widest border-amber-500/20"
            >
              <Zap className="h-3 w-3 fill-current" />
              Exclusivo para E-commerce {">"} €30K/mes
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1] text-balance"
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
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <a href="#booking" onClick={scrollToBooking} className="btn-premium group">
                Reservar Auditoría Gratuita
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <p className="text-xs text-zinc-500 flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-amber" /> Solo 2 plazas disponibles para Mayo
              </p>
            </motion.div>
          </div>
        </div>
      </header>
      {/* The Problem Section */}
      <section className="py-24 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold">¿Por qué estás estancado?</h2>
            <p className="text-zinc-400 max-w-xl mx-auto">La mayoría de las marcas fallan en los mismos 3 pilares críticos.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                {...fadeInUp}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 rounded-2xl space-y-4 hover:border-brand-amber/30 transition-colors"
              >
                <div className="h-12 w-12 rounded-lg bg-brand-amber/10 flex items-center justify-center">
                  <item.icon className="h-6 w-6 text-brand-amber" />
                </div>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* ROI Calculator Section */}
      <section id="calculator" className="py-32 relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-amber/5 rounded-full blur-[120px] -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-20 space-y-4">
            <span className="text-brand-amber font-bold text-sm tracking-widest uppercase">El Simulador de Impacto</span>
            <h2 className="text-4xl md:text-6xl font-black">Visualiza tu Escalado</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">Ajusta los parámetros para ver cuánto dinero estás dejando sobre la mesa hoy mismo.</p>
          </motion.div>
          <ROICalculator />
        </div>
      </section>
      {/* Case Study Section */}
      <section className="py-24 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8 md:p-16 space-y-8">
              <div className="inline-block px-3 py-1 rounded bg-green-500/10 text-green-500 text-xs font-bold uppercase tracking-widest">Case Study: Scandinavian</div>
              <h2 className="text-4xl font-bold leading-tight">De €12K a €114K en 90 días</h2>
              <div className="space-y-4">
                {[
                  "Optimización completa de Creativos (UGC Engineering)",
                  "Re-estructuración del Funnel de Ventas",
                  "Escalado Vertical en Meta & TikTok Ads"
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-brand-amber" />
                    <span className="text-zinc-300">{text}</span>
                  </div>
                ))}
              </div>
              <div className="pt-4">
                <Button variant="outline" asChild className="rounded-full border-zinc-700 hover:bg-zinc-800">
                  <a href="#booking" onClick={scrollToBooking}>Ver Detalles del Caso</a>
                </Button>
              </div>
            </div>
            <div className="bg-zinc-900 flex items-center justify-center p-12 border-l border-white/5 relative">
               <div className="space-y-6 w-full max-w-sm">
                  <div className="flex justify-between items-end border-b border-white/10 pb-2">
                    <span className="text-zinc-500 text-sm">ROAS</span>
                    <span className="text-2xl font-bold text-brand-amber">4.8x</span>
                  </div>
                  <div className="flex justify-between items-end border-b border-white/10 pb-2">
                    <span className="text-zinc-500 text-sm">Crecimiento</span>
                    <span className="text-2xl font-bold text-brand-amber">+850%</span>
                  </div>
                  <div className="flex justify-between items-end border-b border-white/10 pb-2">
                    <span className="text-zinc-500 text-sm">Nuevos Clientes</span>
                    <span className="text-2xl font-bold text-brand-amber">+12.400</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>
      {/* Booking Section */}
      <section id="booking" className="py-24 md:py-32 bg-zinc-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-brand-amber/10 text-brand-amber text-xs font-bold uppercase tracking-widest border border-brand-amber/20">
              <Calendar className="h-3 w-3" />
              Agenda Reservada
            </div>
            <h2 className="text-4xl md:text-6xl font-black">Reserva tu Auditoría Estratégica</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
              En esta llamada de 15 minutos analizaremos tus números actuales y trazaremos la hoja de ruta para tu próximo salto de facturación.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <CalendlyWidget />
          </motion.div>
        </div>
      </section>
      {/* Warranty Section */}
      <section className="py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <motion.div {...fadeInUp} className="glass-card p-12 rounded-3xl border-brand-amber/20 relative">
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-brand-amber p-4 rounded-2xl shadow-gold-glow">
              <ShieldCheck className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-3xl md:text-5xl font-black mb-6">Garantía Pro-Growth</h2>
            <p className="text-xl text-zinc-300 leading-relaxed italic">
              "Si no logramos aumentar tu facturación en los primeros 60 días, trabajamos gratis hasta conseguirlo. Sin preguntas. Sin letra pequeña. El riesgo es 100% nuestro."
            </p>
          </motion.div>
        </div>
      </section>
      {/* Footer / Final CTA */}
      <footer className="py-24 border-t border-white/5 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-6xl font-black">¿Estás listo para escalar?</h2>
            <p className="text-zinc-500">Solo aceptamos 1 nuevo Growth Partner al mes para asegurar calidad extrema.</p>
          </div>
          <div className="flex flex-col items-center gap-6">
            <a href="#booking" onClick={scrollToBooking} className="btn-premium group">
              Aplicar para una Auditoría
              <ArrowUpRight className="ml-2 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
            <div className="flex items-center gap-4 text-xs text-zinc-600 font-medium">
              <span>AGENCIA</span>
              <span className="h-1 w-1 rounded-full bg-zinc-800" />
              <span>CONSULTORÍA</span>
              <span className="h-1 w-1 rounded-full bg-zinc-800" />
              <span>SOCIOS DE CRECIMIENTO</span>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 text-zinc-600 text-[10px] uppercase tracking-widest">
            © {new Date().getFullYear()} PRO GROWTH SOLUTION SL. TODOS LOS DERECHOS RESERVADOS.
          </div>
        </div>
      </footer>
      <WhatsAppButton />
      <Toaster richColors closeButton theme="dark" />
    </div>
  );
}