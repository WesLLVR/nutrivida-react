import { test, expect } from "vitest";
import { atiendeEseDia, horasDeAtencion, horasQueNoPasaron, nombraDias, sumarDias } from "../datos/citas";

test("horasDeAtencion arma las horas según el horario del nutricionista", () => {
    expect(horasDeAtencion("14:00 a 19:00")).toEqual(["14:00", "15:00", "16:00", "17:00", "18:00"]);
    expect(horasDeAtencion("08:00 a 13:00")[0]).toBe("08:00");
});

test("atiendeEseDia entiende rangos como Lunes a viernes", () => {
    expect(atiendeEseDia("Lunes a viernes", "2026-12-14")).toBe(true);
    expect(atiendeEseDia("Lunes a viernes", "2026-12-19")).toBe(false);
    expect(atiendeEseDia("Martes a sábado", "2026-12-19")).toBe(true);
});

test("atiendeEseDia entiende listas de días con o sin tilde", () => {
    expect(atiendeEseDia("Lunes, miércoles y viernes", "2026-12-16")).toBe(true);
    expect(atiendeEseDia("Lunes, miercoles y viernes", "2026-12-15")).toBe(false);
});

test("horasQueNoPasaron quita las horas que ya pasaron solo si la fecha es hoy", () => {
    const ahora = new Date();
    ahora.setHours(10, 30);
    const hoy = sumarDias(ahora.getFullYear() + "-" + String(ahora.getMonth() + 1).padStart(2, "0") + "-" + String(ahora.getDate()).padStart(2, "0"), 0);

    expect(horasQueNoPasaron(["09:00", "10:00", "11:00"], hoy, ahora)).toEqual(["11:00"]);
    expect(horasQueNoPasaron(["09:00", "10:00"], sumarDias(hoy, 1), ahora)).toEqual(["09:00", "10:00"]);
});

test("nombraDias exige que los días de atención nombren días reales", () => {
    expect(nombraDias("Lunes a viernes")).toBe(true);
    expect(nombraDias("todos")).toBe(false);
});
