// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { test, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import FormularioServicio from "../componentes/organismos/FormularioServicio";
import { serviciosPrueba } from "./datosPrueba";

test("al editar conserva la imagen que se subió desde Swagger", () => {
    const alGuardar = vi.fn();
    const servicio = { ...serviciosPrueba[0], imagen: "http://localhost:8080/api/v1/servicios/imagenes/CN001-1.png" };
    render(<FormularioServicio servicioEditar={servicio} alGuardar={alGuardar} alCancelar={vi.fn()} />);

    fireEvent.change(screen.getByLabelText("Precio"), { target: { value: "40000" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar" }));

    expect(alGuardar.mock.calls[0][0].imagen).toBe("http://localhost:8080/api/v1/servicios/imagenes/CN001-1.png");
});

test("al editar un servicio con la imagen de ejemplo usa la imagen de su tipo", () => {
    const alGuardar = vi.fn();
    render(<FormularioServicio servicioEditar={serviciosPrueba[0]} alGuardar={alGuardar} alCancelar={vi.fn()} />);

    fireEvent.click(screen.getByRole("button", { name: "Guardar" }));

    expect(alGuardar.mock.calls[0][0].imagen).toBe("/img/servicio-consulta.png");
});
