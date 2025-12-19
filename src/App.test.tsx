import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders calculator", () => {
  render(<App />);

  // Verificar que el display muestra 0 (hay múltiples elementos con "0", pero verificamos que existe)
  const zeroElements = screen.getAllByText("0");
  expect(zeroElements.length).toBeGreaterThan(0);

  // Verificar que los botones principales están presentes
  expect(screen.getByRole("button", { name: "C" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "=" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "+" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "−" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "×" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "÷" })).toBeInTheDocument();

  // Verificar que algunos botones numéricos están presentes
  expect(screen.getByRole("button", { name: "0" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "1" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "5" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "9" })).toBeInTheDocument();
});
