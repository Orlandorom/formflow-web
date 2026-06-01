import { redirect } from "next/navigation";

export default function Home() {
  // Redirigir a la página pública de formularios
  redirect("/formulario");
}
