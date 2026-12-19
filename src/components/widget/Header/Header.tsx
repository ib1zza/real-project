import type { FunctionComponent } from "react";
import { Heading } from "../../ui/Heading/Heading";
import { Button } from "../../ui/Button";
import telegram from "../../../assets/icons/telegram.svg";
import max from "../../../assets/icons/max.svg";
import "./Header.css";

interface HeaderProps {}

const Header: FunctionComponent<HeaderProps> = () => {
  return <header className="site-header">
    <Button className="site-header__menu" variant="light" aria-label="Открыть меню"><span /><span /><span /></Button>
    <a className="site-header__link" href="#estimate">Рассчитать торт</a>
    <a className="site-header__brand" href="/" aria-label="Palette dessert — главная"><Heading level={3} color="light">palette dessert</Heading></a>
    <a className="site-header__link site-header__catalog" href="#catalog">Каталог тортов</a>
    <nav className="site-header__social" aria-label="Социальные сети">
      <a href="https://t.me/" aria-label="Telegram"><img src={telegram} alt="" /></a>
      <a href="#contact" aria-label="MAX"><img src={max} alt="" /></a>
    </nav>
  </header>;
};

export default Header;
