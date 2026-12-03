import React from "react";
import "./Paragraph.css";

type ParagraphLevel = 1 | 2;

interface IParagraphProps {
  level?: ParagraphLevel;
  color?: "dark" | "light" | "accent";
  children: React.ReactNode;
}

export const Paragraph: React.FC<IParagraphProps> = (props) => {
  const { color = "dark", level = 1, children } = props;

  const className = `paragraph paragraph-level_${level} paragraph-color_${color}`;

  return <p className={className}>{children}</p>;
};
