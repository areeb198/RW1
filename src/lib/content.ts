export type Language = "pt" | "en";

export type Dish = {
  id: string;
  name: string;
  price: string;
  image: string;
  description: { pt: string; en: string };
  ingredients: { pt: string[]; en: string[] };
  allergens: string[];
};

export type MenuItem = {
  name: { pt: string; en: string };
  description: { pt: string; en: string };
  price: string;
  image: string;
  allergens: string[];
};

export const content = {
  pt: {
    nav: {
      menu: "Menu",
      story: "A Nossa História",
      gallery: "Galeria",
      reservations: "Reservas",
      contact: "Contacto",
    },
    hero: {
      headline: "EXPERIÊNCIA GASTRONÓMICA AUTÊNTICA NO CORAÇÃO DO PORTO",
      subheadline:
        "Descubra os sabores tradicionais de Portugal com um toque moderno.",
      reserve: "RESERVAR MESA",
      viewMenu: "VER MENU",
    },
    features: {
      signature: "OS NOSSOS PRATOS ESTRELA",
      reservations: "RESERVAS",
      visit: "VISITE-NOS",
    },
    reservation: {
      date: "Data",
      time: "Hora",
      guests: "Pessoas",
      findTable: "ENCONTRAR MESA",
      confirmed: "Pedido de reserva recebido! Entraremos em contacto para confirmar.",
    },
    visit: {
      address: "Rua das Flores, Porto",
      hoursLabel: "Horário",
      weekdays: "Segunda a Sexta: 12:00 - 15:00 | 19:00 - 23:00",
      saturday: "Sábado: 12:00 - 23:00",
      sunday: "Domingo: Encerrado",
    },
    menu: {
      title: "Menu Interativo",
      subtitle: "Sabores tradicionais, apresentação contemporânea.",
      categories: {
        starters: "Entradas",
        mains: "Pratos Principais",
        desserts: "Sobremesas",
        wines: "Vinhos",
      },
      allergens: "Filtrar por alergénios",
      clear: "Limpar filtros",
      noResults: "Nenhum prato corresponde aos filtros selecionados.",
    },
    story: {
      title: "A Nossa História",
      eyebrow: "Tradição do Porto",
      p1: "Na Casa dos Sabores, celebramos a alma gastronómica do Porto. Inspirados pelas receitas que passam de geração em geração, honramos os ingredientes locais e os sabores autênticos da cozinha portuguesa.",
      p2: "A nossa cozinha combina tradição e criatividade, trazendo clássicos como o polvo à lagareiro e a francesinha para uma experiência contemporânea, num ambiente acolhedor de pedra e luz quente.",
      highlight: "Desde 1998, a servir memórias à mesa.",
    },
    gallery: {
      title: "Galeria",
      subtitle: "Momentos, pratos e atmosfera da Casa dos Sabores.",
    },
    footer: {
      address: "Rua das Flores 123, 4050-266 Porto, Portugal",
      phone: "+351 22 123 4567",
      whatsapp: "Reservar por WhatsApp",
      rights: "Todos os direitos reservados.",
      complaints: "Livro de Reclamações Eletrónico",
      cookie:
        "Utilizamos cookies para melhorar a sua experiência. Ao continuar a navegar, concorda com a nossa política de cookies em conformidade com o RGPD.",
      accept: "Aceitar",
    },
    modal: {
      ingredients: "Ingredientes",
      allergens: "Alergénios (UE)",
      close: "Fechar",
    },
  },
  en: {
    nav: {
      menu: "Menu",
      story: "Our Story",
      gallery: "Gallery",
      reservations: "Reservations",
      contact: "Contact",
    },
    hero: {
      headline: "AUTHENTIC GASTRONOMIC EXPERIENCE IN THE HEART OF PORTO",
      subheadline: "Discover the traditional flavors of Portugal with a modern twist.",
      reserve: "BOOK A TABLE",
      viewMenu: "VIEW MENU",
    },
    features: {
      signature: "OUR SIGNATURE DISHES",
      reservations: "RESERVATIONS",
      visit: "VISIT US",
    },
    reservation: {
      date: "Date",
      time: "Time",
      guests: "Guests",
      findTable: "FIND A TABLE",
      confirmed: "Reservation request received! We'll contact you to confirm.",
    },
    visit: {
      address: "Rua das Flores, Porto",
      hoursLabel: "Opening Hours",
      weekdays: "Monday to Friday: 12:00 - 15:00 | 19:00 - 23:00",
      saturday: "Saturday: 12:00 - 23:00",
      sunday: "Sunday: Closed",
    },
    menu: {
      title: "Interactive Menu",
      subtitle: "Traditional flavors, contemporary presentation.",
      categories: {
        starters: "Starters",
        mains: "Main Courses",
        desserts: "Desserts",
        wines: "Wines",
      },
      allergens: "Filter by allergens",
      clear: "Clear filters",
      noResults: "No dishes match the selected filters.",
    },
    story: {
      title: "Our Story",
      eyebrow: "Porto Heritage",
      p1: "At Casa dos Sabores, we celebrate Porto's gastronomic soul. Inspired by recipes passed down through generations, we honor local ingredients and the authentic flavors of Portuguese cuisine.",
      p2: "Our kitchen blends tradition and creativity, bringing classics like polvo à lagareiro and francesinha into a contemporary experience, in a welcoming space of stone walls and warm light.",
      highlight: "Serving memories at the table since 1998.",
    },
    gallery: {
      title: "Gallery",
      subtitle: "Moments, dishes, and atmosphere at Casa dos Sabores.",
    },
    footer: {
      address: "Rua das Flores 123, 4050-266 Porto, Portugal",
      phone: "+351 22 123 4567",
      whatsapp: "Book via WhatsApp",
      rights: "All rights reserved.",
      complaints: "Livro de Reclamações Eletrónico",
      cookie:
        "We use cookies to improve your experience. By continuing to browse, you agree to our cookie policy in compliance with GDPR.",
      accept: "Accept",
    },
    modal: {
      ingredients: "Ingredients",
      allergens: "Allergens (EU)",
      close: "Close",
    },
  },
} as const;

