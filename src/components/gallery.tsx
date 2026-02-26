import Image from "next/image";

export default function GallerySection() {
  const images = [
    { 
      src: "/gallery/gate.webp", 
      title: "Main Campus Gate", 
      className: "md:col-span-2 md:row-span-2" 
    },
    { 
      src: "/gallery/building.webp", 
      title: "Academic Block", 
      className: "md:col-span-2 md:row-span-1" 
    },
    { 
      src: "/gallery/lab.webp", 
      title: "Advanced Research Labs", 
      className: "md:col-span-1 md:row-span-1" 
    },
    { 
      src: "/gallery/lecture.webp", 
      title: "Modern Lecture Halls", 
      className: "md:col-span-1 md:row-span-1" 
    },
  ];

  return (
    <section id="gallery" className="mx-auto w-full max-w-6xl px-6 scroll-mt-24">
      <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Campus Gallery</h2>
          <p className="mt-2 text-slate-600">Glimpses of life and infrastructure at our institute.</p>
        </div>
      </div>

     
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px] md:auto-rows-[300px]">
        {images.map((img, index) => (
          <div 
            key={index} 
            className={`group relative overflow-hidden rounded-2xl bg-slate-100 ${img.className}`}
          >
            <Image
              src={img.src} 
              alt={img.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            
           
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 transition-transform duration-500 group-hover:translate-y-0">
                <p className="text-lg font-semibold text-white tracking-wide">
                  {img.title}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}