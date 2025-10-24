import React from "react";
import { Button } from "react-bootstrap";

function MyButton(props) {
  const { value, color, click, bgColor,type,properties } = props;
  return (
    <Button
      onClick={click}
      style={{ color: color, background: bgColor }}
      type={type}
      className={properties}
    >
      {value}
    </Button>
  );
}

export default MyButton;
