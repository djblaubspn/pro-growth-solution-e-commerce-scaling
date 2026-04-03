import React from 'react';
import { cn } from '@/lib/utils';
interface CalendlyWidgetProps {
  className?: string;
}
export function CalendlyWidget({ className }: CalendlyWidgetProps) {
  // Configured with dark theme parameters:
  // background: 09090b (zinc-950), text: ffffff, primary: f59e0b (brand-amber)
  const calendlyUrl = "https://calendly.com/djblaub?hide_landing_page_details=1&hide_gdpr_banner=1&background_color=09090b&text_color=ffffff&primary_color=f59e0b";
  return (
    <div className={cn("w-full overflow-hidden rounded-[2rem] glass-card border-brand-amber/10 bg-zinc-950 shadow-glass", className)}>
      <div
        className="calendly-inline-widget w-full min-h-[600px] sm:min-h-[700px] md:min-h-[850px]"
        style={{ position: 'relative' }}
      >
        <iframe
          src={calendlyUrl}
          width="100%"
          height="100%"
          frameBorder="0"
          title="Calendly Scheduling Page"
          className="w-full min-h-[600px] sm:min-h-[700px] md:min-h-[850px]"
          loading="lazy"
        />
      </div>
    </div>
  );
}