
"use client";

import { useRef, useState, type FormEvent } from "react";

export default function QuoteForm() {
  const [file, setFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const formData = new FormData(e.currentTarget);

      if (file) {
        formData.set("file", file);
      }

      const response = await fetch("/api/quote", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "No se pudo enviar la solicitud."
        );
      }

      setSubmitted(true);
      formRef.current?.reset();
      setFile(null);

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Ha ocurrido un error al enviar el formulario."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contacto" className="bg-[#f5f3ed] px-6 py-24">
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-2">

        <div>
          <p className="text-xs font-black tracking-[0.2em] text-orange-600">
            CUÉNTANOS TU PROYECTO
          </p>

          <h2 className="mt-6 text-5xl font-black leading-tight tracking-tight md:text-7xl">
            Tu idea merece hacerse realidad.
          </h2>

          <p className="mt-7 max-w-lg text-lg leading-8 text-neutral-600">
            Explícanos qué necesitas. Puedes enviarnos tu diseño
            3D o contarnos tu idea desde cero.
          </p>

          <div className="mt-12 space-y-5">
            {[
              "Diseño de piezas personalizadas",
              "Impresión 3D bajo pedido",
              "Repuestos y soluciones técnicas",
              "Proyectos completamente originales",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-500 text-white">
                  ✓
                </span>
                <span className="font-semibold">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-black/10 bg-white p-7 md:p-10">

          {submitted ? (
            <div className="py-16 text-center">
              <div className="text-5xl text-orange-500">✓</div>

              <h3 className="mt-6 text-3xl font-black">
                ¡Solicitud enviada!
              </h3>

              <p className="mt-4 leading-7 text-neutral-500">
                Hemos recibido tu solicitud correctamente.
                Nos pondremos en contacto contigo lo antes posible.
              </p>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-8 font-bold text-orange-600"
              >
                Enviar otra solicitud
              </button>
            </div>
          ) : (

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              <div>
                <label className="mb-2 block text-sm font-bold">
                  Nombre y apellidos *
                </label>

                <input
                  required
                  name="name"
                  type="text"
                  maxLength={120}
                  placeholder="Tu nombre"
                  className="w-full border border-black/15 bg-[#faf9f6] px-4 py-4 outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold">
                  Correo electrónico *
                </label>

                <input
                  required
                  name="email"
                  type="email"
                  maxLength={254}
                  placeholder="tu@email.com"
                  className="w-full border border-black/15 bg-[#faf9f6] px-4 py-4 outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold">
                  Tipo de proyecto *
                </label>

                <select
                  required
                  name="projectType"
                  defaultValue=""
                  className="w-full border border-black/15 bg-[#faf9f6] px-4 py-4 outline-none focus:border-orange-500"
                >
                  <option value="" disabled>
                    Selecciona una opción
                  </option>
                  <option>Diseño 3D personalizado</option>
                  <option>Impresión de archivo existente</option>
                  <option>Piezas y recambios</option>
                  <option>Decoración y accesorios</option>
                  <option>Figuras y miniaturas</option>
                  <option>Otro proyecto</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold">
                  Describe tu proyecto *
                </label>

                <textarea
                  required
                  name="description"
                  maxLength={5000}
                  rows={5}
                  placeholder="Explícanos qué pieza necesitas, para qué sirve y cómo te gustaría que fuese..."
                  className="w-full resize-y border border-black/15 bg-[#faf9f6] px-4 py-4 outline-none focus:border-orange-500"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-bold">
                    Medidas aproximadas
                  </label>

                  <input
                    name="measurements"
                    type="text"
                    maxLength={100}
                    placeholder="Ej. 10 x 5 x 3 cm"
                    className="w-full border border-black/15 bg-[#faf9f6] px-4 py-4 outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold">
                    Número de unidades
                  </label>

                  <input
                    name="quantity"
                    type="number"
                    min="1"
                    max="9999"
                    defaultValue="1"
                    required
                    className="w-full border border-black/15 bg-[#faf9f6] px-4 py-4 outline-none focus:border-orange-500"
                  />
                </div>

              </div>

              <div>
                <label className="mb-3 block text-sm font-bold">
                  Adjuntar diseño o imagen
                </label>

                <label className="flex cursor-pointer flex-col items-center border-2 border-dashed border-black/20 bg-[#faf9f6] px-5 py-9 text-center transition hover:border-orange-500">

                  <span className="text-3xl">↑</span>

                  <span className="mt-3 font-bold">
                    Seleccionar archivo
                  </span>

                  <span className="mt-2 text-xs text-neutral-500">
                    STL, OBJ, 3MF, STEP, STP, PNG o JPG (máx. 10 MB)
                  </span>

                  <input
                    name="file"
                    type="file"
                    accept=".stl,.obj,.3mf,.step,.stp,.png,.jpg,.jpeg"
                    className="hidden"
                    onChange={(e) =>
                      setFile(e.target.files?.[0] ?? null)
                    }
                  />

                </label>

                {file && (
                  <div className="mt-3 flex items-center justify-between gap-3 text-sm">

                    <span className="truncate font-semibold">
                      {file.name}
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        setFile(null);
                        const input = formRef.current?.elements.namedItem("file") as HTMLInputElement | null;
                        if (input) input.value = "";
                      }}
                      className="font-bold text-red-600"
                    >
                      Quitar
                    </button>

                  </div>
                )}
              </div>

              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#191919] px-7 py-5 font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading
                  ? "Enviando solicitud..."
                  : "Enviar solicitud ↗"}
              </button>

              <p className="text-xs leading-5 text-neutral-500">
                Tus datos se utilizarán para gestionar tu solicitud
                de presupuesto y contactar contigo.
              </p>

            </form>
          )}
        </div>
      </div>
    </section>
  );
}
