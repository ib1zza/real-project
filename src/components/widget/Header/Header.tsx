import type { FunctionComponent } from "react";
import { Heading } from "../../ui/Heading/Heading";

interface HeaderProps {}

const Header: FunctionComponent<HeaderProps> = () => {
  return (
    <div>
      <p>Каталог тортов</p>
      <p>Контакты</p>

      <Heading level={3} color="accent">
        dessert
      </Heading>

      <button></button>
      <button></button>
    </div>
  );
};

export default Header;
