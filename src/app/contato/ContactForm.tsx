"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";

type Status = "" | "success" | "error" | "empty_fields";
type Fields = { name: string; email: string; assunto: string; message: string };

const EMPTY: Fields = { name: "", email: "", assunto: "", message: "" };
const MAX_CHARS = 1000;

const inputClass =
  "w-full p-5 text-primary bg-[#F9F8F6] rounded-2xl border border-secondary focus:bg-white focus:border-primary focus:ring-4 focus:ring-secondary/10 transition-all outline-none font-sans";
const labelClass =
  "text-[10px] uppercase tracking-[0.2em] font-bold text-primary ml-2";

/** Formulário de contato; envia para a rota /api/send-email (Resend). */
export default function ContactForm() {
  const [data, setData] = useState<Fields>(EMPTY);
  const [status, setStatus] = useState<Status>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const flash = (value: Status, ms: number) => {
    setStatus(value);
    window.setTimeout(() => setStatus(""), ms);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  // Ajusta a altura do textarea automaticamente
  const handleTextarea = (e: ChangeEvent<HTMLTextAreaElement>) => {
    handleChange(e);
    const el = textareaRef.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = `${el.scrollHeight}px`;
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (Object.values(data).some((v) => !v.trim())) {
      flash("empty_fields", 4000);
      return;
    }

    setIsSubmitting(true);
    setStatus("");
    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        setData(EMPTY);
        flash("success", 5000);
      } else {
        flash("error", 5000);
      }
    } catch {
      flash("error", 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8 w-full" noValidate>
      {/* AREA DE NOTIFICAÇÕES */}
      <div className="min-h-[60px] flex items-end" aria-live="polite">
        {status === "success" && (
          <Toast color="green" className="bg-[#F4FBF6] border-[#D1F0DA] text-[#1E4620]">
            Mensagem enviada!
          </Toast>
        )}
        {status === "error" && (
          <Toast color="red" className="bg-[#FEF5F5] border-[#FAD2D2] text-[#5C1A1A]">
            Ocorreu um erro ao enviar. Tente novamente.
          </Toast>
        )}
        {status === "empty_fields" && (
          <Toast color="yellow" className="bg-[#FFFBF0] border-[#FBEAC3] text-[#5C4B1A]">
            Por favor, preencha todos os campos corretamente.
          </Toast>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <label htmlFor="name" className={labelClass}>Nome Completo</label>
          <input type="text" id="name" name="name" autoComplete="name" value={data.name} onChange={handleChange} maxLength={80} className={inputClass} />
        </div>
        <div className="space-y-3">
          <label htmlFor="email" className={labelClass}>E-mail</label>
          <input type="email" id="email" name="email" autoComplete="email" value={data.email} onChange={handleChange} maxLength={254} className={inputClass} />
        </div>
      </div>

      <div className="space-y-3">
        <label htmlFor="assunto" className={labelClass}>Assunto / Projeto</label>
        <input type="text" id="assunto" name="assunto" value={data.assunto} onChange={handleChange} maxLength={120} className={inputClass} />
      </div>

      <div className="space-y-3 relative group">
        <label htmlFor="message" className={labelClass}>Sua Mensagem</label>
        <textarea
          ref={textareaRef}
          id="message"
          name="message"
          value={data.message}
          onChange={handleTextarea}
          rows={4}
          maxLength={MAX_CHARS}
          className={`${inputClass} pb-10 resize-none overflow-hidden min-h-[140px]`}
        ></textarea>
        <div className="absolute bottom-5 right-5 text-[10px] font-bold text-primary tracking-widest group-focus-within:text-secondary transition-colors">
          {data.message.length} / {MAX_CHARS}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-5 mt-2 bg-primary text-white font-bold text-[11px] uppercase tracking-[0.3em] rounded-2xl cursor-pointer hover:bg-secondary transition-all duration-300 hover:shadow-xl hover:shadow-secondary/20 disabled:bg-primary/10 disabled:text-primary/30 disabled:shadow-none disabled:cursor-not-allowed"
      >
        {isSubmitting ? "Processando..." : "Enviar"}
      </button>
    </form>
  );
}

function Toast({
  color,
  className,
  children,
}: {
  color: "green" | "red" | "yellow";
  className: string;
  children: React.ReactNode;
}) {
  const dot = { green: "bg-green-500", red: "bg-red-500", yellow: "bg-yellow-500" }[color];
  return (
    <div className={`w-full border px-6 py-4 rounded-2xl text-sm font-medium flex items-center gap-3 transition-all duration-500 ${className}`}>
      <span className={`w-2 h-2 rounded-full ${dot}`}></span>
      {children}
    </div>
  );
}
