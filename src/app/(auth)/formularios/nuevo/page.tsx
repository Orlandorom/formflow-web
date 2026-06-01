export const dynamic = "force-dynamic";

import { FormularioPublico } from "@/components/forms/FormularioPublico";

export const metadata = {
  title: "Crear Formulario | FormFlow",
  description: "Crear un nuevo formulario",
};

export default function NuevoFormularioPage() {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="space-y-2 mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Crear Formulario</h1>
        <p className="text-gray-600">
          Crea un nuevo formulario para tu organización.
        </p>
      </div>

      {/* Reutiliza el formulario público para crear formularios desde el área autenticada */}
      <FormularioPublico />
    </div>
  );
}
