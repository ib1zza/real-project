import { Heading } from "../components/ui/Heading/Heading";
import { Paragraph } from "../components/ui/Paragraph/Paragraph";
import { Button } from "../components/ui/Button";
import hero from "../assets/hero.png";

export const HomePage: React.FC = () => <section className="hero" aria-labelledby="hero-title">
  <img className="hero__image" src={hero} alt="Праздничный торт с цветами" />
  <div className="hero__content">
    <Heading level={1} color="light"><span id="hero-title">Торты для<br className="hero__desktop-break" /> важных<br className="hero__desktop-break" /> поводов</span></Heading>
    <Paragraph color="light">Создаём торты на заказ в Москве — для<br className="hero__desktop-break" /> дней рождения, свадеб, юбилеев<br className="hero__desktop-break" /> и корпоративных событий.</Paragraph>
    <Button variant="light" href="#estimate">Узнать стоимость</Button>
  </div>
</section>;
