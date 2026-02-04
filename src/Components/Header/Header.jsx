import { useContext } from "react";
import { UserContext } from "../../context/UserContext";
import { Link } from "react-router-dom";
import styles from "./Header.module.css";

const Header = () => {
  const { user } = useContext(UserContext);

  return (
    <header className={styles.header}>
      <h2>Job Application Portal</h2>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/applications">Applications</Link>
        <Link to="/profile">Profile</Link>
      </nav>

      <div className={styles.user}>
        <p>{user.name}</p>
        <small>{user.email}</small>
      </div>
    </header>
  );
};

export default Header;
