import { Children, useEffect, useRef, useState, type ReactNode } from "react";

/** Classes que cada cartão filho precisa para virar um slide no celular. */
export const slide = "w-[85%] max-w-sm shrink-0 snap-center md:w-auto md:max-w-none";

/**
 * No celular: trilho horizontal com encaixe, o próximo cartão aparecendo na
 * borda e bolinhas indicando a posição. No computador (md+) o layout vem de
 * `className` (grade, lista empilhada etc.).
 */
export function Carrossel({
  children,
  className = "",
  rotulo,
  inicial = 0,
  tom = "claro",
}: {
  children: ReactNode;
  className?: string;
  rotulo: string;
  inicial?: number;
  tom?: "claro" | "escuro";
}) {
  const trilho = useRef<HTMLDivElement>(null);
  const [ativo, setAtivo] = useState(inicial);
  const total = Children.count(children);

  const itens = () => Array.from(trilho.current?.children ?? []) as HTMLElement[];
  const irPara = (i: number, suave = true) => {
    const el = trilho.current;
    const alvo = itens()[i];
    if (!el || !alvo) return;
    el.scrollTo({ left: alvo.offsetLeft - (el.clientWidth - alvo.offsetWidth) / 2, behavior: suave ? "smooth" : "auto" });
  };

  useEffect(() => {
    const el = trilho.current;
    if (!el || !window.matchMedia("(max-width: 767px)").matches) return;
    if (inicial) irPara(inicial, false);
    const lista = itens();
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setAtivo(lista.indexOf(e.target as HTMLElement))),
      { root: el, threshold: 0.6 },
    );
    lista.forEach((i) => io.observe(i));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inicial]);

  const cor = tom === "escuro"
    ? { on: "bg-sol", off: "bg-ink-foreground/25" }
    : { on: "bg-azul", off: "bg-foreground/15" };

  return (
    <div role="region" aria-roledescription="carrossel" aria-label={rotulo}>
      <div
        ref={trilho}
        className={`trilho relative -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 md:mx-0 md:snap-none md:overflow-visible md:px-0 ${className}`}
      >
        {children}
      </div>
      <div className="mt-6 flex items-center justify-center gap-2 md:hidden">
        {Array.from({ length: total }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => irPara(i)}
            aria-label={`Ir para o cartão ${i + 1} de ${total}`}
            aria-current={ativo === i}
            className="grid h-6 place-items-center px-0.5"
          >
            <span className={`block h-2 rounded-full transition-all duration-300 ${ativo === i ? `w-6 ${cor.on}` : `w-2 ${cor.off}`}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
