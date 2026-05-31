interface ExpertiseCardProps {
  icon: string; // Material Symbols icon name
  title: string;
  description: string;
}

export default function ExpertiseCard({ icon, title, description }: ExpertiseCardProps) {
  return (
    <div className="flex-shrink-0 w-80 group bg-[#121212] p-8 border border-white/5 hover:border-primary/50 transition-all duration-300 expertise-card hover:-translate-y-2">
      <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-primary/10 border border-primary/20 mb-8 icon-box transition-all duration-300">
        <span className="material-symbols-outlined text-primary text-2xl">{icon}</span>
      </div>
      <h3 className="font-playfair text-headline-sm text-white mb-4">{title}</h3>
      <p className="text-body-md text-surface-variant/70 mb-6">{description}</p>
      <a
        href="#"
        className="text-label-md text-primary hover:text-white transition-colors flex items-center gap-2"
      >
        EN SAVOIR PLUS
        <span className="material-symbols-outlined">arrow_forward</span>
      </a>
    </div>
  );
}
