import { NavBarButtons, NavBarContainer, NavBarLinks, NavIconBtn, NavAvatar } from "./style";
import logo from "../../../assets/logo.png"
import { Links } from "../../atoms/Links/main";
import { Search } from "../../molecules/Search/main";
import { MdOutlineShoppingCart } from "react-icons/md";
import { FaRegHeart, FaRegBell } from "react-icons/fa6";

const Navbar = () => {
    return (
        <NavBarContainer>
            <NavBarLinks>
                <img src={logo} alt="Logo" />
                <Links to="/store" label="Store" />
                <Links to="/library" label="Library" />
                <Links to="/community" label="Community" />
                <Links to="/categories" label="Categories" />
                <Links to="/support" label="Support" />
            </NavBarLinks>
            <NavBarButtons>
                <Search placeholder="Search..." />
                <NavIconBtn><MdOutlineShoppingCart /></NavIconBtn>
                <NavIconBtn><FaRegHeart /></NavIconBtn>
                <NavIconBtn><FaRegBell /></NavIconBtn>
                <NavAvatar src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" />
            </NavBarButtons>
        </NavBarContainer>
    );
};

export default Navbar;