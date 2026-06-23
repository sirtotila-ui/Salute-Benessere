export type Category = "alimentazione" | "sonno" | "mente" | "fitness" | "energia";

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: Category;
  date: string;
  readTime: string;
  image: string;
  amazonLink: string;
  amazonProduct: string;
}

export const categories: {
  slug: Category;
  name: string;
  description: string;
  icon: string;
}[] = [
  {
    slug: "alimentazione",
    name: "Alimentazione",
    description:
      "Nutrizione equilibrata, ricette salutari e consigli per mangiare bene ogni giorno.",
    icon: "🥗",
  },
  {
    slug: "sonno",
    name: "Sonno",
    description:
      "Qualità del riposo, igiene del sonno e strategie per dormire meglio ogni notte.",
    icon: "🌙",
  },
  {
    slug: "mente",
    name: "Mente",
    description:
      "Benessere psicologico, gestione dello stress e salute mentale al centro.",
    icon: "🧠",
  },
  {
    slug: "fitness",
    name: "Fitness",
    description:
      "Attività fisica, allenamento e movimento per un corpo sano e forte.",
    icon: "💪",
  },
];

export const articles: Article[] = [
  {
    id: "1",
    title: "Vi capita mai di svegliarvi già stanchi, anche se avete dormito otto ore?",
    excerpt:
      "Superati i 40 anni, non è insolito sentire che le batterie si scaricano molto più velocemente. Spesso diamo la colpa all'età o allo stress, ma la verità è che il nostro metabolismo cellulare rallenta e fatica a trasformare il cibo in energia pronta all'uso. Non si tratta di pigrizia, è solo il corpo che chiede un piccolo aiuto per ritrovare il suo ritmo naturale. Bastano piccoli accorgimenti: un po' di movimento al mattino, meno zuccheri raffinati e i giusti micronutrienti per svegliare i mitocondri, le nostre centrali energetiche personali. Meritate di vivere le vostre giornate con la grinta di un tempo, senza quel costante senso di pesantezza che vi accompagna dal caffè della mattina fino a sera.",
    category: "energia",
    date: "20 giugno 2026",
    readTime: "5 min",
    image: "/images/stanchezza-mattutina.png",
    amazonLink: "https://amzn.to/4vpzP8m",
    amazonProduct: "Coenzima Q10 e Magnesio",
  },
  {
    id: "2",
    title: "Quel fastidioso clic alle ginocchia quando scendete dal letto",
    excerpt:
      "Alzarsi la mattina dovrebbe essere il momento del carico e della freschezza, eppure per molti di noi inizia con una sfilza di piccoli dolori. Le articolazioni, col passare degli anni, perdono la loro naturale idratazione. Il liquido sinoviale diminuisce e la cartilagine si assottiglia, facendoci sentire arrugginiti. Ma non dobbiamo rassegnarci a convivere con il fastidio. Nutrire le articolazioni dall'interno è possibile ed è il primo passo per mantenere la flessibilità e proteggere la nostra libertà di movimento, che sia per una passeggiata o per giocare con i nipoti. Curare le cartilagini oggi significa garantire la nostra indipendenza di domani.",
    category: "fitness",
    date: "18 giugno 2026",
    readTime: "5 min",
    image: "/images/articolazioni-ginocchia.png",
    amazonLink: "https://amzn.to/4w3Qiin",
    amazonProduct: "Glucosamina, Condroitina e Collagene",
  },
  {
    id: "3",
    title: "Se le ore piccole sono diventate un incubo a occhi aperti",
    excerpt:
      "C'è stato un tempo in cui dormire otto ore di fila era la norma. Oggi invece vi capita di svegliarvi nel cuore della notte, magari sempre alla stessa ora, con i pensieri che corrono veloci? Dopo i 50 anni, la produzione di melatonina diminuisce fisiologicamente. Questo altera il ritmo circadiano, rendendo il sonno leggero e frammentato. Il riposo non è un lusso, è la medicina più potente che abbiamo per riparare il cervello e il cuore. Creare una routine serale rilassante e supportare il corpo con estratti naturali può davvero fare la differenza tra il sopravvivere alla giornata e il viverla appieno.",
    category: "sonno",
    date: "15 giugno 2026",
    readTime: "6 min",
    image: "/images/articolo-sonno.png",
    amazonLink: "https://amzn.to/44p4JSs",
    amazonProduct: "Melatonina con Camomilla e Lavanda",
  },
];

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getArticlesByCategory(category: Category) {
  return articles.filter((a) => a.category === category);
}

export function getCategoryName(slug: Category): string {
  if (slug === "energia") return "Energia";
  return categories.find((c) => c.slug === slug)?.name ?? slug;
}
