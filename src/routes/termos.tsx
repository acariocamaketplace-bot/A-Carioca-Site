import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DadosEmpresa } from "@/components/dados-empresa";
import { Calcadao, Catedral } from "@/components/rio-desenhos";
import heroImg from "@/assets/rio-hero.webp";

export const Route = createFileRoute("/termos")({
  head: () => ({
    meta: [
      { title: "Termos e políticas — A Carioca" },
      { name: "description", content: "Documentos da A Carioca e informações sobre privacidade e medição de visitas neste site." },
      { property: "og:title", content: "Termos e políticas — A Carioca" },
      { property: "og:description", content: "Consulte o status dos documentos e as informações de privacidade do site A Carioca." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TermsPage,
});

const documents = [
  { id: "uso", title: "Termos de Uso", topics: "Aceitação dos termos · Utilização da plataforma · Cadastro e conta" },
  { id: "privacidade", title: "Política de Privacidade", topics: "Dados coletados · Finalidades · Compartilhamento" },
  { id: "cookies", title: "Política de Cookies", topics: "Cookies · Serviços externos · Preferências" },
  { id: "lojistas", title: "Política para Lojistas", topics: "Cadastro comercial · Produtos e anúncios · Ofertas" },
  { id: "conteudo", title: "Conteúdo e Anúncios", topics: "Conteúdo permitido · Restrições · Moderação" },
  { id: "propriedade", title: "Propriedade Intelectual", topics: "Marcas · Imagens e textos · Uso dos materiais" },
  { id: "responsabilidades", title: "Responsabilidades", topics: "Plataforma · Lojistas · Usuários" },
];

function TermsPage() {
  return (
    <main id="inicio" className="overflow-x-clip">
      <section className="relative isolate overflow-hidden bg-noite text-ink-foreground">
        <img src={heroImg} alt="Paisagem do Rio de Janeiro com o Cristo Redentor e a Baía de Guanabara" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 -z-10 bg-noite/65" />
        <header className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-7">
          <Link to="/" className="font-display text-2xl font-bold tracking-normal">A Carioca<span className="font-serif-i ml-2 hidden tracking-normal text-sol sm:inline">rio, perto.</span></Link>
          <Button asChild variant="ghost" className="rounded-full text-ink-foreground hover:bg-ink-foreground/15 hover:text-ink-foreground"><Link to="/"><ArrowLeft />Voltar ao site</Link></Button>
        </header>
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-16 md:pb-24 md:pt-24">
          <p className="mb-8 text-xs font-bold uppercase tracking-normal text-sol">A Carioca / Documentos</p>
          <h1 className="font-display text-6xl font-extrabold leading-none tracking-normal sm:text-7xl md:text-8xl">Termos e<br /><em className="font-serif-i tracking-normal text-sol">políticas.</em></h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-foreground/85">Informações sobre o uso da A Carioca, privacidade e participação dos lojistas.</p>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[240px_minmax(0,1fr)] md:gap-20 md:py-24">
        <aside>
          <nav aria-label="Nesta página" className="md:sticky md:top-8">
            <p className="mb-5 text-xs font-bold uppercase text-azul">Nesta página</p>
            <ol className="border-t border-border">
              {documents.map((doc, i) => <li key={doc.id} className="border-b border-border"><a href={`#${doc.id}`} className="flex items-start gap-3 py-4 text-sm transition-colors hover:text-azul"><span className="font-display text-muted-foreground">0{i + 1}</span><span>{doc.title}</span></a></li>)}
            </ol>
            <Catedral className="mt-14 hidden w-28 text-azul opacity-[0.16] md:block" />
          </nav>
        </aside>
        <div className="min-w-0">
          <div className="border-b border-border pb-10">
            <p className="mb-3 text-xs font-bold uppercase text-azul">Documentos em preparação</p>
            <h2 className="font-display text-3xl font-bold tracking-normal md:text-4xl">Transparência, desde o início.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">Os textos jurídicos da página original ainda não foram finalizados. As seções abaixo aguardam a aprovação da A Carioca e não constituem termos definitivos. As informações sobre os serviços presentes neste site estão descritas separadamente.</p>
          </div>
          {documents.map((doc, i) => (
            <section key={doc.id} id={doc.id} className="scroll-mt-8 border-b border-border py-12">
              <div className="mb-6 flex items-baseline gap-4"><span className="font-serif-i text-3xl tracking-normal text-azul">0{i + 1}</span><h2 className="font-display text-3xl font-bold tracking-normal md:text-4xl">{doc.title}</h2></div>
              <p className="text-sm leading-relaxed text-muted-foreground">{doc.topics}</p>
              <p className="mt-5 leading-relaxed">Texto definitivo em revisão pela A Carioca.</p>
              {doc.id === "privacidade" && <div className="mt-8 space-y-5 leading-relaxed text-muted-foreground">
                <h3 className="text-xl font-bold text-foreground">Medição de visitas neste site</h3>
                <p>Este site não utiliza ferramentas de medição de visitas, não utiliza cookies e não armazena dados no dispositivo do visitante.</p>
                <h3 className="text-xl font-bold text-foreground">Fontes</h3>
                <p>Este site solicita suas fontes ao Google Fonts. Ao carregar as fontes, o navegador faz solicitações aos servidores do Google, que recebem informações técnicas da conexão, como endereço IP e dados do navegador. Consulte a <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4">política de privacidade do Google</a>.</p>
                <p>Os detalhes sobre os dados tratados no site e no aplicativo, as bases legais e os seus direitos estão na <Link to="/privacidade" className="text-foreground underline underline-offset-4">Política de Privacidade</Link>.</p>
              </div>}
              {doc.id === "cookies" && <p className="mt-6 leading-relaxed text-muted-foreground">Este site não utiliza cookies nem armazena dados no dispositivo do visitante. Por isso, não apresenta um aviso de consentimento. O carregamento de fontes externas está descrito na seção de privacidade; a política definitiva de cookies do aplicativo ainda aguarda aprovação.</p>}
            </section>
          ))}
        </div>
      </div>
      <footer className="bg-rodape relative overflow-hidden pb-6 text-foreground">
        <Calcadao className="absolute inset-x-0 bottom-0 opacity-[0.10]" />
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-5 py-12">
          <div><p className="font-display text-3xl font-bold tracking-normal">A Carioca</p><p className="mt-2 text-sm">© 2026 — O Rio mais perto de você.</p></div>
          <Button asChild variant="ghost" className="rounded-full text-azul hover:bg-azul/10 hover:text-azul"><Link to="/">Voltar ao Rio<ArrowUpRight /></Link></Button>
        </div>
        <div className="mx-auto max-w-7xl px-5 pb-12">
          <DadosEmpresa className="border-t border-azul/15 pt-8" />
        </div>
      </footer>
    </main>
  );
}