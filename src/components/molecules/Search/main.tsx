import { IoSearchOutline } from "react-icons/io5";
import { SearchInput, SearchWrapper } from "./style";

interface SearchProps {
    placeholder: string;
}

export const Search = ({ placeholder }: SearchProps) => (
    <SearchWrapper>
        <IoSearchOutline />
        <SearchInput placeholder={placeholder} />
    </SearchWrapper>
);
