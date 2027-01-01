import QuoteForm from "./components/QuoteForm";
const services = [
  "Diseño 3D personalizado",
  "Impresión bajo pedido",
  "Piezas y recambios",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f3ed] text-[#191919]">
      {/* NAVEGACIÓN */}
      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f5f3ed]/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#inicio" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ff711c] text-xl font-black text-white">
              IP
            </span>
            <span className="text-sm font-black leading-tight">
              IMPRESIÓN A
              <br />
              PRIMERA VISTA<span className="text-orange-500">.</span>
            </span>
          </a>

          <div className="hidden items-center gap-9 text-sm font-semibold md:flex">
            <a href="#inicio" className="hover:text-orange-600">Inicio</a>
            <a href="#servicios" className="hover:text-orange-600">Servicios</a>
            <a href="#proceso" className="hover:text-orange-600">Proceso</a>
            <a href="#contacto" className="hover:text-orange-600">Contacto</a>
          </div>

          <a
            href="#contacto"
            className="rounded-full bg-[#191919] px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            Pedir presupuesto ↗
          </a>
        </nav>
      </header>

      {/* PORTADA */}
      <section
        id="inicio"
        className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28"
      >
        <div>
          <div className="mb-9 inline-flex items-center gap-2 rounded-full border border-black/15 px-4 py-2 text-xs font-bold tracking-widest">
            <span className="h-2 w-2 rounded-full bg-orange-500" />
            DISEÑO 3D · PERSONALIZACIÓN · FABRICACIÓN
          </div>

          <h1 className="text-6xl font-black leading-[0.98] tracking-[-0.06em] md:text-8xl">
            Las ideas
            <br />
            también
            <br />
            <span className="text-[#ff711c]">se tocan.</span>
          </h1>

          <p className="mt-8 max-w-lg text-lg leading-8 text-[#55534f]">
            Convertimos ideas en objetos reales mediante diseño e
            impresión 3D. Desde una pieza que necesitas hasta una
            creación completamente personalizada.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#servicios"
              className="rounded-full bg-[#ff711c] px-7 py-4 font-bold text-white transition hover:bg-[#e65c0b]"
            >
              Descubrir servicios ↗
            </a>
            <a
              href="#contacto"
              className="rounded-full border border-black/20 px-7 py-4 font-bold transition hover:bg-black hover:text-white"
            >
              Tengo una idea
            </a>
          </div>

          <p className="mt-12 text-xs font-bold tracking-widest text-[#77736c]">
            DE UN BOCETO A UNA PIEZA REAL.
          </p>
        </div>

        {/* COMPOSICIÓN VISUAL */}
        <div className="relative flex min-h-[440px] items-center justify-center overflow-hidden rounded-[28px] bg-[#211f1d] p-8 text-white md:min-h-[550px]">
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-orange-600/20 blur-[90px]" />

          <div className="absolute left-8 top-8 text-xs font-bold tracking-[0.2em] text-white/60">
            ESTUDIO · OBJETOS · IDEAS
          </div>

          <div className="absolute right-8 top-8 text-xs font-bold text-orange-400">
            N.º 001
          </div>

          <div className="relative flex h-64 w-64 rotate-[-8deg] items-center justify-center rounded-[32px] border border-orange-400/40 bg-gradient-to-br from-[#ff852e] to-[#e95700] shadow-2xl shadow-orange-900/30 transition duration-500 hover:rotate-0 md:h-80 md:w-80">
            <div className="text-center text-[#191919]">
              <div className="text-8xl font-black tracking-tighter md:text-9xl">
                3D
              </div>
              <p className="mt-1 text-xs font-black tracking-[0.35em]">
                MADE REAL
              </p>
            </div>
          </div>

          <div className="absolute bottom-8 left-8 right-8 border-t border-white/15 pt-5">
            <p className="text-xs tracking-widest text-white/50">
              DEL CONCEPTO AL OBJETO
            </p>
            <p className="mt-2 text-xl font-bold">
              Fabricado con intención.
            </p>
          </div>

          <div className="absolute bottom-10 right-8 text-4xl text-orange-500">
            ✳
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      
{/* CATÁLOGO */}
<section id="servicios" className="bg-white px-6 py-24">
  <div className="mx-auto max-w-7xl">

    <div className="flex flex-wrap items-end justify-between gap-6">
      <div>
        <p className="text-xs font-black tracking-[0.2em] text-orange-600">
          NUESTRAS POSIBILIDADES
        </p>
        <h2 className="mt-5 text-4xl font-black tracking-tight md:text-6xl">
          Ideas que toman forma.
        </h2>
        <p className="mt-5 max-w-xl leading-7 text-neutral-500">
          Explora diferentes posibilidades de diseño y fabricación
          mediante impresión 3D. Cada proyecto puede adaptarse a ti.
        </p>
      </div>

      <span className="text-sm font-bold text-neutral-400">
        COLECCIÓN / 001
      </span>
    </div>

    <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

      {/* PRODUCTO 1 */}
      <article className="group">
        <div className="relative overflow-hidden bg-[#f2f0eb]">
          <img
            src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=700"
            alt="Accesorios de diseño para escritorio"
            className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute left-4 top-4 bg-white px-3 py-2 text-[10px] font-black tracking-widest">
            01 / DISEÑO
          </span>
        </div>
        <h3 className="mt-5 text-xl font-black">
          Accesorios personalizados
        </h3>
        <p className="mt-2 text-sm leading-6 text-neutral-500">
          Soportes, organizadores y pequeños objetos diseñados a tu gusto.
        </p>
        <a
          href="#contacto"
          className="mt-5 inline-block border-b-2 border-orange-500 pb-1 text-sm font-bold"
        >
          Consultar proyecto ↗
        </a>
      </article>

      {/* PRODUCTO 2 */}
      <article className="group">
        <div className="relative overflow-hidden bg-[#f2f0eb]">
          <img
            src="https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=700"
            alt="Objetos decorativos"
            className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute left-4 top-4 bg-white px-3 py-2 text-[10px] font-black tracking-widest">
            02 / HOGAR
          </span>
        </div>
        <h3 className="mt-5 text-xl font-black">
          Decoración
        </h3>
        <p className="mt-2 text-sm leading-6 text-neutral-500">
          Objetos decorativos con formas, texturas y personalidad propia.
        </p>
        <a
          href="#contacto"
          className="mt-5 inline-block border-b-2 border-orange-500 pb-1 text-sm font-bold"
        >
          Consultar proyecto ↗
        </a>
      </article>

      {/* PRODUCTO 3 */}
      <article className="group">
        <div className="relative overflow-hidden bg-[#f2f0eb]">
          <img
            src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=700"
            alt="Componentes y piezas técnicas"
            className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute left-4 top-4 bg-white px-3 py-2 text-[10px] font-black tracking-widest">
            03 / FUNCIÓN
          </span>
        </div>
        <h3 className="mt-5 text-xl font-black">
          Piezas y recambios
        </h3>
        <p className="mt-2 text-sm leading-6 text-neutral-500">
          Soluciones para componentes, adaptadores y piezas especiales.
        </p>
        <a
          href="#contacto"
          className="mt-5 inline-block border-b-2 border-orange-500 pb-1 text-sm font-bold"
        >
          Consultar proyecto ↗
        </a>
      </article>

      {/* PRODUCTO 4 */}
      <article className="group">
        <div className="relative overflow-hidden bg-[#f2f0eb]">
          <img
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=700"
            alt="Diseños creativos y formas personalizadas"
            className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute left-4 top-4 bg-white px-3 py-2 text-[10px] font-black tracking-widest">
            04 / CREATIVIDAD
          </span>
        </div>
        <h3 className="mt-5 text-xl font-black">
          Figuras y diseños
        </h3>
        <p className="mt-2 text-sm leading-6 text-neutral-500">
          Miniaturas, figuras y creaciones originales personalizadas.
        </p>
        <a
          href="#contacto"
          className="mt-5 inline-block border-b-2 border-orange-500 pb-1 text-sm font-bold"
        >
          Consultar proyecto ↗
        </a>
      </article>

    </div>

    <div className="mt-20 border-t border-black/10 pt-10">
      <p className="text-sm font-bold text-neutral-500">
        ¿NO ENCUENTRAS LO QUE BUSCAS?
      </p>
      <h3 className="mt-3 text-3xl font-black">
        Cuéntanos qué necesitas.
      </h3>
      <a
        href="#contacto"
        className="mt-6 inline-block rounded-full bg-[#191919] px-7 py-4 font-bold text-white transition hover:bg-orange-600"
      >
        Crear mi proyecto ↗
      </a>
    </div>

  </div>
</section>


      {/* CONTACTO */}
<QuoteForm />
      

      {/* PIE */}
      <footer className="bg-[#191919] px-6 py-8 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 text-sm">
          <p className="font-bold">IMPRESIÓN A PRIMERA VISTA.</p>
          <p className="text-white/50">© 2027 · Diseño e impresión 3D.</p>
        </div>
      </footer>
    </main>
  );
}
