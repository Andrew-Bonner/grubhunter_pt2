import React, { ReactNode } from "react";
import styles from "./index.module.css";
interface ButtonProps {
  disabled?: boolean;
  children: ReactNode;
  variant?: "blue" | "outline";
  clickHandler?: () => void;
}

export default function Button(props: ButtonProps) {
  const {
    disabled = false,
    children,
    variant = "blue",
    clickHandler,
  } = props;
  const renderContent = (content: ReactNode) => {
    if (disabled) {
      return <span>{content}</span>;
    }

    return <span onClick={clickHandler}>{content}</span>;
  };
  const classNames = [
    styles.button,
    styles[variant],
    disabled ? styles.disabled : "",
  ].join(" ");
  return <div className={classNames}>{renderContent(children)}</div>;
}