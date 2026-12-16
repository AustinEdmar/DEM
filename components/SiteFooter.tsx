"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { EMPRESA } from "@/lib/dados";

export default function SiteFooter() {
    const home = usePathname() === "/";
    if (home) return null;
    return (
        <footer className="sf">
            <div className="sf-in">
                <span>© 2026 {EMPRESA.nome} · {EMPRESA.morada}</span>
                <div className="sf-links">
                    <Link href="/sobre">Sobre nós</Link>
                    <Link href="/#trabalho">Produtos</Link>
                    <Link href="/#planos">Planos</Link>
                    <Link href="/#faq">FAQ</Link>
                    <Link href="/contacto">Contacto</Link>
                    <Link href="/privacidade">Privacidade</Link>
                    <Link href="/termos">Termos</Link>
                </div>
            </div>
        </footer>
    );
}