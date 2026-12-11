// Desenhos em traço fino de lugares e símbolos do Rio, usados de forma discreta no fundo das seções.
// São decorativos: ficam ocultos para leitores de tela e não recebem cliques.

type Props = { className?: string };

const base = {
  "aria-hidden": true,
  focusable: false,
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** Pão de Açúcar, Morro da Urca, bondinho e o mar. */
export function PaoDeAcucar({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 400 210" strokeWidth={2} className={`pointer-events-none ${className}`} {...base}>
      <path d="M40 192C70 152 110 142 140 160C150 166 154 176 160 192" />
      <path d="M150 192C150 122 176 60 216 60C256 60 272 122 282 192" />
      <path d="M96 150L214 62" />
      <path d="M100 154L216 66" strokeOpacity={0.6} />
      <path d="M155 107V113" />
      <rect x="146" y="113" width="18" height="12" rx="3" />
      <path d="M150 117H160" />
      <path d="M0 196C40 190 80 202 120 196S200 190 240 196S320 202 400 196" />
      <path d="M30 206C70 200 110 212 150 206S230 200 270 206S350 212 390 206" strokeOpacity={0.6} />
    </svg>
  );
}

/** Cristo Redentor sobre o Corcovado. */
export function Corcovado({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 220 220" strokeWidth={2} className={`pointer-events-none ${className}`} {...base}>
      <path d="M0 214C40 200 62 152 92 122C102 112 116 110 126 118C156 144 178 192 220 214" />
      <path d="M106 114V104H116V114" />
      <path d="M108 104L109 74H113L114 104" />
      <path d="M90 80H132" strokeWidth={3} />
      <circle cx="111" cy="68" r="4" />
    </svg>
  );
}

/** Arcos da Lapa. "arcos" define quantos arcos desenhar (ex.: 36 para atravessar a tela de ponta a ponta). */
export function ArcosDaLapa({ className = "", arcos: total = 10 }: Props & { arcos?: number }) {
  const largura = total * 40;
  const arcos = Array.from({ length: total }, (_, i) => i * 40);
  return (
    <svg viewBox={`0 0 ${largura} 170`} preserveAspectRatio="xMidYMax meet" strokeWidth={2} className={`pointer-events-none ${className}`} {...base}>
      <path d={`M0 28H${largura}`} />
      <path d={`M0 38H${largura}`} />
      <path d={`M0 88H${largura}`} />
      {arcos.map((x) => (
        <g key={x}>
          <path d={`M${x + 8} 82V56A12 12 0 0 1 ${x + 32} 56V82`} />
          <path d={`M${x + 6} 168V114A14 14 0 0 1 ${x + 34} 114V168`} />
        </g>
      ))}
    </svg>
  );
}

/** Coqueiro da orla. */
export function Coqueiro({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 130 210" strokeWidth={2} className={`pointer-events-none ${className}`} {...base}>
      <path d="M58 208C56 160 60 116 70 72" />
      <path d="M62 180H56M60 150H66M62 120H68" strokeOpacity={0.6} />
      <path d="M70 72C50 56 30 58 12 72" />
      <path d="M70 72C56 46 40 38 22 40" />
      <path d="M70 72C74 46 90 34 108 36" />
      <path d="M70 72C92 60 108 66 120 80" />
      <path d="M70 72C70 50 66 34 56 20" />
    </svg>
  );
}

/** Sol carioca, com raios. */
export function Sol({ className = "" }: Props) {
  const raios = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6);
  return (
    <svg viewBox="0 0 120 120" strokeWidth={2.5} className={`pointer-events-none ${className}`} {...base}>
      <circle cx="60" cy="60" r="24" />
      {raios.map((a) => (
        <path key={a} d={`M${60 + Math.cos(a) * 34} ${60 + Math.sin(a) * 34}L${60 + Math.cos(a) * 46} ${60 + Math.sin(a) * 46}`} />
      ))}
    </svg>
  );
}

/** Catedral Metropolitana do Rio, no Centro, perto do Largo da Carioca. */
export function Catedral({ className = "" }: Props) {
  // Cone truncado: base de 24 a 136, topo de 50 a 110 (y de 190 a 40).
  const xEsq = (y: number) => 24 + ((190 - y) / 150) * 26;
  const xDir = (y: number) => 136 - ((190 - y) / 150) * 26;
  const faixas = [70, 100, 130, 160];
  const vitrais = [-0.5, 0, 0.5];
  return (
    <svg viewBox="0 0 160 200" strokeWidth={2} className={`pointer-events-none ${className}`} {...base}>
      <path d="M24 190L50 40H110L136 190Z" />
      <path d="M54 40L58 30H102L106 40" />
      <path d="M80 30V8M72 15H88" />
      {faixas.map((y) => (
        <path key={y} d={`M${xEsq(y)} ${y}H${xDir(y)}`} strokeOpacity={0.6} />
      ))}
      {vitrais.map((t) => (
        <path key={t} d={`M${80 + t * 30} 40L${80 + t * 56} 190`} strokeOpacity={0.6} />
      ))}
      <path d="M0 192H160" />
    </svg>
  );
}

/** Faixa com as ondas do calçadão de Copacabana. "largo" desenha várias fileiras, como a calçada da orla. */
export function Calcadao({ className = "", largo = false }: Props & { largo?: boolean }) {
  return <div aria-hidden className={`${largo ? "calcadao-largo" : "calcadao"} pointer-events-none ${className}`} />;
}
