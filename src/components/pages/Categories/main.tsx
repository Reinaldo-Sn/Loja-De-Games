import { useState } from "react";
import { FilterSidebar } from "../../organisms/FilterSidebar/main";
import { CategoryCard } from "../../molecules/CategoryCard/main";
import { CategoriesTemplate } from "../../templates/CategoriesTemplate/main";
import { CategoriesGrid, CategoriesHeader, CategoriesMain, SortRow, SortSelect } from "./style";

import wukong from "../../../assets/Wukong.jpg";
import poe2 from "../../../assets/poe2.jpg";
import phantom0 from "../../../assets/PhantomBalde0.jpg";
import phantom from "../../../assets/phantomBlade.jpg";

type Category = {
    id: string;
    tag: string;
    title: string;
    description: string;
    image: string;
    playerCount: string;
    price: string;
};

const CATEGORIES: Category[] = [
    {
        id: "rpg",
        tag: "Role-Playing",
        title: "RPG",
        description: "Immerse yourself in deep narratives and expansive character-building worlds.",
        image: wukong,
        playerCount: "singleplayer",
        price: "paid",
    },
    {
        id: "fps",
        tag: "Action",
        title: "FPS",
        description: "Fast-paced tactical combat and competitive multiplayer arenas.",
        image: phantom0,
        playerCount: "multiplayer",
        price: "paid",
    },
    {
        id: "soulslike",
        tag: "Action RPG",
        title: "Soulslike",
        description: "Unforgiving combat, intricate level design, and deep lore.",
        image: poe2,
        playerCount: "singleplayer",
        price: "paid",
    },
    {
        id: "strategy",
        tag: "Strategy",
        title: "Strategy",
        description: "Build empires, command armies, and outsmart your opponents.",
        image: phantom,
        playerCount: "multiplayer",
        price: "free",
    },
    {
        id: "adventure",
        tag: "Adventure",
        title: "Adventure",
        description: "Explore vast open worlds filled with mystery and wonder.",
        image: wukong,
        playerCount: "singleplayer",
        price: "under10",
    },
    {
        id: "coop",
        tag: "Co-op",
        title: "Co-op",
        description: "Team up with friends and conquer challenges together.",
        image: phantom0,
        playerCount: "coop",
        price: "free",
    },
];

const FILTER_GROUPS = [
    {
        title: "Price Range",
        filters: [
            { id: "free", label: "Free to Play" },
            { id: "under10", label: "Under $10" },
            { id: "under30", label: "$10 - $30" },
        ],
    },
    {
        title: "Player Count",
        filters: [
            { id: "singleplayer", label: "Singleplayer" },
            { id: "multiplayer", label: "Multiplayer" },
            { id: "coop", label: "Co-op" },
        ],
    },
];

const SORT_OPTIONS = ["Popularity", "A-Z", "Z-A", "Newest"];

const Categories = () => {
    const [pending, setPending] = useState<string[]>([]);
    const [applied, setApplied] = useState<string[]>([]);
    const [sort, setSort] = useState("Popularity");

    const toggle = (id: string) =>
        setPending((prev) =>
            prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
        );

    const applyFilters = () => setApplied(pending);

    const filtered = CATEGORIES.filter((cat) => {
        if (applied.length === 0) return true;
        const priceIds = FILTER_GROUPS[0].filters.map((f) => f.id);
        const playerIds = FILTER_GROUPS[1].filters.map((f) => f.id);
        const selPrice = applied.filter((s) => priceIds.includes(s));
        const selPlayer = applied.filter((s) => playerIds.includes(s));
        const matchPrice = selPrice.length === 0 || selPrice.includes(cat.price);
        const matchPlayer = selPlayer.length === 0 || selPlayer.includes(cat.playerCount);
        return matchPrice && matchPlayer;
    });

    const sorted = [...filtered].sort((a, b) => {
        if (sort === "A-Z") return a.title.localeCompare(b.title);
        if (sort === "Z-A") return b.title.localeCompare(a.title);
        return 0;
    });

    return (
        <CategoriesTemplate
            header={
                <CategoriesHeader>
                    <div>
                        <h1>Navegar por Categorias</h1>
                        <p>Explore thousands of games across vast digital realities.</p>
                    </div>
                    <SortRow>
                        <span>SORT BY:</span>
                        <SortSelect value={sort} onChange={(e) => setSort(e.target.value)}>
                            {SORT_OPTIONS.map((o) => (
                                <option key={o} value={o}>{o}</option>
                            ))}
                        </SortSelect>
                    </SortRow>
                </CategoriesHeader>
            }
            sidebar={
                <FilterSidebar
                    groups={FILTER_GROUPS}
                    selected={pending}
                    onChange={toggle}
                    onApply={applyFilters}
                />
            }
            main={
                <CategoriesMain>
                    <CategoriesGrid>
                        {sorted.map((cat) => (
                            <CategoryCard key={cat.id} {...cat} />
                        ))}
                    </CategoriesGrid>
                </CategoriesMain>
            }
        />
    );
};

export default Categories;
