import React from "react";
import { useCalculatorStore } from "../../store/calculatorStore";
import { StyledButton } from "./styles";

const NumberButton = (props: {
  value: number;
  style?: React.CSSProperties;
}) => {
  const { value, style } = props;
  const appendDigit = useCalculatorStore((state) => state.appendDigit);

  const handleClick = () => {
    appendDigit(value);
  };

  return (
    <StyledButton onClick={handleClick} style={style}>
      {value}
    </StyledButton>
  );
};

export default NumberButton;
