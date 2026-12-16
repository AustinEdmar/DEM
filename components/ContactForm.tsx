"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CONTACTO, P } from "@/lib/dados";

export default function ContactForm({ produto, plano }: { produto: string; plano: string }) {
  const inicial = P.find((p) => p.id === produto);
  const [sw, setSw] = useState(inicial ? inicial.nome : P[0].nome);
  const [msg, setMsg] = useState(plano ? `Quero saber o preço da licença ${plano}.` : "");

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const modo = submitter ? submitter.value : "wa";
    const texto = [...new FormData(e.currentTarget).entries()].map(([k, v]) => `${k}: ${String(v)}`).join("\n");
    if (modo === "mail") {
      window.location.href = `mailto:${CONTACTO.email}?subject=${encodeURIComponent("Pedido de demonstração")}&body=${encodeURIComponent(texto)}`;
    } else {
      window.open(`https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
    }
  }

  return (
    <form className="fm" onSubmit={enviar}>
      <label>Nome<input name="Nome" required autoComplete="name" /></label>
      <label>Empresa<input name="Empresa" autoComplete="organization" /></label>
      <label>Telefone<input name="Telefone" type="tel" required autoComplete="tel" /></label>
      <label>Software
        <select name="Software" value={sw} onChange={(e) => setSw(e.target.value)}>
          {P.map((p) => <option key={p.id} value={p.nome}>{p.nome}</option>)}
        </select>
      </label>
      <label>Mensagem<textarea name="Mensagem" rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} /></label>
      <label className="chk">
        <input type="checkbox" required />
        <span>Li e aceito a <Link href="/privacidade">Política de Privacidade</Link>.</span>
      </label>
      <div className="fx">
        <button className="btn mag" type="submit" value="wa">
          <span className="bt"><span>Enviar por WhatsApp</span><span>Enviar por WhatsApp</span></span><i className="ar">→</i>
        </button>
        <button className="btn line" type="submit" value="mail">
          <span className="bt"><span>Enviar por email</span><span>Enviar por email</span></span><i className="ar">→</i>
        </button>
      </div>
      <p className="aviso">Ao enviar, abrimos o WhatsApp ou o seu email com a mensagem pronta. Nada fica guardado neste site.</p>
    </form>
  );
}