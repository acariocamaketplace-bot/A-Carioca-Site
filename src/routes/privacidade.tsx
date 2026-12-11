import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DadosEmpresa } from "@/components/dados-empresa";
import { Calcadao, Catedral } from "@/components/rio-desenhos";
import heroImg from "@/assets/rio-hero.webp";
import { empresa, linkExterno } from "@/lib/empresa";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Política de Privacidade — A Carioca" },
      { name: "description", content: "Como a A Carioca trata dados pessoais no site e no aplicativo, em conformidade com a LGPD." },
      { property: "og:title", content: "Política de Privacidade — A Carioca" },
      { property: "og:description", content: "Como a A Carioca trata dados pessoais no site e no aplicativo, em conformidade com a LGPD." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPage,
});

const ATUALIZACAO = "6 de dezembro de 2026";

const linkClass = "text-foreground underline underline-offset-4";

const Email = () => <a href={`mailto:${empresa.email}`} className={linkClass}>{empresa.email}</a>;

const sections: { id: string; title: string; body: ReactNode }[] = [
  {
    id: "quem-somos",
    title: "Quem somos",
    body: (
      <>
        <p>Esta política explica como a {empresa.nome} (CNPJ {empresa.cnpj}) trata dados pessoais no site a-carioca.com e no aplicativo A Carioca, em conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD).</p>
        <p>A {empresa.nome} é a controladora dos dados pessoais tratados no aplicativo. Para qualquer assunto relacionado à privacidade, inclusive para falar com o encarregado pelo tratamento de dados, utilize o e-mail <Email />.</p>
      </>
    ),
  },
  {
    id: "site",
    title: "Este site",
    body: (
      <>
        <p>O site a-carioca.com é institucional. Ele <strong className="text-foreground">não possui formulários, não armazena dados em banco próprio, não utiliza cookies</strong> e não utiliza ferramentas de análise, publicidade ou rastreamento (como Google Analytics ou Meta Pixel). Por isso, não exibe aviso de consentimento de cookies.</p>
        <p><strong className="text-foreground">Hospedagem.</strong> O site é hospedado pela Cloudflare, que recebe dados técnicos de cada acesso (como endereço IP e informações do navegador) para entregar as páginas e proteger o site contra ataques. Consulte a <a href="https://www.cloudflare.com/pt-br/privacypolicy/" {...linkExterno} className={linkClass}>política de privacidade da Cloudflare</a>.</p>
        <p><strong className="text-foreground">Fontes.</strong> As fontes tipográficas são carregadas do Google Fonts. Ao carregá-las, o navegador envia aos servidores do Google informações técnicas da conexão, como endereço IP e dados do navegador. Consulte a <a href="https://policies.google.com/privacy?hl=pt-BR" {...linkExterno} className={linkClass}>política de privacidade do Google</a>.</p>
        <p><strong className="text-foreground">Links externos.</strong> Os botões de contato levam ao WhatsApp e os de download levam à Google Play. Ao usá-los, você passa a interagir com esses serviços, que tratam seus dados conforme as próprias políticas. As mensagens que você nos enviar pelo WhatsApp ou por e-mail são usadas apenas para responder ao seu contato.</p>
      </>
    ),
  },
  {
    id: "dados-app",
    title: "Dados tratados no aplicativo",
    body: (
      <>
        <p>No aplicativo A Carioca, podemos tratar os seguintes dados:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li><strong className="text-foreground">Cadastro e conta:</strong> nome, e-mail e telefone; se você entrar com a conta Google, recebemos nome, e-mail e foto de perfil fornecidos pelo Google.</li>
          <li><strong className="text-foreground">Lojistas:</strong> dados da loja, como nome comercial, CNPJ, endereço, CEP, telefone, fotos, produtos, anúncios, banners, cupons e promoções.</li>
          <li><strong className="text-foreground">Localização:</strong> localização aproximada ou precisa do dispositivo, somente se você autorizar, para mostrar lojas e ofertas próximas.</li>
          <li><strong className="text-foreground">Fotos e câmera:</strong> imagens que você escolhe enviar, da câmera ou da galeria, somente se você autorizar.</li>
          <li><strong className="text-foreground">Uso do app:</strong> mensagens trocadas no chat, favoritos, carrinho, histórico, chamados de suporte e notificações.</li>
          <li><strong className="text-foreground">Dados técnicos e de segurança:</strong> identificadores do dispositivo para notificações, verificação de integridade do aplicativo e registros de acesso (data, hora e endereço IP).</li>
        </ul>
      </>
    ),
  },
  {
    id: "finalidades",
    title: "Finalidades e bases legais",
    body: (
      <ul className="list-disc space-y-2 pl-6">
        <li><strong className="text-foreground">Criar e manter sua conta, exibir lojas e anúncios, permitir o chat e prestar os serviços contratados pelos lojistas</strong> — execução de contrato (art. 7º, V, da LGPD).</li>
        <li><strong className="text-foreground">Usar sua localização e enviar notificações</strong> — consentimento (art. 7º, I), que você pode retirar a qualquer momento nas configurações do dispositivo.</li>
        <li><strong className="text-foreground">Prevenir fraudes e proteger a plataforma</strong> — legítimo interesse (art. 7º, IX).</li>
        <li><strong className="text-foreground">Guardar registros de acesso pelo prazo de 6 meses</strong> — cumprimento de obrigação legal (art. 7º, II), conforme o Marco Civil da Internet (Lei nº 12.965/2014, art. 15).</li>
      </ul>
    ),
  },
  {
    id: "compartilhamento",
    title: "Compartilhamento e transferência internacional",
    body: (
      <>
        <p>Não vendemos dados pessoais. Os dados podem ser compartilhados apenas:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>com o Google (Firebase e Google Maps), que fornece autenticação, banco de dados, armazenamento de arquivos, notificações e mapas para o aplicativo;</li>
          <li>com outros usuários, no caso das informações públicas das lojas (nome, produtos, anúncios e localização da loja) e das mensagens que você envia no chat;</li>
          <li>com autoridades, quando houver obrigação legal ou ordem judicial.</li>
        </ul>
        <p>Os servidores do Google podem estar localizados fora do Brasil. Essa transferência internacional ocorre com as garantias previstas no art. 33 da LGPD, como cláusulas contratuais de proteção de dados adotadas pelo fornecedor.</p>
      </>
    ),
  },
  {
    id: "retencao",
    title: "Por quanto tempo guardamos os dados",
    body: <p>Mantemos os dados enquanto sua conta estiver ativa. Quando a conta é excluída, os dados são apagados, exceto aqueles que precisamos guardar para cumprir obrigações legais, como os registros de acesso (6 meses) e documentos fiscais e contratuais dos lojistas, pelos prazos previstos em lei.</p>,
  },
  {
    id: "direitos",
    title: "Seus direitos",
    body: (
      <>
        <p>Conforme o art. 18 da LGPD, você pode solicitar a qualquer momento: confirmação de que tratamos seus dados; acesso aos dados; correção de dados incompletos, inexatos ou desatualizados; anonimização, bloqueio ou eliminação de dados desnecessários; portabilidade; eliminação dos dados tratados com base no consentimento; informação sobre com quem compartilhamos seus dados; e revogação do consentimento.</p>
        <p>Para exercer seus direitos, envie um e-mail para <Email />. Responderemos no prazo previsto na LGPD. Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (<a href="https://www.gov.br/anpd" {...linkExterno} className={linkClass}>ANPD</a>).</p>
      </>
    ),
  },
  {
    id: "exclusao",
    title: "Exclusão da conta",
    body: <p>Para excluir sua conta e os dados associados a ela, envie um e-mail para <Email /> a partir do e-mail cadastrado, com o assunto “Exclusão de conta”. A exclusão será concluída e confirmada a você, ressalvados os dados que a lei nos obriga a manter, conforme descrito acima.</p>,
  },
  {
    id: "seguranca",
    title: "Segurança",
    body: <p>Adotamos medidas técnicas e administrativas para proteger os dados pessoais, como conexão criptografada (HTTPS), controle de acesso e verificação de integridade do aplicativo. Em caso de incidente de segurança que possa causar risco ou dano relevante, comunicaremos os titulares afetados e a ANPD, conforme o art. 48 da LGPD.</p>,
  },
  {
    id: "alteracoes",
    title: "Alterações desta política",
    body: <p>Esta política pode ser atualizada. A versão vigente estará sempre disponível nesta página, com a data da última atualização. Mudanças relevantes serão comunicadas no aplicativo.</p>,
  },
];

