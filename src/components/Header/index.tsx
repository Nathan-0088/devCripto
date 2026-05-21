import style from "./header.module.css";
import logoimg from "../../assets/logo.svg";

import { Link } from "react-router";

export default function Header() {
  return (
    <header className={style.container}>
      <Link to="/">
        <img src={logoimg} />
      </Link>
    </header>
  );
}
