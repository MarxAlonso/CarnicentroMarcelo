import type { Metadata } from "next";

import { Banner } from "@/components/Banner/Banner";
import { FranjaMostrador } from "@/common/InicioComp/FranjaMostrador";
import ExperienciaCarnicera from "@/common/InicioComp/ExperienciaCarnicera";
import { CatalogoCarnes } from "@/common/InicioComp/CatalogoCarnes";
import { GuiasYHerramientas } from "@/common/InicioComp/GuiasYHerramientas";
import { MapaUbicacion } from "@/components/Ubicacion/MapaUbicacion";
import Testimonios from "@/common/InicioComp/Testimonios";
import FAQSection from "@/common/InicioComp/FAQSection";
import { ExplorarCarnesSection } from "@/common/InicioComp/ExplorarCarnesSection";
import { ADDRESS, SITE } from "@/lib/site";
import { CATALOGO } from "@/content/catalogo";
import { buildBreadcrumbSchema, jsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: `${SITE.name} | Carnicería en Caquetá, San Martín de Porres`,
  // 147 caracteres
  description: `Carnicería en ${ADDRESS.zona}, ${ADDRESS.district}, Lima: ${CATALOGO.length} cortes frescos de res y cerdo con precio por kilo. Delivery y pedidos por WhatsApp al ${SITE.phoneLocal}.`,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(buildBreadcrumbSchema([{ nombre: "Inicio", url: "/" }]))}
      />
      <Banner />
      <FranjaMostrador />
      <ExperienciaCarnicera />
      <ExplorarCarnesSection />
      <CatalogoCarnes />
      <GuiasYHerramientas />
      <Testimonios />
      <section className="bg-surface py-16">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <MapaUbicacion />
        </div>
      </section>
      <FAQSection />
    </>
  );
}
