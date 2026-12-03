"use client";

import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CalendarDays, RotateCcw } from "lucide-react";
import { BASIX_WHATSAPP_URL, PRODUCT_BOOKING_URL } from "@/lib/contact-links";
import { useForm } from "react-hook-form";

import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { toast } from "sonner";

export function LeadCapture({ product }: { product?: "stream" }) {
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<{
    name: string;
    email: string;
    whatsapp: string;
    challenge: string;
  }>();

  const onSubmit = async ({
    name,
    email,
    whatsapp,
    challenge,
  }: {
    name: string;
    email: string;
    whatsapp: string;
    challenge: string;
  }) => {
    const dataToSend = {
      name,
      email,
      message: challenge,
      whatsapp,
      source: product ?? "lead-capture",
    };

    try {
      const response = await fetch("/api/submit-form", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataToSend),
      });

      const data = await response.json();

      if (response.ok && data.status === "success") {
        toast.success("Contato enviado. A equipe Basix vai falar com você.");
        reset();
        if (product) setSubmitted(true);
        else router.push("/obrigado");
      } else {
        toast.error(
          "Não foi possível enviar agora. Tente novamente em alguns minutos."
        );
      }
    } catch (err) {
      console.error(err);
      toast.error("Não foi possível enviar agora. Tente novamente em alguns minutos.");
    }
  };

  return (
    <section className="py-20 px-4" id="go-to-ai">
      <div className="container mx-auto max-w-3xl">
        <div className="lead-form-card">
          <div className="mb-8 text-center">
            <h2>Prefere enviar uma mensagem?</h2>
            <p>
              {product ? "Conte sobre seu conteúdo e o público que quer alcançar com o Basix Stream. Nossa equipe retorna para conversar sobre as possibilidades." : "Se preferir ao WhatsApp, conte sua ideia pelo formulário. Nossa equipe retorna para conversar sobre os próximos passos."}
            </p>
          </div>
            {submitted ? <div role="status" className="text-center">
              <h3 className="text-xl font-semibold">Mensagem recebida!</h3>
              <p className="my-4">Se quiser, escolha um horário para conhecer a proposta do Basix Stream e conversar sobre seu projeto.</p>
              <a href={PRODUCT_BOOKING_URL} target="_blank" rel="noopener noreferrer" className="button button-orange"><CalendarDays size={17} /> Agendar apresentação</a>
              <button type="button" className="mx-auto mt-5 flex items-center gap-2 px-5 text-sm underline" onClick={() => setSubmitted(false)}><RotateCcw size={16} aria-hidden="true" /> Enviar outra mensagem</button>
            </div> : <form
              onSubmit={handleSubmit(onSubmit)}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="name" className="font-medium">
                  Nome *
                </Label>
                <Input
                  {...register("name")}
                  id="name"
                  placeholder="Como podemos chamar você?"
                  className="border-[var(--basix-line)] bg-[var(--basix-white)] text-[var(--basix-ink)] placeholder:text-[#969189]"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="font-medium">
                  E-mail *
                </Label>
                <Input
                  {...register("email")}
                  type="email"
                  id="email"
                  placeholder="voce@empresa.com"
                  className="border-[var(--basix-line)] bg-[var(--basix-white)] text-[var(--basix-ink)] placeholder:text-[#969189]"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="whatsapp" className="font-medium">
                  <WhatsAppIcon /> WhatsApp *
                </Label>
                <Input
                  {...register("whatsapp")}
                  id="whatsapp"
                  type="tel"
                  placeholder="(11) 99999-9999"
                  className="border-[var(--basix-line)] bg-[var(--basix-white)] text-[var(--basix-ink)] placeholder:text-[#969189]"
                  required
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="challenge" className="font-medium">
                  O que você gostaria de construir? *
                </Label>
                <Textarea
                  {...register("challenge")}
                  id="challenge"
                  placeholder="Conte a ideia, para quem é e em que estágio ela está."
                  required
                  rows={4}
                  className="resize-none border-[var(--basix-line)] bg-[var(--basix-white)] text-[var(--basix-ink)] placeholder:text-[#969189] focus:ring-2 focus:ring-[var(--basix-orange)]"
                />
              </div>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:col-span-2"
              >
                {isSubmitting ? "Enviando..." : "Enviar mensagem"}
              </Button>
            </form>}
            {product && <p className="mt-6 text-center text-sm text-[var(--basix-muted)]">Precisa falar por outro canal? <a className="underline underline-offset-4" href={BASIX_WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="mr-1" /> Fale pelo WhatsApp</a>.</p>}
        </div>
      </div>
    </section>
  );
}
