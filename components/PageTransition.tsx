"use client";
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getProduto } from "@/lib/dados";

gsap.registerPlugin(ScrollTrigger);

// Formas do painel (mesmo número de pontos em cada par, para o GSAP as interpolar)
const D = {
    entra0: "M 0 100 V 100 Q 50 100 100 100 V 100 H 0 Z",
    entra1: "M 0 100 V 50 Q 50 0 100 50 V 100 H 0 Z",
    entra2: "M 0 100 V 0 Q 50 0 100 0 V 100 H 0 Z",
    sai0: "M 0 0 V 100 Q 50 100 100 100 V 0 H 0 Z",
    sai1: "M 0 0 V 50 Q 50 100 100 50 V 0 H 0 Z",
    sai2: "M 0 0 V 0 Q 50 0 100 0 V 0 H 0 Z",
};

const HASH: Record<string, string> = {
    trabalho: "Produtos", sobre: "Sobre nós", processo: "Como funciona", planos: "Planos", faq: "FAQ",
    servicos: "Serviços", problemas: "O que resolvemos", testemunhos: "Testemunhos", parceiros: "Parceiros",
    porque: "Porquê nós", contacto: "Contacto",
};

function nomeDe(u: URL): string {
    const p = u.pathname.replace(/\/$/, "") || "/";
    if (p === "/") return HASH[u.hash.slice(1)] ?? "Início";
    if (p === "/sobre") return "Sobre nós";
    if (p === "/contacto") return "Contacto";
    if (p === "/privacidade") return "Privacidade";
    if (p === "/termos") return "Termos";
    if (p.startsWith("/produto/")) return getProduto(p.split("/")[2])?.nome ?? "Produto";
    return "DEM DIGITAL";
}

