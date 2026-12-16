import ContactForm from "@/components/ContactForm";
import Globe from "@/components/Globe";
import { CONTACTO, EMPRESA } from "@/lib/dados";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacto — DEM DIGITAL",
  description: "Peça uma demonstração dos nossos softwares. Estamos em Luanda, Angola.",
};

type SP = Promise<Record<string, string | string[] | undefined>>;
const txt = (v: string | string[] | undefined) => (typeof v === "string" ? v : "");

export default async function Contacto({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  return (
    <main className="pg2">
      <div className="wrap">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h1>Fale connosco</h1>
            <p className="lead">Conte-nos o que precisa e mostramos o software que melhor serve o seu negócio.</p>
            <div className="ccards">
              <a className="ccard" href={`mailto:${CONTACTO.email}`}><i>@</i><div><small>Email</small>{CONTACTO.email}</div></a>
              <a className="ccard" href={`https://wa.me/${CONTACTO.whatsapp}`} target="_blank" rel="noopener noreferrer"><i>WA</i><div><small>WhatsApp</small>Falar agora</div></a>
              <div className="ccard"><i>LD</i><div><small>Localização</small>{EMPRESA.morada}</div></div>
            </div>
            <ol className="seguinte">
              <li><b>1</b>Recebemos o seu pedido e respondemos.</li>
              <li><b>2</b>Fazemos a demonstração com exemplos do seu sector.</li>
              <li><b>3</b>Enviamos a proposta por escrito.</li>
            </ol>
            <div className="relative aspect-square w-full max-w-[380px]"><Globe /></div>
          </div>
          <ContactForm produto={txt(sp.produto)} plano={txt(sp.plano)} />
        </div>
      </div>
    </main>
  );
}