import styles from "./styles.module.scss";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <section className={`flex-box gap-3 py-4 px-3 justify-content-between ${styles.navbar}`}>
      <NavLink to="/"><h3>Logo</h3></NavLink>
      <div className={`flex-box gap-3 align-items-center`}>
        <NavLink to="/" className={({isActive}) => isActive ? "isActive" : ""}>Home</NavLink>
        <NavLink to="/todos" className={({isActive}) => isActive ? "isActive" : ""} >Todos</NavLink>
        {/* <NavLink to="/cart" className={({isActive}) => isActive ? "isActive" : ""} >Cart</NavLink> */}
      </div>
    </section>
  );
};

export default Navbar;
