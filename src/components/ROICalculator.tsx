import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Users, ShoppingCart, DollarSign } from 'lucide-react';
export function ROICalculator() {
  const [traffic, setTraffic] = useState([50000]);
  const [conversion, setConversion] = useState([1.5]);
  const [ticket, setTicket] = useState([85]);
  const results = useMemo(() => {
    const currentRevenue = (traffic[0] * (conversion[0] / 100) * ticket[0]);
    // Our method improves conversion by at least 1.5% absolute points (conservative)
    const improvedConversion = conversion[0] + 1.5;
    const projectedRevenue = (traffic[0] * (improvedConversion / 100) * ticket[0]);
    const monthlyLift = projectedRevenue - currentRevenue;
    const yearlyLift = monthlyLift * 12;
    return {
      current: currentRevenue,
      projected: projectedRevenue,
      monthly: monthlyLift,
      yearly: yearlyLift,
      targetConv: improvedConversion
    };
  }, [traffic, conversion, ticket]);
  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('es-ES', { 
      style: 'currency', 
      currency: 'EUR', 
      maximumFractionDigits: 0 
    }).format(val);
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-6xl mx-auto">
      <Card className="glass-card border-white/10 p-2 md:p-4">
        <CardHeader className="pb-6">
          <CardTitle className="text-2xl font-black tracking-tight flex items-center gap-3">
            <div className="p-2 bg-brand-amber/10 rounded-lg">
              <TrendingUp className="text-brand-amber h-6 w-6" />
            </div>
            Tu Escenario Actual
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-10">
          <div className="space-y-5">
            <div className="flex justify-between items-center">
              <label className="text-sm font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                <Users className="h-4 w-4" /> Visitas/Mes
              </label>
              <span className="text-brand-amber font-mono text-xl font-black">{traffic[0].toLocaleString()}</span>
            </div>
            <Slider
              value={traffic}
              onValueChange={setTraffic}
              max={500000}
              step={5000}
              className="py-2"
            />
          </div>
          <div className="space-y-5">
            <div className="flex justify-between items-center">
              <label className="text-sm font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                <TrendingUp className="h-4 w-4" /> Conversión (%)
              </label>
              <span className="text-brand-amber font-mono text-xl font-black">{conversion[0].toFixed(1)}%</span>
            </div>
            <Slider
              value={conversion}
              onValueChange={setConversion}
              max={10}
              step={0.1}
              className="py-2"
            />
          </div>
          <div className="space-y-5">
            <div className="flex justify-between items-center">
              <label className="text-sm font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                <DollarSign className="h-4 w-4" /> Ticket Medio (€)
              </label>
              <span className="text-brand-amber font-mono text-xl font-black">{ticket[0]}€</span>
            </div>
            <Slider
              value={ticket}
              onValueChange={setTicket}
              max={500}
              step={5}
              className="py-2"
            />
          </div>
        </CardContent>
      </Card>
      <div className="flex flex-col justify-between space-y-6">
        <div className="glass-card p-8 md:p-12 rounded-3xl relative overflow-hidden group flex-grow flex flex-col justify-center border-brand-amber/20 bg-gradient-to-br from-zinc-900/80 to-brand-dark shadow-glow">
          <div className="absolute -top-6 -right-6 p-4 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
            <ShoppingCart className="h-48 w-48" />
          </div>
          <div className="relative z-10 space-y-4">
            <p className="text-xs md:text-sm text-brand-amber uppercase tracking-[0.3em] font-black">Crecimiento Mensual Proyectado</p>
            <div className="h-[70px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.h3
                  key={results.monthly}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="text-5xl md:text-7xl font-black text-white tracking-tighter"
                >
                  +{formatCurrency(results.monthly)}
                </motion.h3>
              </AnimatePresence>
            </div>
            <p className="mt-6 text-zinc-400 text-base md:text-lg leading-relaxed max-w-md">
              Implementando nuestra <span className="text-white font-bold">Ingeniería de Atención</span>, tu facturación mensual pasaría a ser de <span className="text-brand-amber font-black">{formatCurrency(results.projected)}</span>.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-card p-5 md:p-6 rounded-2xl border-white/5">
            <p className="text-[10px] md:text-xs text-zinc-500 mb-2 uppercase tracking-widest font-black">Extra Anual</p>
            <AnimatePresence mode="wait">
              <motion.p 
                key={results.yearly}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xl md:text-2xl font-black text-white"
              >
                +{formatCurrency(results.yearly)}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="glass-card p-5 md:p-6 rounded-2xl border-brand-amber/20 bg-brand-amber/5">
            <p className="text-[10px] md:text-xs text-zinc-500 mb-2 uppercase tracking-widest font-black">Conv. Objetivo</p>
            <AnimatePresence mode="wait">
              <motion.p 
                key={results.targetConv}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xl md:text-2xl font-black text-brand-amber"
              >
                {results.targetConv.toFixed(1)}%
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}