export const signatureDishes: Dish[] = [
  {
    id: "polvo",
    name: "Polvo à Lagareiro",
    price: "€24.50",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    description: {
      pt: "Polvo tenro assado no forno com azeite, alho e batatas a murro.",
      en: "Tender oven-roasted octopus with olive oil, garlic, and smashed potatoes.",
    },
    ingredients: {
      pt: ["Polvo", "Batata", "Azeite virgem extra", "Alho", "Coentros"],
      en: ["Octopus", "Potatoes", "Extra virgin olive oil", "Garlic", "Coriander"],
    },
    allergens: ["Molluscs"],
  },
  {
    id: "cataplana",
    name: "Cataplana de Marisco",
    price: "€29.50",
    image:
      "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?auto=format&fit=crop&w=900&q=80",
    description: {
      pt: "Marisco fresco cozinhado lentamente em cataplana com tomate, ervas e vinho branco.",
      en: "Fresh seafood slowly cooked in a cataplana with tomato, herbs, and white wine.",
    },
    ingredients: {
      pt: ["Camarão", "Amêijoas", "Mexilhão", "Tomate", "Vinho branco", "Ervas aromáticas"],
      en: ["Shrimp", "Clams", "Mussels", "Tomato", "White wine", "Aromatic herbs"],
    },
    allergens: ["Crustaceans", "Molluscs"],
  },
  {
    id: "francesinha",
    name: "Francesinha",
    price: "€16.50",
    image:
      "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=900&q=80",
    description: {
      pt: "O clássico do Porto com carnes selecionadas, queijo gratinado e molho especial.",
      en: "The Porto classic with selected meats, melted cheese, and our special sauce.",
    },
    ingredients: {
      pt: ["Pão", "Bife", "Fiambre", "Linguiça", "Queijo", "Molho especial"],
      en: ["Bread", "Steak", "Ham", "Smoked sausage", "Cheese", "Special sauce"],
    },
    allergens: ["Gluten", "Dairy", "Eggs"],
  },
];

