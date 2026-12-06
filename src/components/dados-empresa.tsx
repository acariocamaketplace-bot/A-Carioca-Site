import { Link } from "@tanstack/react-router";
import { empresa, linkExterno, linkWhatsApp } from "@/lib/empresa";

export function DadosEmpresa({ className = "" }: { className?: string }) {
  return (
    <div className={`grid gap-6 text-sm md:grid-cols-[1fr_auto] md:items-end ${className}`}>
      <address className="space-y-1 not-italic">
        <p className="font-bold">{empresa.nome}</p>
        <p>CNPJ: {empresa.cnpj}</p>
        <p>Endereço: {empresa.endereco || "a definir"}</p>
        <p>
          E-mail: <a href={`mailto:${empresa.email}`} className="underline underline-offset-4">{empresa.email}</a>
        </p>
        <p>
          WhatsApp: <a href={linkWhatsApp()} {...linkExterno} className="underline underline-offset-4">{empresa.whatsappExibicao}</a>
        </p>
      </address>
      <nav aria-label="Documentos" className="flex flex-wrap gap-6">
        <Link to="/termos" className="underline-offset-4 hover:underline">Termos de uso</Link>
        <Link to="/privacidade" className="underline-offset-4 hover:underline">Política de privacidade</Link>
      </nav>
    </div>
  );
}
