/** El título lo pone cada página: el del compartido va en el idioma que eligió el dueño. */
export default function InformeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white font-sans text-ink-900">
      {children}
    </div>
  );
}
