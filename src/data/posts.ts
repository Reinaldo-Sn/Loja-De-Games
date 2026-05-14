export type Post = {
    id: number;
    author: string;
    avatar: string;
    rank?: string;
    time: string;
    location: string;
    type: "social" | "review";
    content: string;
    image?: string;
    likes: number;
    comments: number;
    title?: string;
    rating?: number;
    tags?: string[];
};

export const posts: Post[] = [
    {
        id: 1,
        author: "CyberNinja99",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
        rank: "PRO",
        time: "Há 2 horas",
        location: "Nexus Arena",
        type: "social",
        content: "Finalmente consegui o rank Diamante na temporada 4! Aquele último match foi surreal. Props para o squad pela run impecável. 🚀💎",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1000",
        likes: 245,
        comments: 42
    },
    {
        id: 2,
        author: "VoidWalker_PT",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka",
        time: "Há 4 horas",
        location: "Avaliação de Jogo",
        type: "review",
        title: "Stellar Vanguard: Primeiras Impressões",
        content: "O novo sistema de combate é fluido, mas a economia in-game precisa de um balanceamento urgente. A direção de arte compensa muitas das falhas técnicas do lançamento. Recomendado para quem curte grind tático.",
        rating: 4,
        tags: ["StellarVanguard", "Review"],
        likes: 89,
        comments: 15
    },
    {
        id: 3,
        author: "TechWiz",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jack",
        time: "Há 6 horas",
        location: "Fórum de Hardware",
        type: "social",
        content: "Montei o novo setup com a RTX 5090. O desempenho em 8K é simplesmente de outro mundo. Cyberpunk 2077 rodando a 120fps estável.",
        image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=1000",
        likes: 512,
        comments: 84
    }
];
