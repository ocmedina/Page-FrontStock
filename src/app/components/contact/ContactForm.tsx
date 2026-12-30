"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { cn } from "../../lib/cn";

/** Campos con el mismo estilo que los formularios del sistema (Input de shadcn). */
const field =
  "h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-[15px] text-slate-900 outline-none transition-[border-color,box-shadow] placeholder:text-slate-400 focus:border-blue-500 focus:ring-[3px] focus:ring-blue-500/15 disabled:cursor-not-allowed disabled:opacity-50";

const SUBJECTS = [
  { value: "demo", label: "Quiero una demo" },
  { value: "sales", label: "Planes y precios" },
  { value: "support", label: "Soporte técnico" },
  { value: "other", label: "Otro" },
];

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [subject, setSubject] = useState("demo");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setIsLoading(true);
    setError("");

    const formData = new FormData(form);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      subject,
      message: formData.get("message") as string,
    };

    try {
      const response = await fetch("/api/send-contact-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Error al enviar el mensaje");
      setIsSubmitted(true);
      form.reset();
      setTimeout(() => setIsSubmitted(false), 6000);
    } catch {
      setError("No pudimos enviar tu mensaje. Probá de nuevo en unos minutos.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="rounded-3xl bg-white p-6 shadow-[0_30px_70px_-36px_rgba(0,16,77,0.5)] sm:p-8">
      <h2 className="text-2xl font-extrabold tracking-[-0.03em]">Escribinos</h2>
      <p className="mt-1 text-[15px] font-medium text-noche/80">Te respondemos por email lo antes posible.</p>

      {isSubmitted && (
        <div className="mt-6 flex gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4" role="status">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div>
            <p className="font-medium text-emerald-800">Mensaje enviado</p>
            <p className="text-sm text-emerald-700">Nos vamos a poner en contacto con vos pronto.</p>
          </div>
        </div>
      )}

      {error && (
        <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <fieldset disabled={isLoading}>
          <legend className="mb-2 text-sm font-bold">¿En qué te ayudamos?</legend>
          <div className="grid grid-cols-2 gap-2">
            {SUBJECTS.map((s) => (
              <button
                key={s.value}
                type="button"
                onClick={() => setSubject(s.value)}
                aria-pressed={subject === s.value}
                className={cn(
                  "h-10 cursor-pointer rounded-lg border text-sm font-bold transition-colors",
                  subject === s.value
                    ? "border-azul bg-azul text-white"
                    : "border-noche/25 text-noche hover:border-azul"
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block space-y-2">
            <span className="text-sm font-bold">Nombre</span>
            <input name="name" required disabled={isLoading} className={field} placeholder="Marta Giménez" autoComplete="name" />
          </label>
          <label className="block space-y-2">
            <span className="text-sm font-bold">Email</span>
            <input
              type="email"
              name="email"
              required
              disabled={isLoading}
              className={field}
              placeholder="marta@almacenelsol.com"
              autoComplete="email"
            />
          </label>
        </div>

        <label className="block space-y-2">
          <span className="text-sm font-bold">Mensaje</span>
          <textarea
            name="message"
            rows={5}
            required
            disabled={isLoading}
            className={cn(field, "h-auto resize-none py-3")}
            placeholder="Contanos qué vendés, cuántas cajas o sucursales tenés y qué necesitás resolver."
          />
        </label>

        <button
          type="submit"
          disabled={isLoading}
          className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-azul font-bold text-white transition-colors hover:bg-azul-hondo disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "Enviando…" : "Enviar mensaje"}
          {!isLoading && <Send className="h-4 w-4" />}
        </button>
      </form>
    </div>
  );
}
