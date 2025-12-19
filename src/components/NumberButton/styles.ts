import styled from "styled-components";

export const StyledButton = styled.button<{ style?: React.CSSProperties }>`
  width: 100%;
  height: 70px;
  font-size: 24px;
  font-weight: 600;
  border: none;
  border-radius: 12px;
  background: linear-gradient(145deg, #4a5568, #2d3748);
  color: #ffffff;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);

  &:hover {
    background: linear-gradient(145deg, #5a6578, #3d4758);
    transform: translateY(-2px);
    box-shadow: 0 6px 8px rgba(0, 0, 0, 0.15);
  }

  &:active {
    transform: translateY(0);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
`;
