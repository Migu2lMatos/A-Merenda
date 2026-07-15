// Central content source for A Merenda. No prices anywhere per client brief.
// Image paths point into /public/Comida and /public/Espaço (moved there from
// the client's raw export folders, renamed to descriptive slugs).

export const business = {
  name: "A Merenda",
  tagline: "Padaria & Pastelaria Artesanal",
  since: 1987,
  address: "Rua Sampaio Bruno 127, lojas 10/11, 2775-279 Parede, Cascais",
  postalCode: "2775-279",
  nif: "501965009",
  phone: "21 457 3108",
  phoneDisplay: "+351 21 457 3108",
  phoneHref: "tel:+351214573108",
  whatsapp: "934 166 440",
  whatsappNumber: "351934166440",
  email: "amerendapt@gmail.com",
  hours: "Todos os dias, 7h15 – 20h00",
  payments: "Dinheiro e cartão de débito",
  amenities: [
    "Acessível",
    "Ar condicionado",
    "Esplanada / lugares no exterior",
    "Takeaway",
    "Wi-Fi grátis",
  ],
  coords: { lat: 38.6866174, lng: -9.3526092 },
  instagram: { handle: "@amerendapastelaria", url: "https://instagram.com/amerendapastelaria" },
  facebook: { handle: "A Merenda Pastelaria", url: "https://facebook.com/amerendapastelaria" },
};

export function whatsappOrderLink(productName) {
  const message = encodeURIComponent(
    `Olá! Gostaria de encomendar: ${productName}.`,
  );
  return `https://wa.me/${business.whatsappNumber}?text=${message}`;
}

export const awards = [
  { year: 2022, title: "Melhor Bolo-Rei do concelho de Cascais" },
  { year: 2023, title: "1º lugar nacional: Melhor Bolo-Rei de Portugal", highlight: true, note: "medalha de prata e de bronze noutras categorias" },
  { year: 2024, title: "Melhor Bolo-Rei do concelho de Cascais" },
  { year: 2025, title: "2º lugar nacional no concurso ACIP" },
];

export const goldMedal = {
  title: "Medalha de Ouro",
  description: "Melhor Folar e Pão-de-Ló de Portugal, na categoria Amêndoa",
};

export const products = {
  featured: [
    {
      id: "bolo-rei",
      name: "Bolo-Rei premiado",
      description: "Eleito o melhor de Portugal em 2023, com frutas cristalizadas, amêndoa e a receita de sempre.",
      image: "/Comida/bolo-rei.jpg",
    },
    {
      id: "pao-tradicional",
      name: "Pão tradicional de massa-mãe",
      description: "Fermentação natural de 24h e farinha moída em mós de pedra, como manda a tradição.",
      image: "/Comida/pao-massa-mae.jpg",
    },
    {
      id: "bolos-aniversario",
      name: "Bolos de aniversário por encomenda",
      description: "Feitos à medida, com recheio de doce de ovo artesanal.",
      image: "/Comida/bolo-aniversario-confetti.jpg",
      gallery: [
        "/Comida/bolo-aniversario-confetti.jpg",
        "/Comida/bolo-aniversario-arco-iris.jpg",
        "/Comida/bolo-aniversario-chocolate-fruta.jpg",
        "/Comida/bolo-aniversario-margaridas.jpg",
        "/Comida/bolo-aniversario-fruta-brilhante.jpg",
        "/Comida/bolo-aniversario-fruta-vermelha.jpg",
      ],
    },
  ],
  // No dedicated photography exists yet for these — rendered as a text-led
  // list instead of stock imagery. Add an `image` field here to promote one
  // to the photo grid once real photos exist.
  classics: [
    {
      id: "vianas",
      name: "Vianas",
      description: "Um clássico da nossa montra, todos os dias.",
    },
    {
      id: "broas",
      name: "Broas de Todos os Santos",
      description: "Erva-doce e frutos secos, também em versão com frutas cristalizadas.",
    },
    {
      id: "babas-caracois",
      name: "Babás, caracóis e delícias folhadas",
      description: "Folhados tradicionais, feitos como antigamente.",
    },
    {
      id: "natal",
      name: "Produtos de Natal",
      description: "Coscorões, sonhos e bolo-rainha, por época.",
    },
  ],
};

export const gallery = [
  {
    id: "bolo-rei",
    image: "/Comida/bolo-rei.jpg",
    eyebrow: "O nosso orgulho",
    title: "O Bolo-Rei que conquistou Portugal",
    caption: "Frutas cristalizadas, amêndoa torrada e a mesma receita que nos valeu o primeiro lugar nacional.",
  },
  {
    id: "pao",
    image: "/Comida/pao-massa-mae.jpg",
    eyebrow: "Fermentação natural",
    title: "Um miolo que conta a história do pão",
    caption: "24 horas de fermentação lenta e farinha moída em mós de pedra, sem pressas nem atalhos.",
  },
  {
    id: "aniversario",
    image: "/Comida/bolo-aniversario-chocolate-fruta.jpg",
    eyebrow: "Feitos à mão",
    title: "Bolos que ficam na memória de cada festa",
    caption: "Cada encomenda é desenhada de raiz, com recheio de doce de ovo artesanal.",
  },
  {
    id: "interior",
    image: "/Espaço/interior-balcao-vintage.webp",
    eyebrow: "O espaço",
    title: "A mesma casa de sempre",
    caption: "As mesmas mesas, o mesmo balcão, quase quatro décadas depois de Miguel ter aberto a porta.",
    rotate: -1.4,
  },
  {
    id: "detalhe",
    image: "/Espaço/funcionaria-pao.webp",
    eyebrow: "No dia a dia",
    title: "Todas as manhãs, o mesmo cuidado",
    caption: "Pão embalado à mão, um cliente de cada vez, como sempre foi.",
    rotate: 1.2,
  },
];

// The founder's own words, promoted to a full-width typographic moment
// between sections. Kept out of story.quotes to avoid repeating it there.
export const manifesto = {
  quote: "O critério foi sempre a qualidade.",
  author: "Miguel Florentino",
  role: "Fundador",
};

export const story = {
  founder: "Miguel Florentino",
  successor: "Rita Florentino",
  foundedYear: 1987,
  paragraphs: [
    "A Merenda abriu em 1987 pelas mãos de Miguel Florentino, que começou por fazer pão. Quase 40 anos depois, continua a ser um negócio de família, hoje também nas mãos da filha, Rita.",
  ],
  quotes: [
    "Acho que quase todas as pessoas da Parede e arredores nos conhecem.",
    "É este pormenor que faz com que seja o pão de antigamente, como os meus avós faziam.",
  ],
};

export const press = [
  { outlet: "New in Cascais" },
  { outlet: "NiT" },
  { outlet: "SOL" },
];

export const reviews = {
  rating: 4.2,
  scale: 5,
  themes: ["Ambiente acolhedor", "Staff simpático", "Sabores de sempre"],
};
