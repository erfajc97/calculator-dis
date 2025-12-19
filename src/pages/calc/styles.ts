import styled from "styled-components";

export const CalculatorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
`;

export const CalculatorBox = styled.div`
  background: #1a202c;
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  max-width: 400px;
  width: 100%;
`;

export const Display = styled.div`
  background: #2d3748;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  min-height: 80px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);
`;

export const DisplayText = styled.div`
  color: #ffffff;
  font-size: 48px;
  font-weight: 300;
  font-family: "Courier New", monospace;
  word-break: break-all;
  text-align: right;
`;

export const Button = styled.button<{
  variant?: "operator" | "equals" | "clear";
}>`
  width: 100%;
  height: 70px;
  font-size: 24px;
  font-weight: 600;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);

  ${(props) => {
    if (props.variant === "operator") {
      return `
        background: linear-gradient(145deg, #f56565, #e53e3e);
        color: #ffffff;
        &:hover {
          background: linear-gradient(145deg, #fc8181, #f56565);
          transform: translateY(-2px);
          box-shadow: 0 6px 8px rgba(0, 0, 0, 0.15);
        }
      `;
    }
    if (props.variant === "equals") {
      return `
        background: linear-gradient(145deg, #48bb78, #38a169);
        color: #ffffff;
        grid-column: span 2;
        &:hover {
          background: linear-gradient(145deg, #68d391, #48bb78);
          transform: translateY(-2px);
          box-shadow: 0 6px 8px rgba(0, 0, 0, 0.15);
        }
      `;
    }
    if (props.variant === "clear") {
      return `
        background: linear-gradient(145deg, #ed8936, #dd6b20);
        color: #ffffff;
        &:hover {
          background: linear-gradient(145deg, #f6ad55, #ed8936);
          transform: translateY(-2px);
          box-shadow: 0 6px 8px rgba(0, 0, 0, 0.15);
        }
      `;
    }
    return `
      background: linear-gradient(145deg, #4a5568, #2d3748);
      color: #ffffff;
      &:hover {
        background: linear-gradient(145deg, #5a6578, #3d4758);
        transform: translateY(-2px);
        box-shadow: 0 6px 8px rgba(0, 0, 0, 0.15);
      }
    `;
  }}

  &:active {
    transform: translateY(0);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
`;

export const MainGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
`;
