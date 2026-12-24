import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import BookingForm from "@/components/BookingForm";
import { getGallery, getServices } from "@/lib/data";
import { whatsappLink } from "@/lib/booking";

export const revalidate = 300;

const FAQ = [
  {
    q: "¿Atienden sin cita?",
    a: "No. Trabajamos solo con cita previa, todos los días. Así cada clienta tiene su espacio y su tiempo.",
  },
  {
    q: "¿Cómo confirmo mi cita?",
    a: "Al enviar tu solicitud, te escribimos por WhatsApp o correo para confirmar el horario.",
  },
  {
    q: "¿Puedo cancelar o reprogramar?",
    a: "Sí, avísanos con al menos 24 horas de anticipación. Política por confirmar.",
  },
  {
    q: "¿Dónde está el estudio?",
    a: "Es un homestudio en Ventanilla. Compartimos la dirección exacta al confirmar tu cita.",
  },
];

export default async function Home() {
  const [services, gallery] = await Promise.all([getServices(), getGallery()]);
  const wa = whatsappLink();
  const address = process.env.NEXT_PUBLIC_STUDIO_ADDRESS?.trim() ?? "";

  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
      >
        Saltar al contenido
      </a>

      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-10">
          <a href="#" className="font-display text-2xl text-oxblood">
            Meow Glam
          </a>
          <nav aria-label="Principal" className="flex items-center gap-6 text-sm">
            <a href="#servicios" className="hidden hover:text-oxblood sm:inline">Servicios</a>
            <a href="#galeria" className="hidden hover:text-oxblood sm:inline">Galería</a>
            <a href="#preguntas" className="hidden hover:text-oxblood sm:inline">Preguntas</a>
            <a href="#reservar" className="inline-flex min-h-[44px] items-center rounded-full bg-neon px-5 font-semibold text-ink gummy">
              Reservar
            </a>
          </nav>
        </div>
      </header>

      <main id="contenido">
        <Hero />

        <section id="servicios" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 md:px-10">
          <div className="reveal grid gap-6 md:grid-cols-12">
            <h2 className="font-display text-4xl text-oxblood md:col-span-4 md:text-5xl">Servicios</h2>
            <div className="md:col-span-8">
              <Services services={services} />
            </div>
          </div>
        </section>

        <section id="galeria" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 md:px-10">
          <div className="reveal grid gap-6 md:grid-cols-12">
            <h2 className="font-display text-4xl text-oxblood md:col-span-4 md:text-5xl">Trabajos</h2>
            <div className="md:col-span-8">
              <Gallery items={gallery} />
            </div>
          </div>
        </section>

        <section id="reservar" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 md:px-10">
          <div className="reveal grid gap-6 md:grid-cols-12">
            <h2 className="font-display text-4xl text-oxblood md:col-span-4 md:text-5xl">Reservar cita</h2>
            <div className="md:col-span-8">
              <BookingForm services={services} />
            </div>
          </div>
        </section>

        <section id="preguntas" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 md:px-10">
          <div className="reveal grid gap-6 md:grid-cols-12">
            <h2 className="font-display text-4xl text-oxblood md:col-span-4 md:text-5xl">Preguntas</h2>
            <div className="md:col-span-8">
              {FAQ.map((item) => (
                <details key={item.q} className="group mb-3 rounded-3xl border-2 border-line bg-white px-5 py-3 open:bg-crema">
                  <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-6 text-lg">
                    {item.q}
                    <span aria-hidden className="text-taupe transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-2 max-w-prose text-taupe">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 md:px-10">
          <div className="reveal grid gap-8 border-t border-line pt-12 md:grid-cols-12">
            <h2 className="font-display text-4xl text-oxblood md:col-span-4 md:text-5xl">Contacto</h2>
            <div className="grid gap-6 md:col-span-8">
              <div>
                <p className="text-sm text-taupe">WhatsApp</p>
                {wa ? (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-[44px] items-center rounded-full bg-neon px-6 text-sm font-semibold text-ink gummy">
                    Escribir por WhatsApp
                  </a>
                ) : (
                  <p className="mt-2">Número por confirmar.</p>
                )}
              </div>
              <div>
                <p className="text-sm text-taupe">Dirección</p>
                <p className="mt-2">{address || "Ventanilla. La dirección exacta se comparte al confirmar tu cita."}</p>
              </div>
              <a href="https://www.instagram.com/meowglam.co/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center underline underline-offset-4">Instagram: @meowglam.co</a>
              <p className="text-sm text-taupe">Atención todos los días, con cita previa.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 border-t border-line px-5 py-8 text-sm text-taupe md:px-10">
        <span>Meow Glam · Ventanilla</span>
        <span>Con cita previa</span>
      </footer>

      <div className="scroll-progress" aria-hidden="true" />
    </>
  );
}
