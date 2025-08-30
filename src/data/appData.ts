export interface AppData {
  id: number;
  name: string;
  description: string;
  icon: string;
  category: string;
  downloads: number;
  rating: number;
  screens: string[];
  features: string[];
}

export const appsData: AppData[] = [
  {
    id: 1,
    name: "ÉcoCuisine",
    description: "Planifiez vos repas pour réduire le gaspillage alimentaire et économiser sur votre budget courses.",
    icon: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&w=200&h=200",
    category: "Lifestyle",
    downloads: 125000,
    rating: 4.7,
    screens: [
      "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=500",
      "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=500",
      "https://images.unsplash.com/photo-1560684352-8497838a2229?auto=format&fit=crop&w=500"
    ],
    features: [
      "Planification des repas hebdomadaires",
      "Liste de courses automatique",
      "Partage facile sur les réseaux sociaux",
      "Recettes personnalisées"
    ]
  },
  {
    id: 2,
    name: "FocusFlow",
    description: "Augmentez votre productivité avec cette application de pomodoro améliorée par l'IA.",
    icon: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=200&h=200",
    category: "Productivité",
    downloads: 87500,
    rating: 4.8,
    screens: [
      "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&w=500",
      "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=500",
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=500"
    ],
    features: [
      "Timer Pomodoro intelligent",
      "Analyse de votre productivité",
      "Intégration avec calendrier",
      "Mode hors-ligne"
    ]
  },
  {
    id: 3,
    name: "ParkEasy",
    description: "Trouvez et réservez des places de parking en temps réel dans votre ville.",
    icon: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=200&h=200",
    category: "Utilitaire",
    downloads: 210000,
    rating: 4.5,
    screens: [
      "https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&w=500",
      "https://images.unsplash.com/photo-1587037542794-9ef69c7abb49?auto=format&fit=crop&w=500",
      "https://images.unsplash.com/photo-1470224114660-3f6686c562eb?auto=format&fit=crop&w=500"
    ],
    features: [
      "Carte en temps réel",
      "Réservation anticipée",
      "Navigation jusqu'au parking",
      "Paiement intégré"
    ]
  },
  {
    id: 4,
    name: "MindfulMe",
    description: "Améliorez votre bien-être mental avec des exercices de méditation guidée.",
    icon: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=200&h=200",
    category: "Santé",
    downloads: 175000,
    rating: 4.9,
    screens: [
      "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=500",
      "https://images.unsplash.com/photo-1474418397713-2f1091382ad5?auto=format&fit=crop&w=500",
      "https://images.unsplash.com/photo-1519834023217-6dce0a3b59aa?auto=format&fit=crop&w=500"
    ],
    features: [
      "Méditations guidées",
      "Exercices de respiration",
      "Suivi de l'humeur",
      "Sons apaisants personnalisables"
    ]
  },
  {
    id: 5,
    name: "LocalGuide",
    description: "Découvrez des lieux cachés et des expériences authentiques recommandés par les habitants.",
    icon: "https://images.unsplash.com/photo-1476973422084-e0fa66ff9456?auto=format&fit=crop&w=200&h=200",
    category: "Voyage",
    downloads: 95000,
    rating: 4.6,
    screens: [
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=500",
      "https://images.unsplash.com/photo-1530521954074-e64f6810b32d?auto=format&fit=crop&w=500",
      "https://images.unsplash.com/photo-1501554728187-ce583db33af7?auto=format&fit=crop&w=500"
    ],
    features: [
      "Recommandations d'habitants locaux",
      "Itinéraires personnalisés",
      "Mode hors-ligne",
      "Intégration avec réseaux sociaux"
    ]
  }
];

export interface StatData {
  id: number;
  label: string;
  value: number;
  change: number;
  icon: string;
}

export const statsData: StatData[] = [
  {
    id: 1,
    label: "Téléchargements totaux",
    value: 693500,
    change: 8.2,
    icon: "download"
  },
  {
    id: 2,
    label: "Utilisateurs actifs",
    value: 452000,
    change: 12.5,
    icon: "users"
  },
  {
    id: 3,
    label: "Note moyenne",
    value: 4.7,
    change: 0.3,
    icon: "star"
  },
  {
    id: 4,
    label: "Revenus mensuels",
    value: 18500,
    change: 15.7,
    icon: "money"
  }
];

export interface ChartData {
  month: string;
  downloads: number;
  users: number;
}

export const chartData: ChartData[] = [
  { month: "Jan", downloads: 35000, users: 21000 },
  { month: "Fév", downloads: 42000, users: 25000 },
  { month: "Mar", downloads: 50000, users: 32000 },
  { month: "Avr", downloads: 58000, users: 38000 },
  { month: "Mai", downloads: 67000, users: 45000 },
  { month: "Juin", downloads: 78000, users: 52000 },
  { month: "Juil", downloads: 88000, users: 58000 },
  { month: "Août", downloads: 95000, users: 63000 },
  { month: "Sep", downloads: 82000, users: 55000 },
  { month: "Oct", downloads: 75000, users: 49000 },
  { month: "Nov", downloads: 68000, users: 45000 },
  { month: "Déc", downloads: 63000, users: 41000 }
];
