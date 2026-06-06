import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "./ui/card";

interface ExpertiseCardProps {
  Icon: LucideIcon;
  title: string;
  description: string;
}

export default function ExpertiseCard({ Icon, title, description }: ExpertiseCardProps) {
  return (
    <Card className="border-white/10 bg-black/60 transition-transform duration-300 hover:-translate-y-1">
      <CardContent className="p-3">
        <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="font-playfair text-headline-sm text-white mb-3">{title}</h3>
        <p className="text-body-md text-white/70 leading-7 mb-6">{description}</p>
        {/* <a
          href="#"
          className="inline-flex items-center gap-2 text-label-md text-primary transition-colors hover:text-white"
        >
          EN SAVOIR PLUS
          <ArrowRight className="h-4 w-4" />
        </a> */}
      </CardContent>
    </Card>
  );
}
