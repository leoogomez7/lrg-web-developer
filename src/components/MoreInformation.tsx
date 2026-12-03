import { Banknote, CreditCard } from "lucide-react";
import { SectionLabel } from "./SectionLabel";

const projectRequirements = [
  "Seña del 50% del valor inicial.",
  "Logotipo de la marca en alta resolución.",
  "Fotografías, imágenes o material visual disponible.",
  "Información sobre servicios, productos o especialidades.",
  "Breve descripción de la empresa, marca o actividad profesional.",
  "Datos de contacto: WhatsApp, correo electrónico, dirección y horarios de atención.",
  "Enlaces a redes sociales.",
  "Material adicional para incorporar, como catálogos, documentos, certificados o reseñas.",
  "Acceso a Google Maps o Google Business Profile, si corresponde.",
  "Dominio web actual o nombre deseado para registrar, si corresponde.",
];

const workSteps = [
  "Abonás la seña del 50% para empezar el diseño.",
  "Realizo una demostración funcional de la web.",
  "Indicás qué modificar, quitar o agregar.",
  "Entrega final con el 50% restante abonado.",
];

export function MoreInformation() {
  return (
    <section className="relative min-h-screen px-6 pb-24 pt-32">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto mb-12 max-w-3xl text-center">
          <SectionLabel>Información del proyecto</SectionLabel>
          <h1 className="mt-4 font-display text-4xl font-semibold md:text-5xl">
            Cómo trabajamos <span className="text-gradient">juntos</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
            Conocé las formas de pago, las etapas del proceso y qué necesitamos
            para dar comienzo a tu proyecto web.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          <section
            aria-labelledby="payment-title"
            className="glass-strong rounded-3xl p-6 md:p-8"
          >
            <SectionLabel>Métodos de pago</SectionLabel>
            <h2
              id="payment-title"
              className="mt-3 font-display text-2xl font-semibold md:text-3xl"
            >
              ¿Cómo se abona?
            </h2>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <Banknote className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <span className="text-muted-foreground">
                  <strong className="text-foreground">
                    Transferencia bancaria
                  </strong>{" "}
                  sin recargo.
                </span>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <span className="text-muted-foreground">
                  <strong className="text-foreground">Tarjeta de crédito</strong>{" "}
                  con recargo del 15% y hasta 6 cuotas.
                </span>
              </li>
            </ul>
          </section>

          <section
            aria-labelledby="workflow-title"
            className="glass-strong rounded-3xl p-6 md:p-8"
          >
            <SectionLabel>Flujo de trabajo</SectionLabel>
            <h2
              id="workflow-title"
              className="mt-3 font-display text-2xl font-semibold md:text-3xl"
            >
              ¿Cómo trabajo?
            </h2>
            <ol className="mt-6 space-y-4">
              {workSteps.map((step, index) => (
                <li key={step} className="flex items-start gap-3 text-sm">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full glass text-[11px] font-mono text-accent">
                    {index + 1}
                  </span>
                  <span className="text-muted-foreground">{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section
            aria-labelledby="requirements-title"
            className="glass-strong rounded-3xl p-6 lg:col-span-2 md:p-8"
          >
            <SectionLabel>Para empezar</SectionLabel>
            <h2
              id="requirements-title"
              className="mt-3 font-display text-2xl font-semibold md:text-3xl"
            >
              Hoja de ruta y material necesario
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Para comenzar el proyecto y organizar los plazos, necesitaremos:
            </p>
            <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {projectRequirements.map((requirement, index) => (
                <li
                  key={requirement}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-black/10 p-3 text-xs leading-relaxed text-muted-foreground"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-accent/30 text-[10px] font-mono text-accent">
                    {index + 1}
                  </span>
                  <span>{requirement}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </section>
  );
}
