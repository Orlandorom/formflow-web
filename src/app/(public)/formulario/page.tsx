/**
 * Página de Formulario Público
 * Ruta: /formulario
 * Permite enviar solicitudes sin autenticación
 */

export const dynamic = "force-dynamic";

import { FormularioPublico } from "@/components/forms/FormularioPublico";

export const metadata = {
  title: "Enviar Solicitud | FormFlow",
  description: "Complete el formulario para registrar su solicitud",
};

export default function FormularioPage() {
  return (
    <main className="min-h-screen">
      <FormularioPublico />
    </main>
  );
}
