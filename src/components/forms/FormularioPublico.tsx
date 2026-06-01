/**
 * FormularioPublico Component
 * Formulario público para envío de solicitudes (sin autenticación)
 */

"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCategorias } from "@/hooks/useCategorias";
import formularioService from "@/services/formulario.service";
import { CreateFormularioDTO } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";

// Schema de validación
const createFormularioSchema = z.object({
  titulo: z
    .string()
    .min(3, "El título debe tener al menos 3 caracteres")
    .max(100, "El título no puede exceder 100 caracteres"),
  descripcion: z
    .string()
    .min(10, "La descripción debe tener al menos 10 caracteres")
    .max(500, "La descripción no puede exceder 500 caracteres"),
  categoriaId: z.string().uuid("Seleccione una categoría válida"),
  solicitanteNombre: z
    .string()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(100, "El nombre no puede exceder 100 caracteres"),
  solicitanteEmail: z.string().email("Ingrese un correo electrónico válido"),
  datosAdicionales: z
    .string()
    .max(500, "Los datos adicionales no pueden exceder 500 caracteres")
    .optional(),
});

type FormData = z.infer<typeof createFormularioSchema>;

export function FormularioPublico() {
  const { data: categorias, isLoading: loadingCategorias } = useCategorias();
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(createFormularioSchema),
    defaultValues: {
      titulo: "",
      descripcion: "",
      categoriaId: "",
      solicitanteNombre: "",
      solicitanteEmail: "",
      datosAdicionales: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setSubmitError(null);
    setSubmitSuccess(false);

    try {
      const formularioData: CreateFormularioDTO = {
        titulo: data.titulo,
        descripcion: data.descripcion,
        categoriaId: data.categoriaId,
        solicitanteNombre: data.solicitanteNombre,
        solicitanteEmail: data.solicitanteEmail,
        datosAdicionales: data.datosAdicionales
          ? { adicionales: data.datosAdicionales }
          : undefined,
      };

      await formularioService.createFormulario(formularioData);

      setSubmitSuccess(true);
      reset();

      // Mostrar número de radicado
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    } catch (error: unknown) {
      const err = error as {
        response?: { data?: { message?: string; errors?: string[] } };
      };
      const mensajeError =
        err.response?.data?.message ||
        err.response?.data?.errors?.[0] ||
        "Error al enviar el formulario. Intente nuevamente.";
      setSubmitError(mensajeError);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <Card className="max-w-2xl mx-auto shadow-lg">
        <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-lg">
          <CardTitle className="text-2xl">Enviar Solicitud</CardTitle>
          <CardDescription className="text-blue-100">
            Complete el formulario para registrar su solicitud
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-8">
          {submitSuccess && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-green-900">
                  ¡Solicitud enviada exitosamente!
                </p>
                <p className="text-sm text-green-700">
                  Recibirá una confirmación por correo electrónico
                </p>
              </div>
            </div>
          )}

          {submitError && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-red-900">
                  Error al enviar
                </p>
                <p className="text-sm text-red-700">{submitError}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Título */}
            <div className="space-y-2">
              <Label
                htmlFor="titulo"
                className="text-sm font-medium text-gray-700"
              >
                Título *
              </Label>
              <Input
                id="titulo"
                placeholder="Ingrese el título de la solicitud"
                {...register("titulo")}
                className="border-gray-300"
                disabled={isSubmitting}
              />
              {errors.titulo && (
                <p className="text-sm text-red-500">{errors.titulo.message}</p>
              )}
            </div>

            {/* Descripción */}
            <div className="space-y-2">
              <Label
                htmlFor="descripcion"
                className="text-sm font-medium text-gray-700"
              >
                Descripción *
              </Label>
              <textarea
                id="descripcion"
                placeholder="Describa en detalle su solicitud"
                {...register("descripcion")}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                rows={4}
                disabled={isSubmitting}
              />
              {errors.descripcion && (
                <p className="text-sm text-red-500">
                  {errors.descripcion.message}
                </p>
              )}
            </div>

            {/* Categoría */}
            <div className="space-y-2">
              <Label
                htmlFor="categoriaId"
                className="text-sm font-medium text-gray-700"
              >
                Categoría *
              </Label>
              <select
                id="categoriaId"
                {...register("categoriaId")}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                disabled={isSubmitting || loadingCategorias}
              >
                <option value="">Seleccione una categoría</option>
                {categorias.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.nombre}
                  </option>
                ))}
              </select>
              {errors.categoriaId && (
                <p className="text-sm text-red-500">
                  {errors.categoriaId.message}
                </p>
              )}
            </div>

            {/* Nombre del Solicitante */}
            <div className="space-y-2">
              <Label
                htmlFor="solicitanteNombre"
                className="text-sm font-medium text-gray-700"
              >
                Nombre del Solicitante *
              </Label>
              <Input
                id="solicitanteNombre"
                placeholder="Ingrese su nombre completo"
                {...register("solicitanteNombre")}
                className="border-gray-300"
                disabled={isSubmitting}
              />
              {errors.solicitanteNombre && (
                <p className="text-sm text-red-500">
                  {errors.solicitanteNombre.message}
                </p>
              )}
            </div>

            {/* Email del Solicitante */}
            <div className="space-y-2">
              <Label
                htmlFor="solicitanteEmail"
                className="text-sm font-medium text-gray-700"
              >
                Correo Electrónico *
              </Label>
              <Input
                id="solicitanteEmail"
                type="email"
                placeholder="correo@ejemplo.com"
                {...register("solicitanteEmail")}
                className="border-gray-300"
                disabled={isSubmitting}
              />
              {errors.solicitanteEmail && (
                <p className="text-sm text-red-500">
                  {errors.solicitanteEmail.message}
                </p>
              )}
            </div>

            {/* Datos Adicionales */}
            <div className="space-y-2">
              <Label
                htmlFor="datosAdicionales"
                className="text-sm font-medium text-gray-700"
              >
                Información Adicional (Opcional)
              </Label>
              <textarea
                id="datosAdicionales"
                placeholder="Agregue cualquier información adicional que considere relevante"
                {...register("datosAdicionales")}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                rows={3}
                disabled={isSubmitting}
              />
              {errors.datosAdicionales && (
                <p className="text-sm text-red-500">
                  {errors.datosAdicionales.message}
                </p>
              )}
            </div>

            {/* Botones */}
            <div className="flex gap-3 pt-6">
              <Button
                type="submit"
                disabled={isSubmitting || loadingCategorias}
                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  "Enviar Solicitud"
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => reset()}
                disabled={isSubmitting}
              >
                Limpiar
              </Button>
            </div>

            <p className="text-xs text-gray-500 text-center">
              Los campos marcados con * son obligatorios
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