export const menuItems: Record<"starters" | "mains" | "desserts" | "wines", MenuItem[]> = {
  starters: [
    {
      name: { pt: "Bolinhos de Bacalhau", en: "Salt Cod Fritters" },
      description: { pt: "Crocantes por fora, macios por dentro.", en: "Crispy outside, tender inside." },
      price: "€8.50",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80",
      allergens: ["Fish", "Eggs", "Gluten"],
    },
    {
      name: { pt: "Ameijoas à Bulhão Pato", en: "Bulhão Pato Clams" },
      description: { pt: "Amêijoas frescas com alho, coentros e limão.", en: "Fresh clams with garlic, coriander, and lemon." },
      price: "€12.00",
      image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=800&q=80",
      allergens: ["Molluscs"],
    },
    {
      name: { pt: "Sopa do Mar", en: "Sea Soup" },
      description: { pt: "Caldo rico com peixe e marisco.", en: "Rich broth with fish and seafood." },
      price: "€9.00",
      image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80",
      allergens: ["Fish", "Crustaceans"],
    },
  ],
  mains: [
    {
      name: { pt: "Polvo à Lagareiro", en: "Polvo à Lagareiro" },
      description: { pt: "Polvo assado com azeite e batatas a murro.", en: "Roasted octopus with olive oil and smashed potatoes." },
      price: "€24.50",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
      allergens: ["Molluscs"],
    },
    {
      name: { pt: "Bacalhau com Natas", en: "Creamy Salt Cod Bake" },
      description: { pt: "Gratinado cremoso com bacalhau e batata.", en: "Creamy baked salt cod with potatoes." },
      price: "€19.50",
      image: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?auto=format&fit=crop&w=800&q=80",
      allergens: ["Fish", "Dairy"],
    },
    {
      name: { pt: "Francesinha", en: "Francesinha" },
      description: { pt: "Especialidade do Porto com molho da casa.", en: "Porto specialty with house sauce." },
      price: "€16.50",
      image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80",
      allergens: ["Gluten", "Dairy", "Eggs"],
    },
  ],
  desserts: [
    {
      name: { pt: "Pastel de Nata", en: "Pastel de Nata" },
      description: { pt: "Creme de ovo caramelizado em massa folhada.", en: "Caramelized egg custard in flaky pastry." },
      price: "€3.50",
      image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=800&q=80",
      allergens: ["Eggs", "Dairy", "Gluten"],
    },
    {
      name: { pt: "Pudim Abade de Priscos", en: "Abade de Priscos Pudding" },
      description: { pt: "Pudim tradicional rico e sedoso.", en: "Rich, silky traditional pudding." },
      price: "€6.00",
      image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80",
      allergens: ["Eggs"],
    },
    {
      name: { pt: "Mousse de Chocolate", en: "Chocolate Mousse" },
      description: { pt: "Chocolate negro intenso com textura leve.", en: "Intense dark chocolate with a light texture." },
      price: "€5.50",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
      allergens: ["Eggs", "Dairy"],
    },
  ],
  wines: [
    {
      name: { pt: "Vinho Verde", en: "Vinho Verde" },
      description: { pt: "Fresco e cítrico, ideal para marisco.", en: "Fresh and citrusy, ideal for seafood." },
      price: "€18.00",
      image: "https://images.unsplash.com/photo-1528823872057-9c018a7a7553?auto=format&fit=crop&w=800&q=80",
      allergens: ["Sulphites"],
    },
    {
      name: { pt: "Douro Tinto", en: "Douro Red" },
      description: { pt: "Encorpado, com notas de frutos vermelhos.", en: "Full-bodied, with red fruit notes." },
      price: "€22.00",
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
      allergens: ["Sulphites"],
    },
    {
      name: { pt: "Vinho do Porto Tawny", en: "Tawny Port Wine" },
      description: { pt: "Perfeito para acompanhar sobremesas.", en: "Perfect to pair with desserts." },
      price: "€24.00",
      image: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=800&q=80",
      allergens: ["Sulphites"],
    },
  ],
};

export const allergenOptions = ["Gluten", "Crustaceans", "Dairy", "Eggs", "Fish", "Molluscs", "Sulphites"];