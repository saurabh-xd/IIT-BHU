import { Card, CardContent } from "@/components/ui/card";
import { Trophy, TrendingUp, Target, Building2 } from "lucide-react";

export default function PlacementsSection() {
  const stats = [
    { 
      label: "Highest Package", 
      value: "₹ 1.20 Cr", 
      subtitle: "International Offer",
      icon: Trophy,
      iconColor: "text-amber-600",
      iconBg: "bg-amber-100"
    },
    { 
      label: "Average Package", 
      value: "₹ 24.5 LPA", 
      subtitle: "Overall Batch",
      icon: TrendingUp,
      iconColor: "text-blue-600",
      iconBg: "bg-blue-100"
    },
    { 
      label: "Median Package", 
      value: "₹ 18.0 LPA", 
      subtitle: "B.Tech Programs",
      icon: Target,
      iconColor: "text-emerald-600",
      iconBg: "bg-emerald-100"
    },
  ];

  const recruiters = [
    "Google", "Microsoft", "Amazon", "Apple", "Goldman Sachs", 
    "TCS", "Infosys", "Wipro", "Accenture", "IBM", "Intel", "Cisco"
  ];

  return (
    <section id="placements" className="mx-auto w-full max-w-6xl px-6 scroll-mt-24">
      <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Placement Highlights</h2>
          <p className="mt-2 text-slate-600">Record-breaking placements for the class of 2025.</p>
        </div>
      </div>
      
     
      <div className="grid gap-6 md:grid-cols-3 mb-12">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card 
              key={index} 
              className="border border-slate-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-blue-100"
            >
              <CardContent className="p-8">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                      {stat.label}
                    </p>
                    <h3 className="mt-3 text-4xl font-extrabold text-slate-900">
                      {stat.value}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-slate-500">
                      {stat.subtitle}
                    </p>
                  </div>
                  <div className={`rounded-xl p-3 ${stat.iconBg} ${stat.iconColor}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      
      <div className="rounded-3xl bg-slate-100 p-8 border border-slate-150">
        <div className="mb-6 flex items-center gap-2">
          <Building2 className="h-5 w-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-slate-900">Top Corporate Partners</h3>
        </div>
        
        <div className="flex flex-wrap gap-3">
          {recruiters.map((company, index) => (
            <div 
              key={index} 
              className="cursor-default rounded-full bg-white px-5 py-2.5 text-sm font-medium text-slate-600 shadow-sm border border-dashed border-slate-300 transition-all hover:border-blue-400 hover:text-blue-700 hover:shadow-md duration-300"
            >
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}