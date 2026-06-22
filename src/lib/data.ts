export type Category = "alimentazione" | "sonno" | "mente" | "fitness";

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
    title: "I 7 superfood da integrare nella dieta mediterranea",
    excerpt:
      "Avocado, salmone, noci e altri alimenti ricchi di nutrienti che supportano il benessere cardiovascolare e il sistema immunitario.",
    category: "alimentazione",
    date: "18 giugno 2026",
    readTime: "5 min",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80",
    amazonLink: "https://www.amazon.it/dp/B08EXAMPLE1?tag=salutebenessere-21",
    amazonProduct: "Libro: Alimentazione Mediterranea",
  },
  {
    id: "2",
    title: "Come migliorare la qualità del sonno in 10 semplici passi",
    excerpt:
      "Routine serali, ambiente ottimale e abitudini scientificamente validate per un riposo rigenerante ogni notte.",
    category: "sonno",
    date: "15 giugno 2026",
    readTime: "7 min",
    image:
      "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=800&q=80",
    amazonLink: "https://www.amazon.it/dp/B08EXAMPLE2?tag=salutebenessere-21",
    amazonProduct: "Mascherina per il sonno in seta",
  },
  {
    id: "3",
    title: "Mindfulness: una guida pratica per ridurre lo stress quotidiano",
    excerpt:
      "Tecniche di meditazione accessibili a tutti per gestire ansia e tensione nel ritmo frenetico della vita moderna.",
    category: "mente",
    date: "12 giugno 2026",
    readTime: "6 min",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80",
    amazonLink: "https://www.amazon.it/dp/B08EXAMPLE3?tag=salutebenessere-21",
    amazonProduct: "Cuscino da meditazione zafu",
  },
  {
    id: "4",
    title: "Allenamento a casa: programma completo senza attrezzi",
    excerpt:
      "Un piano di esercizi efficace per tonificare il corpo e migliorare la resistenza cardiovascolare comodamente da casa.",
    category: "fitness",
    date: "10 giugno 2026",
    readTime: "8 min",
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",
    amazonLink: "https://www.amazon.it/dp/B08EXAMPLE4?tag=salutebenessere-21",
    amazonProduct: "Tappetino yoga antiscivolo",
  },
  {
    id: "5",
    title: "Idratazione: quanta acqua bere davvero ogni giorno?",
    excerpt:
      "Sfatiamo i miti sull'idratazione e scopriamo come adattare l'assunzione di liquidi al proprio stile di vita.",
    category: "alimentazione",
    date: "8 giugno 2026",
    readTime: "4 min",
    image:
      "https://images.unsplash.com/photo-1548839140-5a941f221e28?w=800&q=80",
    amazonLink: "https://www.amazon.it/dp/B08EXAMPLE5?tag=salutebenessere-21",
    amazonProduct: "Borraccia termica in acciaio",
  },
  {
    id: "6",
    title: "Il potere del riposo pomeridiano: pro e contro del power nap",
    excerpt:
      "Quando un breve sonno diurno fa bene e quando invece può compromettere il ciclo sonno-veglia notturno.",
    category: "sonno",
    date: "5 giugno 2026",
    readTime: "5 min",
    image:
      "https://images.unsplash.com/photo-1520206183501-b80df61043c2?w=800&q=80",
    amazonLink: "https://www.amazon.it/dp/B08EXAMPLE6?tag=salutebenessere-21",
    amazonProduct: "Tappi per le orecchie riutilizzabili",
  },
];

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getArticlesByCategory(category: Category) {
  return articles.filter((a) => a.category === category);
}

export function getCategoryName(slug: Category): string {
  return categories.find((c) => c.slug === slug)?.name ?? slug;
}
