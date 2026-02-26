import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 text-center pt-24">
      <Badge
        variant="secondary"
        className="mb-6 rounded-full px-4 py-1 text-sm text-blue-600 bg-blue-100 hover:bg-blue-200"
      >
        Admissions Open 2026-27
      </Badge>
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-slate-900">
        Indian Institute of Technology
      </h1>
      <div className="mt-4 flex items-center justify-center gap-2 text-slate-500">
        <MapPin className="h-5 w-5" />
        <span className="text-lg">Varanasi, Uttar Pradesh</span>
      </div>
      <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
        A premier institution dedicated to excellence in engineering, science,
        and technology. Empowering the next generation of innovators and
        leaders.
      </p>
      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Button
          size="lg"
          className="w-full sm:w-auto rounded-full px-8 text-md shadow-md cursor-pointer"
        >
          Apply for Admission
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="w-full cursor-pointer sm:w-auto rounded-full px-8 text-md border-slate-300"
        >
          <Download className="mr-2 h-4 w-4" />
          Download Brochure
        </Button>
      </div>
    </section>
  );
}
