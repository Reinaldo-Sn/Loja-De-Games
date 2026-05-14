import {
    FilterSidebarContainer,
    FilterSidebarTitle,
    FilterGroup,
    FilterGroupTitle,
    FilterCheckItem,
    ApplyButton,
} from "./style";

type Filter = {
    id: string;
    label: string;
};

type FilterSidebarProps = {
    groups: { title: string; filters: Filter[] }[];
    selected: string[];
    onChange: (id: string) => void;
    onApply: () => void;
};

export const FilterSidebar = ({ groups, selected, onChange, onApply }: FilterSidebarProps) => (
    <FilterSidebarContainer>
        <FilterSidebarTitle>Filtros<br />Avançados</FilterSidebarTitle>
        {groups.map((group) => (
            <FilterGroup key={group.title}>
                <FilterGroupTitle>{group.title}</FilterGroupTitle>
                {group.filters.map((f) => (
                    <FilterCheckItem key={f.id}>
                        <input
                            type="checkbox"
                            id={f.id}
                            checked={selected.includes(f.id)}
                            onChange={() => onChange(f.id)}
                        />
                        <label htmlFor={f.id}>{f.label}</label>
                    </FilterCheckItem>
                ))}
            </FilterGroup>
        ))}
        <ApplyButton onClick={onApply}>Apply Filters</ApplyButton>
    </FilterSidebarContainer>
);
