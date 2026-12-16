import Image from "next/image";
import Link from "next/link";
import Btn from "@/components/Btn";
import { CONTACTO, EMPRESA, NUMEROS, P, PASSOS, SOBRE, TECNOLOGIAS } from "@/lib/dados";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Sobre nós — DEM DIGITAL",
    description: SOBRE.resumo,
};

const ini = (n: string) => n.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

export default function Sobre() {
    const linhas: [string, string][] = [["Empresa", EMPRESA.nome], ["Sede", EMPRESA.morada]];
    if (EMPRESA.nif) linhas.push(["NIF", EMPRESA.nif]);
    if (SOBRE.fundacao) linhas.push(["Desde", SOBRE.fundacao]);
    linhas.push(["Contacto", CONTACTO.email]);

    return (
        <main className="pg2">
            <div className="wrap">
                <div className="crumbs"><Link href="/">Início</Link><span>/</span><b>Sobre nós</b></div>

                <section className="p-hero">
                    <div>
                        <h1>Sobre a DEM DIGITAL</h1>
                        <p className="lead">{SOBRE.resumo}</p>
                        <div className="cta-line">
                            <Btn href="/contacto" cls="mag">Pedir demonstração</Btn>
                            <Btn href="/#trabalho" cls="line">Ver produtos</Btn>
                        </div>
                    </div>
                    <div className="ficha">
                        {linhas.map(([k, v]) => <div key={k}><span>{k}</span>{v}</div>)}
                    </div>
                </section>

                <h2 className="sec-t">Quem somos</h2>
                <div className="quem">
                    {SOBRE.paragrafos.map((t) => <p key={t}>{t}</p>)}
                </div>
                {SOBRE.missao && <blockquote className="missao">{SOBRE.missao}</blockquote>}

                <h2 className="sec-t">O que desenvolvemos e vendemos</h2>
                <div className="inc">
                    {P.map((p) => (
                        <Link className="inc-c" href={`/produto/${p.id}`} key={p.id}>
                            <i>{p.nome[0]}</i>
                            <h3>{p.nome}</h3>
                            <p>{p.desc}</p>
                            <p><b>Ideal para:</b> {p.ideal}.</p>
                        </Link>
                    ))}
                </div>

                <h2 className="sec-t">Como trabalhamos</h2>
                <div className="inc">
                    {PASSOS.map(([n, h, d]) => (
                        <article className="inc-c" key={n}><i>{n}</i><h3>{h}</h3><p>{d}</p></article>
                    ))}
                </div>

                <h2 className="sec-t">Tecnologia</h2>
                <div className="chips">{TECNOLOGIAS.map((t) => <span key={t}>{t}</span>)}</div>

                {NUMEROS.length > 0 && (
                    <>
                        <h2 className="sec-t">Em números</h2>
                        <div className="nums">{NUMEROS.map((n) => <div key={n.l}><b>{n.v}</b><span>{n.l}</span></div>)}</div>
                    </>
                )}

                {SOBRE.equipa.length > 0 && (
                    <>
                        <h2 className="sec-t">A equipa</h2>
                        <div className="team">
                            {SOBRE.equipa.map((m) => (
                                <div className="tm" key={m.nome}>
                                    <span className="av">{m.foto ? <Image src={m.foto} alt={m.nome} width={72} height={72} unoptimized /> : ini(m.nome)}</span>
                                    <b>{m.nome}</b><span>{m.cargo}</span>
                                </div>
                            ))}
                        </div>
                    </>
                )}

                <div className="band">
                    <h2>Quer conhecer os nossos softwares a funcionar?</h2>
                    <Btn href="/contacto" cls="white mag">Pedir demonstração</Btn>
                </div>
            </div>
        </main>
    );
}