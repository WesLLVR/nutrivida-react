// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { test, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import FormularioCita from "../componentes/organismos/FormularioCita";

vi.mock("../api/citas", () => ({
    listarHorasOcupadas: vi.fn(() => Promise.resolve(["11:00"]))
}));

import { fechaDeHoy, sumarDias } from "../datos/citas";

function proximoDia(numeroDia: number): string {
    let fecha = sumarDias(fechaDeHoy(), 1);
    while (new Date(fecha + "T00:00").getDay() !== numeroDia) {
        fecha = sumarDias(fecha, 1);
    }
    return fecha;
}

const lunes = proximoDia(1);

const nutricionistas = [
    { id: 1, codigo: "NUT001", nombre: "Carolina Fuentes", especialidad: "Obesidad", diasAtencion: "Lunes", horario: "09:00 a 17:00", correo: "carolina.fuentes@nutrivida.cl" }
];

test("no permite pedir una cita en una fecha pasada", () => {
    const alEnviar = vi.fn(() => Promise.resolve());
    render(<FormularioCita nutricionistas={nutricionistas} citaReprogramar={null} alEnviar={alEnviar} alCancelar={vi.fn()} />);

    fireEvent.change(screen.getByLabelText("Nutricionista"), { target: { value: "Carolina Fuentes" } });
    fireEvent.change(screen.getByLabelText("Fecha"), { target: { value: "2020-01-10" } });
    fireEvent.change(screen.getByLabelText("Hora"), { target: { value: "10:00" } });
    fireEvent.change(screen.getByLabelText("Motivo de la consulta"), { target: { value: "Control" } });
    fireEvent.click(screen.getByRole("button", { name: "Solicitar" }));

    expect(screen.getByText("La fecha no puede ser anterior a hoy")).toBeInTheDocument();
    expect(alEnviar).not.toHaveBeenCalled();
});

test("con datos correctos entrega el id del nutricionista elegido", () => {
    const alEnviar = vi.fn(() => Promise.resolve());
    render(<FormularioCita nutricionistas={nutricionistas} citaReprogramar={null} alEnviar={alEnviar} alCancelar={vi.fn()} />);

    fireEvent.change(screen.getByLabelText("Nutricionista"), { target: { value: "Carolina Fuentes" } });
    fireEvent.change(screen.getByLabelText("Fecha"), { target: { value: lunes } });
    fireEvent.change(screen.getByLabelText("Hora"), { target: { value: "10:00" } });
    fireEvent.change(screen.getByLabelText("Motivo de la consulta"), { target: { value: "Control" } });
    fireEvent.click(screen.getByRole("button", { name: "Solicitar" }));

    expect(alEnviar).toHaveBeenCalledWith({ nutricionistaId: 1, fecha: lunes, hora: "10:00", motivo: "Control" });
});

test("no ofrece las horas que el nutricionista ya tiene tomadas ese día", async () => {
    render(<FormularioCita nutricionistas={nutricionistas} citaReprogramar={null} alEnviar={vi.fn()} alCancelar={vi.fn()} />);

    fireEvent.change(screen.getByLabelText("Nutricionista"), { target: { value: "Carolina Fuentes" } });
    fireEvent.change(screen.getByLabelText("Fecha"), { target: { value: lunes } });

    expect(await screen.findByRole("option", { name: "10:00" })).toBeInTheDocument();
    expect(screen.queryByRole("option", { name: "11:00" })).toBeNull();
});

test("avisa si el nutricionista no atiende el día elegido y no ofrece horas", () => {
    const alEnviar = vi.fn(() => Promise.resolve());
    render(<FormularioCita nutricionistas={nutricionistas} citaReprogramar={null} alEnviar={alEnviar} alCancelar={vi.fn()} />);

    fireEvent.change(screen.getByLabelText("Nutricionista"), { target: { value: "Carolina Fuentes" } });
    fireEvent.change(screen.getByLabelText("Fecha"), { target: { value: proximoDia(0) } });

    expect(screen.getByText("Ese día no atiende. Atiende: Lunes")).toBeInTheDocument();
    expect(screen.queryByRole("option", { name: "10:00" })).toBeNull();
    expect(screen.getByText("No quedan horas disponibles ese día, pruebe otra fecha")).toBeInTheDocument();
});

test("no deja pedir una cita a más de 90 días", () => {
    const alEnviar = vi.fn(() => Promise.resolve());
    render(<FormularioCita nutricionistas={nutricionistas} citaReprogramar={null} alEnviar={alEnviar} alCancelar={vi.fn()} />);

    fireEvent.change(screen.getByLabelText("Nutricionista"), { target: { value: "Carolina Fuentes" } });
    fireEvent.change(screen.getByLabelText("Fecha"), { target: { value: "2099-01-12" } });
    fireEvent.click(screen.getByRole("button", { name: "Solicitar" }));

    expect(screen.getByText("Solo se pueden pedir citas hasta 90 días hacia adelante")).toBeInTheDocument();
    expect(alEnviar).not.toHaveBeenCalled();
});
