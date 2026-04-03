import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
interface WhatsAppButtonProps {
  className?: string;
}
export function WhatsAppButton({ className }: WhatsAppButtonProps) {
  const whatsappUrl = 'https://wa.me/34699752274?text=Hola%20Jairo%2C%20quiero%20mi%20auditor%C3%ADa';
  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className={cn(
        "fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand-amber text-white shadow-gold-glow transition-colors hover:bg-brand-gold md:bottom-8 md:right-8 lg:h-16 lg:w-16",
        className
      )}
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle className="h-7 w-7 md:h-8 md:w-8" />
      <span className="absolute -top-1 -right-1 flex h-4 w-4">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-4 w-4 bg-amber-500"></span>
      </span>
    </motion.a>
  );
}