import { Heading } from "../components/ui/Heading/Heading";
import { Paragraph } from "../components/ui/Paragraph/Paragraph";

export const HomePage: React.FC = () => {
  return (
    <div className="home-page">
      <Heading level={1}>Example of heading 1</Heading>
      <Heading level={2} color="accent">
        Example of heading 2
      </Heading>
      <Heading level={3}>Example of heading 3</Heading>
      <Heading level={4} color="accent">
        Example of heading 4
      </Heading>

      <Paragraph>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus,
        doloremque.
      </Paragraph>

      <Paragraph level={2}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus,
        doloremque.
      </Paragraph>

      <Paragraph level={2} color="accent">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus,
        doloremque.
      </Paragraph>
    </div>
  );
};
