import React from 'react';
import { Sparkles, Check, Clock, BookOpen, Layers, Package, Sliders, MessageCircle, ArrowRight, Video } from 'lucide-react';
import ScrollReveal from '@/components/ui/ScrollReveal';
import SectionErrorBoundary from '@/components/ui/SectionErrorBoundary';

export default function CapacitacionSection(): React.JSX.Element {
  const queAprenderas = [
    {
      icon: Package,
      title: "Lo que necesitas para tu cabina de faciales",
      description: "Equipos, útiles, productos y materiales esenciales."
    },
    {
      icon: Layers,
      title: "Cómo estructurar un tratamiento facial",
      description: "Pasos de un facial básico y cómo adaptarlo según las necesidades de cada piel."
    },
    {
      icon: Sparkles,
      title: "Tratamientos faciales básicos",
      description: "Acné, manchas, hidratación, piel sensible, limpieza profunda y más."
    },
    {
      icon: Sliders,
      title: "Productos, marcas y proveedores",
      description: "Lista personalizada de productos recomendados, su función, tipo de piel y dónde conseguirlos."
    },
    {
      icon: BookOpen,
      title: "Creación de tu menú inicial de faciales",
      description: "Te ayudo a estructurar tus servicios y establecer precios estratégicamente."
    }
  ];

  const queIncluye = [
    "Hasta 3 horas de capacitación privada 1:1 vía Zoom.",
    "Lista personalizada de productos, marcas y proveedores.",
    "Menú inicial de faciales y estrategia de precios.",
    "Seguimiento personalizado después de la capacitación.",
    "Espacio para resolver dudas y acompañamiento posterior."
  ];

  return (
    <div id="capacitacion" data-webild-section="capacitacion" data-section="capacitacion">
      <SectionErrorBoundary name="capacitacion">
        <section className="py-20 md:py-28 bg-background relative overflow-hidden">
          <div className="w-content-width mx-auto relative z-10 space-y-16 md:space-y-24">
            
            {/* Header & Main Intro */}
            <ScrollReveal variant="slide-up">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EDE6DA] text-[#3D3226] text-xs font-semibold tracking-widest uppercase border border-[#C9A961]/30">
                    <Sparkles className="w-3.5 h-3.5 text-[#C9A961]" />
                    <span>Capacitación Privada 1:1</span>
                  </div>
                  
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-foreground leading-tight">
                    THE NEXT LEVEL <span className="italic text-[#B8935F]">ESTHETICIAN</span>
                  </h2>

                  <div className="w-20 h-0.5 bg-[#C9A961]" />

                  <p className="text-lg md:text-xl text-accent leading-relaxed max-w-2xl font-light">
                    Lleva tus conocimientos al siguiente nivel e incorpora tratamientos faciales a tu negocio con seguridad, estructura y estrategia.
                  </p>

                  <div className="pt-2">
                    <a
                      href="https://wa.me/?text=Hola%2C%20quisiera%20recibir%20m%C3%A1s%20informaci%C3%B3n%20y%20disponibilidad%20sobre%20la%20Capacitaci%C3%B3n%20Privada%201%3A1"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#C9A961] text-[#FAF8F5] text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all hover:bg-[#B8935F] hover:shadow-lg transform hover:-translate-y-0.5"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Quiero llevar mi negocio al siguiente nivel</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5 relative">
                  <div className="relative mx-auto max-w-md lg:max-w-none">
                    <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#C9A961]/20 to-[#EDE6DA] blur-xl" />
                    <div className="relative rounded-2xl overflow-hidden border border-[#EDE6DA] shadow-xl bg-card aspect-[4/5]">
                      <img
                        src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=80"
                        alt="Capacitación privada de belleza y skincare"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#3D3226]/60 via-transparent to-transparent flex items-end p-6">
                        <div className="text-[#FAF8F5] space-y-1">
                          <p className="font-serif italic text-lg sm:text-xl">Experiencia exclusiva & personalizada</p>
                          <p className="text-xs uppercase tracking-widest text-[#FAF8F5]/80">Formación integral 1:1</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Section: ¿Qué aprenderás? */}
            <ScrollReveal variant="slide-up">
              <div className="space-y-10">
                <div className="text-center max-w-2xl mx-auto space-y-3">
                  <p className="text-xs font-semibold tracking-widest uppercase text-[#B8935F]">Plan de estudios</p>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif text-foreground">¿Qué aprenderás?</h3>
                  <div className="w-12 h-0.5 bg-[#C9A961] mx-auto" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {queAprenderas.map((item, index) => {
                    const IconComp = item.icon;
                    return (
                      <div
                        key={index}
                        className="p-6 sm:p-8 rounded-2xl bg-[#EDE6DA]/40 border border-[#EDE6DA] hover:border-[#C9A961]/50 transition-all duration-300 flex flex-col justify-between space-y-4 group"
                      >
                        <div className="space-y-4">
                          <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] border border-[#C9A961]/30 flex items-center justify-center text-[#B8935F] group-hover:bg-[#C9A961] group-hover:text-[#FAF8F5] transition-colors">
                            <IconComp className="w-6 h-6" />
                          </div>
                          <h4 className="text-lg font-serif font-medium text-foreground leading-snug">
                            {item.title}
                          </h4>
                          <p className="text-sm text-accent font-light leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>

            {/* Section: ¿Qué incluye? & Phrase of Value */}
            <ScrollReveal variant="slide-up">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* ¿Qué incluye? */}
                <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-[#EDE6DA] border border-[#C9A961]/20 flex flex-col justify-between space-y-6">
                  <div className="space-y-6">
                    <div>
                      <span className="text-xs font-semibold tracking-widest uppercase text-[#B8935F]">Beneficios exclusivos</span>
                      <h3 className="text-2xl sm:text-3xl font-serif text-foreground mt-1">¿Qué incluye?</h3>
                    </div>

                    <ul className="space-y-4">
                      {queIncluye.map((inc, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-foreground font-light">
                          <div className="w-5 h-5 rounded-full bg-[#C9A961]/20 text-[#B8935F] flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#C9A961]/20 flex items-center gap-2 text-xs text-accent uppercase tracking-wider">
                    <Video className="w-4 h-4 text-[#C9A961]" />
                    <span>Capacitación en vivo vía Zoom • Modalidad 1:1</span>
                  </div>
                </div>

                {/* Frase de Valor */}
                <div className="lg:col-span-5 p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#FAF8F5] to-[#EDE6DA]/60 border border-[#EDE6DA] flex flex-col justify-between space-y-8 relative overflow-hidden">
                  <div className="relative z-10 space-y-6">
                    <Sparkles className="w-8 h-8 text-[#C9A961]" />
                    <p className="text-lg sm:text-xl font-serif italic text-foreground leading-relaxed">
                      "Más que una capacitación, es el punto de partida para llevar tus tratamientos faciales a tu negocio con claridad, confianza y una guía profesional."
                    </p>
                  </div>

                  <div className="relative z-10 pt-4">
                    <a
                      href="https://wa.me/?text=Hola%2C%20quisiera%20recibir%20m%C3%A1s%20informaci%C3%B3n%20y%20disponibilidad%20sobre%20la%20Capacitaci%C3%B3n%20Privada%201%3A1"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#3D3226] text-[#FAF8F5] text-xs font-semibold tracking-widest uppercase hover:bg-[#C9A961] transition-colors"
                    >
                      <span>Solicitar Información</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

              </div>
            </ScrollReveal>

          </div>
        </section>
      </SectionErrorBoundary>
    </div>
  );
}