function PrivacyPage() {
  return (
    <main id="inicio" className="overflow-x-clip">
      <section className="relative isolate overflow-hidden bg-noite text-ink-foreground">
        <img src={heroImg} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 -z-10 bg-noite/65" />
        <header className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-7">
          <Link to="/" className="font-display text-2xl font-bold tracking-normal">A Carioca<span className="font-serif-i ml-2 hidden tracking-normal text-sol sm:inline">rio, perto.</span></Link>
          <Button asChild variant="ghost" className="rounded-full text-ink-foreground hover:bg-ink-foreground/15 hover:text-ink-foreground"><Link to="/"><ArrowLeft />Voltar ao site</Link></Button>
        </header>
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-16 md:pb-24 md:pt-24">
          <p className="mb-8 text-xs font-bold uppercase tracking-normal text-sol">A Carioca / Privacidade</p>
          <h1 className="font-display text-6xl font-extrabold leading-none tracking-normal sm:text-7xl md:text-8xl">Política de<br /><em className="font-serif-i tracking-normal text-sol">privacidade.</em></h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-foreground/85">Como tratamos dados pessoais no site e no aplicativo A Carioca. Última atualização: {ATUALIZACAO}.</p>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[240px_minmax(0,1fr)] md:gap-20 md:py-24">
        <aside>
          <nav aria-label="Nesta página" className="md:sticky md:top-8">
            <p className="mb-5 text-xs font-bold uppercase text-azul">Nesta página</p>
            <ol className="border-t border-border">
              {sections.map((s, i) => <li key={s.id} className="border-b border-border"><a href={`#${s.id}`} className="flex items-start gap-3 py-4 text-sm transition-colors hover:text-azul"><span className="font-display text-muted-foreground">{String(i + 1).padStart(2, "0")}</span><span>{s.title}</span></a></li>)}
            </ol>
            <Catedral className="mt-14 hidden w-28 text-azul opacity-[0.16] md:block" />
          </nav>
        </aside>
        <div className="min-w-0">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-8 border-b border-border py-12 first:pt-0">
              <div className="mb-6 flex items-baseline gap-4"><span className="font-serif-i text-3xl tracking-normal text-azul">{String(i + 1).padStart(2, "0")}</span><h2 className="font-display text-3xl font-bold tracking-normal md:text-4xl">{s.title}</h2></div>
              <div className="space-y-5 leading-relaxed text-muted-foreground">{s.body}</div>
            </section>
          ))}
        </div>
      </div>
      <footer className="bg-rodape relative overflow-hidden pb-6 text-foreground">
        <Calcadao className="absolute inset-x-0 bottom-0 opacity-[0.10]" />
        <div className="mx-auto max-w-7xl px-5 py-12">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div><p className="font-display text-3xl font-bold tracking-normal">A Carioca</p><p className="mt-2 text-sm">© 2026 — O Rio mais perto de você.</p></div>
            <Button asChild variant="ghost" className="rounded-full text-azul hover:bg-azul/10 hover:text-azul"><Link to="/">Voltar ao Rio<ArrowUpRight /></Link></Button>
          </div>
          <DadosEmpresa className="mt-10 border-t border-azul/15 pt-8" />
        </div>
      </footer>
    </main>
  );
}
