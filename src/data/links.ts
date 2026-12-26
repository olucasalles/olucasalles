export const profile = {
  name: "Lucas Sales",
  bio: ["Marido, pai e empresário.", "Engenheiro e incorporador. Construo com plano, estratégia e IA."],
};

export type LinkIcon = "tlx" | "casa" | "whatsapp" | "texto";

// O primeiro link é o destaque da página.
export const groups: { title: string; links: { label: string; description: string; url: string; icon: LinkIcon }[] }[] = [
  {
    title: "O que estou construindo",
    links: [
      {
        label: "O que trava a sua operação?",
        description: "Comece pelo diagnóstico da sua empresa na TLX.",
        url: "https://agenciatlx.com/?utm_source=olucasales&utm_medium=links",
        icon: "tlx",
      },
      {
        label: "As duas casas da obra",
        description: "Residencial Campiello, em Nova Veneza/SC.",
        url: "https://campiello.com.br/?utm_source=olucasales&utm_medium=links",
        icon: "casa",
      },
    ],
  },
  {
    title: "Conversa e leitura",
    links: [
      {
        label: "Fale comigo no WhatsApp",
        description: "Você conversa direto comigo.",
        url: "https://wa.me/5548991155880",
        icon: "whatsapp",
      },
      {
        label: "Brutalmente Lúcido",
        description: "O que eu escrevi sobre negócios e IA.",
        url: "https://olucasales.substack.com",
        icon: "texto",
      },
    ],
  },
];

export const socialLinks = [
  { label: "Instagram", url: "https://instagram.com/olucasalles" },
  { label: "Threads", url: "https://threads.net/@olucasalles" },
];
