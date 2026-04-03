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
      yearly: yearlyLift
    };
  }, [traffic, conversion, ticket]);
  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(val);
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-5xl mx-auto">
      <Card className="glass-card border-white/10">
        <CardHeader>
          <CardTitle className="text-xl font-bold flex items-center gap-2">
            <TrendingUp className="text-brand-amber h-5 w-5" />
            Configura tu E-commerce
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium flex items-center gap-2">
                <Users className="h-4 w-4 text-muted-foreground" /> Visitas Mensuales
              </label>
              <span className="text-brand-amber font-mono font-bold">{traffic[0].toLocaleString()}</span>
            </div>
            <Slider
              value={traffic}
              onValueChange={setTraffic}
              max={500000}
              step={5000}
              className="py-2"
            />
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-muted-foreground" /> Tasa de Conversión (%)
              </label>
              <span className="text-brand-amber font-mono font-bold">{conversion[0].toFixed(1)}%</span>
            </div>
            <Slider
              value={conversion}
              onValueChange={setConversion}
              max={10}
              step={0.1}
              className="py-2"
            />
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-muted-foreground" /> Ticket Medio (€)
              </label>
              <span className="text-brand-amber font-mono font-bold">{ticket[0]}€</span>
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
      <div className="flex flex-col justify-center space-y-6">
        <div className="glass-card p-8 rounded-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <ShoppingCart className="h-24 w-24" />
          </div>
          <p className="text-sm text-muted-foreground uppercase tracking-widest mb-2 font-semibold">Crecimiento Mensual Proyectado</p>
          <motion.h3 
            key={results.monthly}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-black text-brand-amber"
          >
            +{formatCurrency(results.monthly)}
          </motion.h3>
          <p className="mt-4 text-zinc-400 text-sm leading-relaxed">
            Aplicando nuestra <span className="text-white font-semibold">Ingeniería de Atención</span>, tu e-commerce podría facturar un total de <span className="text-white font-bold">{formatCurrency(results.projected)}</span> al mes.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-card p-4 rounded-xl">
            <p className="text-xs text-muted-foreground mb-1 uppercase">Extra Anual</p>
            <p className="text-xl font-bold text-white">+{formatCurrency(results.yearly)}</p>
          </div>
          <div className="glass-card p-4 rounded-xl">
            <p className="text-xs text-muted-foreground mb-1 uppercase">Conversión Objetivo</p>
            <p className="text-xl font-bold text-brand-amber">{(conversion[0] + 1.5).toFixed(1)}%</p>
          </div>
        </div>
      </div>
    </div>
  );
}