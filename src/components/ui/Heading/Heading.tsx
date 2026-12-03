import React from "react";
import "./Heading.css";

type HeadingLevel = 1 | 2 | 3 | 4;

interface IHeadingProps {
  level: HeadingLevel;
  color?: "dark" | "light" | "accent";
  children: React.ReactNode;
}

export const Heading: React.FC<IHeadingProps> = (props) => {
  const { color = "dark", level, children } = props;

  const Tag: React.ElementType = `h${level}`;
  const className = `heading heading-level_${level} heading-color_${color}`;

  return <Tag className={className}>{children}</Tag>;
};
