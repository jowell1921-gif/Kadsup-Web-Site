import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// El panel es privado: nunca debe aparecer en buscadores
export const metadata: Metadata = {
  title: { default: 'Panel', template: '%s | Panel Kadsup' },
  robots: { index: false, follow: false },
};

export default function LayoutPanel({ children }: { children: ReactNode }) {
  return <div className="min-h-dvh bg-niebla/60">{children}</div>;
}
