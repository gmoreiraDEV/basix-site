"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { toast } from "sonner";

export function LeadCapture() {
  const router = useRouter();
  const { register, handleSubmit, reset } = useForm<{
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
      source: "lead-capture",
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

      if (data.status === "success") {
        toast.success("Contato enviado. A equipe Basix vai falar com você.");
        router.push("/obrigado");
      } else if (data.status === "duplicate") {
        toast.info(
          data.message ?? "Este e-mail já está cadastrado."
        );
      } else {
        toast.error(
          "Não foi possível enviar agora. Tente novamente em alguns minutos."
        );
      }
    } catch (err) {
      console.error(err);
      toast.error("Não foi possível enviar agora. Tente novamente em alguns minutos.");
    } finally {
      reset();
    }
  };

  return (
    <section className="py-20 px-4" id="go-to-ai">
      <div className="container mx-auto max-w-3xl">
        <div className="lead-form-card">
          <div className="mb-8 text-center">
            <h2>Vamos conversar sobre o seu produto?</h2>
            <p>
              Conte um pouco da ideia, do público e do que você quer tornar possível.
              A gente conversa com você sobre os próximos passos.
            </p>
          </div>
            <form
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
                  WhatsApp *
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
                className="w-full md:col-span-2"
              >
                Quero conversar sobre a ideia
              </Button>
            </form>
        </div>
      </div>
    </section>
  );
}