export default function PageTransition() {
    const root = useRef<HTMLDivElement>(null);
    const path = useRef<SVGPathElement>(null);
    const titulo = useRef<HTMLDivElement>(null);
    const ocupado = useRef(false);
    const espera = useRef<(() => void) | null>(null);
    const router = useRouter();
    const pathname = usePathname();

    // a página nova já foi montada
    useEffect(() => {
        espera.current?.();
        espera.current = null;
    }, [pathname]);

    useEffect(() => {
        const el = root.current, p = path.current, t = titulo.current;
        const topo = el?.querySelector<HTMLElement>(".pt-top");
        if (!el || !p || !t || !topo) return;

        const reduzido = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
        const fazer = (montar: (x: gsap.core.Timeline) => void) =>
            new Promise<void>((resolve) => {
                const x = gsap.timeline({ onComplete: resolve });
                montar(x);
            });

        const pintar = (txt: string) => {
            t.textContent = "";
            txt.split(" ").forEach((w, i, a) => {
                const s = document.createElement("span");
                s.className = "pt-w";
                [...w].forEach((ch) => {
                    const c = document.createElement("span");
                    c.className = "pt-c";
                    c.textContent = ch;
                    s.appendChild(c);
                });
                t.appendChild(s);
                if (i < a.length - 1) t.appendChild(document.createTextNode(" "));
            });
        };

        const cobrir = (nome: string) => {
            pintar(nome);
            const chars = t.querySelectorAll<HTMLElement>(".pt-c");
            return fazer((x) => {
                x.set(el, { visibility: "visible", pointerEvents: "auto" })
                    .set(p, { attr: { d: D.entra0 } })
                    .to(p, { attr: { d: D.entra1 }, duration: 0.5, ease: "power2.in" })
                    .to(p, { attr: { d: D.entra2 }, duration: 0.5, ease: "power2.out" })
                    .fromTo(topo, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 0.45)
                    .fromTo(chars, { yPercent: 115 }, { yPercent: 0, duration: 0.7, stagger: 0.025, ease: "power4.out" }, 0.4);
            });
        };

        const revelar = () => {
            const chars = t.querySelectorAll<HTMLElement>(".pt-c");
            return fazer((x) => {
                x.set(p, { attr: { d: D.sai0 } })
                    .add(() => { window.dispatchEvent(new Event("pt:revelar")); }, 0.35) // a página começa a animar quando o painel já está a sair
                    .to(chars, { yPercent: -115, duration: 0.5, stagger: 0.015, ease: "power3.in" }, 0)
                    .to(topo, { autoAlpha: 0, duration: 0.3 }, 0.1)
                    .to(p, { attr: { d: D.sai1 }, duration: 0.55, ease: "power2.in" }, 0.3)
                    .to(p, { attr: { d: D.sai2 }, duration: 0.75, ease: "power3.out" })
                    .set(el, { visibility: "hidden", pointerEvents: "none" });
            });
        };

        const ir = async (u: URL) => {
            ocupado.current = true;
            const raiz = document.documentElement;
            raiz.dataset.pt = "1"; // avisa o resto do site de que há uma transição em curso
            const l = window.__lenis;
            l?.stop();
            try {
                await cobrir(nomeDe(u));

                const chegou = new Promise<void>((res) => {
                    espera.current = res;
                    window.setTimeout(res, 4000); // rede de segurança
                });
                router.push(u.pathname + u.search + u.hash);
                await chegou;
                await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));

                // ainda tapado: topo (ou #hash), pins recalculados e uma pausa para a página assentar
                ScrollTrigger.refresh();
                const alvo = u.hash.length > 1 ? document.getElementById(u.hash.slice(1)) : null;
                l?.start();
                if (l) l.scrollTo(alvo ?? 0, { immediate: true });
                else window.scrollTo(0, 0);
                l?.stop();
                await new Promise<void>((r) => window.setTimeout(r, 150));

                const itens = gsap.utils.toArray<HTMLElement>(".pg2 > .wrap > *");
                if (itens.length) {
                    gsap.set(itens, { opacity: 0, y: 60 });
                    gsap.to(itens, { opacity: 1, y: 0, duration: 1, stagger: 0.09, ease: "power3.out", delay: 0.45, clearProps: "opacity,transform" });
                }

                gsap.ticker.lagSmoothing(500, 33); // se o browser travar, a animação abranda em vez de saltar
                await revelar();
            } finally {
                gsap.ticker.lagSmoothing(0); // valor que o Smooth usa
                delete raiz.dataset.pt;
                l?.start();
                ocupado.current = false;
            }
        };

        gsap.set(p, { attr: { d: D.sai2 } });

        const click = (e: MouseEvent) => {
            if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            const a = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
            if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
            let u: URL;
            try { u = new URL(a.href, location.href); } catch { return; }
            // mesma página (âncoras, ?query): deixa o Smooth / Link tratarem
            if (u.origin !== location.origin || u.pathname === location.pathname || reduzido()) return;
            e.preventDefault();
            e.stopPropagation();
            if (!ocupado.current) void ir(u);
        };
        document.addEventListener("click", click, true);

        // para navegações feitas por código (ex.: cartões de produto)
        window.__ir = (href: string) => {
            let u: URL;
            try { u = new URL(href, location.href); } catch { return; }
            if (u.origin !== location.origin || u.pathname === location.pathname || reduzido()) { router.push(href); return; }
            if (!ocupado.current) void ir(u);
        };

        return () => {
            document.removeEventListener("click", click, true);
            delete window.__ir;
        };
    }, [router]);

    return (
        <div className="pt" ref={root} aria-hidden="true">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                    <linearGradient id="ptg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="100">
                        <stop offset="0" stopColor="#04125c" />
                        <stop offset=".55" stopColor="#1446e0" />
                        <stop offset="1" stopColor="#7fa8ff" />
                    </linearGradient>
                </defs>
                <path ref={path} d={D.sai2} fill="url(#ptg)" />
            </svg>
            <div className="pt-body">
                <div className="pt-top">
                    <span className="pt-logo"><i />DEM DIGITAL</span>
                    <span>Luanda, Angola</span>
                </div>
                <div className="pt-title" ref={titulo} />
            </div>
        </div>
    );
}