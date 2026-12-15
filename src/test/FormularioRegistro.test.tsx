// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { test, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { crearSesion } from "./datosPrueba";

vi.mock("../api/usuarios", () => ({
    registrarPaciente: vi.fn(),
    iniciarSesion: vi.fn()
}));

import { iniciarSesion, registrarPaciente } from "../api/usuarios";
import FormularioRegistro from "../componentes/organismos/FormularioRegistro";

function dibujar(alIniciar = vi.fn()) {
    render(
        <MemoryRouter>
            <FormularioRegistro alIniciar={alIniciar} desde="" />
        </MemoryRouter>
    );
}

function escribir(etiqueta: string, valor: string) {
    fireEvent.change(screen.getByLabelText(etiqueta), { target: { value: valor } });
}

function llenarFormulario() {
    escribir("RUN (sin puntos ni guion)", "212345679");
    escribir("Correo", "nuevo@gmail.com");
    escribir("Nombre", "Ana");
    escribir("Apellidos", "Rojas Pérez");
    escribir("Región", "La Araucanía");
    escribir("Comuna", "Temuco");
    escribir("Dirección", "Av. Alemania 123");
    escribir("Contraseña", "1234");
    escribir("Repetir contraseña", "1234");
}

test("muestra un error cuando el dígito verificador del RUN es incorrecto", () => {
    dibujar();

    escribir("RUN (sin puntos ni guion)", "212345670");
    fireEvent.click(screen.getByRole("button", { name: "Crear cuenta" }));

    expect(screen.getByText("El dígito verificador del RUN no es correcto")).toBeInTheDocument();
});

test("no acepta números en el nombre ni contraseñas distintas", () => {
    dibujar();

    llenarFormulario();
    escribir("Nombre", "Ana123");
    escribir("Repetir contraseña", "4321");
    fireEvent.click(screen.getByRole("button", { name: "Crear cuenta" }));

    expect(screen.getByText("El nombre solo puede tener letras")).toBeInTheDocument();
    expect(screen.getByText("Las contraseñas no coinciden")).toBeInTheDocument();
    expect(registrarPaciente).not.toHaveBeenCalled();
});

test("al crear la cuenta inicia sesión automáticamente", async () => {
    const sesion = crearSesion("PACIENTE");
    vi.mocked(registrarPaciente).mockResolvedValue({} as never);
    vi.mocked(iniciarSesion).mockResolvedValue(sesion);
    const alerta = vi.spyOn(window, "alert").mockImplementation(() => {});
    const alIniciar = vi.fn();
    dibujar(alIniciar);

    llenarFormulario();
    fireEvent.click(screen.getByRole("button", { name: "Crear cuenta" }));

    await waitFor(() => expect(alIniciar).toHaveBeenCalledWith(sesion));
    expect(iniciarSesion).toHaveBeenCalledWith("nuevo@gmail.com", "1234");

    alerta.mockRestore();
});
