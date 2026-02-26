import { Card, CardContent } from "@/components/ui/card";
import { Award, Building, Users, Briefcase, CheckCircle2 } from "lucide-react";

export default function Highlights() {
  const highlights = [
    { icon: Award, label: "NIRF Rank", value: "#11 (Engineering)" },
    { icon: CheckCircle2, label: "Accreditation", value: "NAAC A++ Grade" },
    { icon: Building, label: "Campus Size", value: "1300+ Acres" },
    { icon: Users, label: "Students", value: "7,500+" },
    { icon: Briefcase, label: "Placement Rate", value: "96% Placed" },
  ];

  return (
    <section className="mx-auto w-full max-w-6xl px-6">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {highlights.map((item, index) => {
          const Icon = item.icon;
          return (
            <Card key={index} className="border-none bg-white shadow-sm transition-shadow hover:shadow-md">
              <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                <div className="mb-4 rounded-full bg-blue-50 p-3 text-blue-600">
                  <Icon className="h-6 w-6" />
                </div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">{item.label}</p>
                <p className="mt-1 font-semibold text-slate-900">{item.value}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}