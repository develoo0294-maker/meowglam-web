import Image from "next/image";

const STAR = "M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z";

function Star({ className, delay = 0 }: { className: string; delay?: number }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={`twinkle pointer-events-none absolute fill-crema ${className}`} style={{ animationDelay: `${delay}s` }}>
      <path d={STAR} />
    </svg>
  );
}

function Bear({ className, color }: { className: string; color: string }) {
  return (
    <svg aria-hidden viewBox="0 0 60 80" className={`deco ${className}`} fill={color} opacity="0.8">
      <circle cx="16" cy="11" r="9" /><circle cx="44" cy="11" r="9" /><circle cx="30" cy="24" r="20" />
      <ellipse cx="30" cy="54" rx="19" ry="21" /><circle cx="9" cy="46" r="8" /><circle cx="51" cy="46" r="8" />
      <circle cx="17" cy="72" r="8" /><circle cx="43" cy="72" r="8" />
      <ellipse cx="22" cy="17" rx="6" ry="4" fill="#fff" opacity="0.7" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="hero-bg relative overflow-hidden">
      <span aria-hidden className="orb deco -left-16 -top-16 h-44 w-44" />
      <span aria-hidden className="orb deco -bottom-20 -right-12 h-56 w-56" />
      <Star className="left-[8%] top-[46%] h-8 w-8" />
      <Star className="right-[10%] top-8 h-14 w-14" delay={0.8} />
      <Star className="bottom-10 left-[48%] h-6 w-6" delay={1.6} />
      <Bear className="bottom-6 left-4 w-12 -rotate-12" color="#FFF0C2" />
      <Bear className="right-4 top-[42%] w-10 rotate-12" color="#C2116B" />

      <div className="relative mx-auto grid max-w-7xl justify-items-center gap-10 px-5 pb-20 pt-10 text-center md:grid-cols-12 md:items-center md:px-10 md:pt-20 md:text-left">
        <div className="logo relative aspect-square w-full max-w-[18rem] overflow-hidden rounded-full border-4 border-paper shadow-2xl md:order-2 md:col-span-5 md:max-w-none">
          <Image src="/logo.jpg" alt="Logo de Meow Glam" fill priority sizes="(min-width: 768px) 40vw, 288px" className="scale-[1.02] object-cover" />
        </div>
        <div className="md:col-span-7">
          <h1 className="jelly font-display text-[clamp(4.5rem,20vw,10rem)] leading-[0.9]">
            <span className="word">Meow</span> <br />
            <span className="word">Glam</span>
          </h1>
          <div className="intro">
            <p className="mt-8 max-w-md rounded-3xl bg-paper/90 px-5 py-4 text-lg leading-relaxed text-ink">
              Nails &amp; brows artist en Ventanilla. Un homestudio donde cada cita es solo para ti.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#reservar" className="gummy inline-flex min-h-[52px] items-center justify-center rounded-full bg-ink px-8 font-semibold text-paper">Reservar cita</a>
              <a href="https://www.instagram.com/meowglam.co/" target="_blank" rel="noopener noreferrer" className="gummy inline-flex min-h-[52px] items-center justify-center rounded-full bg-crema px-8 font-semibold text-ink">Ver Instagram</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
