import React from "react";
import NumberButton from "../../components/NumberButton";
import { useCalculatorStore } from "../../store/calculatorStore";
import useOperations from "../../utils/useOperations";
import {
  CalculatorContainer,
  CalculatorBox,
  Display,
  DisplayText,
  Button,
  MainGrid,
} from "./styles";

const Calc = () => {
  const currentValue = useCalculatorStore((state) => state.currentValue);
  const clear = useCalculatorStore((state) => state.clear);
  const { Add, Subtract, Multiply, Divide, Compute } = useOperations();

  const formatDisplay = (value: number): string => {
    if (value === 0) return "0";
    const str = value.toString();
    if (str.length > 12) {
      return value.toExponential(6);
    }
    return str;
  };

  return (
    <CalculatorContainer>
      <CalculatorBox>
        <Display>
          <DisplayText>{formatDisplay(currentValue)}</DisplayText>
        </Display>

        <MainGrid>
          <Button variant="clear" onClick={clear}>
            C
          </Button>
          <Button variant="operator" onClick={Divide}>
            ÷
          </Button>
          <Button variant="operator" onClick={Multiply}>
            ×
          </Button>
          <Button variant="operator" onClick={Subtract}>
            −
          </Button>

          <NumberButton value={7} />
          <NumberButton value={8} />
          <NumberButton value={9} />
          <Button
            variant="operator"
            onClick={Add}
            style={{ gridRow: "span 2" }}
          >
            +
          </Button>

          <NumberButton value={4} />
          <NumberButton value={5} />
          <NumberButton value={6} />

          <NumberButton value={1} />
          <NumberButton value={2} />
          <NumberButton value={3} />

          <NumberButton value={0} style={{ gridColumn: "span 2" }} />
          <Button
            variant="equals"
            onClick={Compute}
            style={{ gridColumn: "span 2" }}
          >
            =
          </Button>
        </MainGrid>
      </CalculatorBox>
    </CalculatorContainer>
  );
};

export default Calc;
