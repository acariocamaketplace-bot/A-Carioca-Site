// Dados oficiais da empresa, exibidos nos rodapés e na política de privacidade.
// Para atualizar (por exemplo, quando houver endereço), altere apenas este arquivo.

export const empresa = {
  nome: "A Carioca",
  cnpj: "66.942.911/0001-46",
  endereco: "", // ainda não definido
  email: "contato@a-carioca.com",
  whatsapp: "5521975138758",
  whatsappExibicao: "(21) 97513-8758",
  // Link do app na Google Play. Deixe vazio enquanto o app não estiver publicado.
  googlePlay: "",
};

export const linkWhatsApp = (mensagem?: string) =>
  `https://wa.me/${empresa.whatsapp}${mensagem ? `?text=${encodeURIComponent(mensagem)}` : ""}`;

export const linkExterno = { target: "_blank", rel: "noopener noreferrer" } as const;
