// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { test, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import Reserva from "../paginas/Reserva";

test("muestra los servicios agregados y el total", () => {
    render(
        <MemoryRouter>
            <Reserva
                items={[
                    { codigo: "CN001", nombre: "Primera consulta nutricional", precio: 35000, cantidad: 2 },
                    { codigo: "TG001", nombre: "Taller de alimentación saludable", precio: 15000, cantidad: 1 }
                ]}
                alQuitar={() => {}}
                alCambiarCantidad={() => {}}
                alVaciar={() => {}}
            />
        </MemoryRouter>
    );

    expect(screen.getByText("Primera consulta nutricional")).toBeInTheDocument();
    expect(screen.getByText("Taller de alimentación saludable")).toBeInTheDocument();
    expect(screen.getByText("Total: $85.000")).toBeInTheDocument();
});

test("los botones + y - cambian la cantidad y el - no baja de 1", () => {
    const alCambiarCantidad = vi.fn();
    render(
        <MemoryRouter>
            <Reserva
                items={[{ codigo: "CN001", nombre: "Primera consulta nutricional", precio: 35000, cantidad: 1 }]}
                alQuitar={() => {}}
                alCambiarCantidad={alCambiarCantidad}
                alVaciar={() => {}}
            />
        </MemoryRouter>
    );

    expect(screen.getByRole("button", { name: "-" })).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: "+" }));

    expect(alCambiarCantidad).toHaveBeenCalledWith("CN001", 2);
});
