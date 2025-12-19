import { useCalculatorStore } from "../store/calculatorStore";

export const useOperations = () => {
  const setOperation = useCalculatorStore((state) => state.setOperation);
  const compute = useCalculatorStore((state) => state.compute);

  const Add = () => {
    setOperation((a: number, b: number) => a + b);
  };

  const Subtract = () => {
    setOperation((a: number, b: number) => a - b);
  };

  const Multiply = () => {
    setOperation((a: number, b: number) => a * b);
  };

  const Divide = () => {
    setOperation((a: number, b: number) => {
      if (b === 0) {
        return 0;
      }
      return a / b;
    });
  };

  return { Add, Subtract, Multiply, Divide, Compute: compute };
};

export default useOperations;
