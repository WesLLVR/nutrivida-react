// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { test, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import FormularioNutricionista from "../componentes/organismos/FormularioNutricionista";

function completar() {
    fireEvent.change(screen.getByLabelText("Código"), { target: { value: "nut005" } });
    fireEvent.change(screen.getByLabelText("Nombre"), { target: { value: "Sofía Paz" } });
    fireEvent.change(screen.getByLabelText("Especialidad"), { target: { value: "Nutrición infantil" } });
    fireEvent.change(screen.getByLabelText("Días de atención"), { target: { value: "Lunes a viernes" } });
    fireEvent.change(screen.getByLabelText("Correo"), { target: { value: "sofia.paz@nutrivida.cl" } });
}

test("no permite que la hora de inicio sea posterior a la de término", () => {
    const alGuardar = vi.fn();
    render(<FormularioNutricionista nutricionistaEditar={null} alGuardar={alGuardar} alCancelar={vi.fn()} />);

    completar();
    fireEvent.change(screen.getByLabelText("Desde"), { target: { value: "17:00" } });
    fireEvent.change(screen.getByLabelText("Hasta"), { target: { value: "09:00" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar" }));

    expect(screen.getByText("La hora de inicio debe ser anterior a la hora de término")).toBeInTheDocument();
    expect(alGuardar).not.toHaveBeenCalled();
});

test("con datos correctos arma el horario y entrega el código en mayúsculas", () => {
    const alGuardar = vi.fn();
    render(<FormularioNutricionista nutricionistaEditar={null} alGuardar={alGuardar} alCancelar={vi.fn()} />);

    completar();
    fireEvent.change(screen.getByLabelText("Desde"), { target: { value: "09:00" } });
    fireEvent.change(screen.getByLabelText("Hasta"), { target: { value: "13:00" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar" }));

    expect(alGuardar).toHaveBeenCalledWith({
        codigo: "NUT005",
        nombre: "Sofía Paz",
        especialidad: "Nutrición infantil",
        diasAtencion: "Lunes a viernes",
        horario: "09:00 a 13:00",
        correo: "sofia.paz@nutrivida.cl"
    });
});
