export const horasAtencion = ["09:00", "10:00", "11:00", "12:00", "15:00", "16:00", "17:00"];

export function horasDeAtencion(horario: string): string[] {
    const partes = horario.match(/(\d{2}):\d{2} a (\d{2}):\d{2}/);

    if (partes === null) {
        return horasAtencion;
    }

    const horas: string[] = [];
    for (let h = Number(partes[1]); h < Number(partes[2]); h++) {
        horas.push(String(h).padStart(2, "0") + ":00");
    }
    return horas;
}

export function colorEstado(estado: string): string {
    if (estado === "CONFIRMADA") {
        return "success";
    }
    if (estado === "CANCELADA") {
        return "secondary";
    }
    return "warning";
}

export function fechaDeHoy(): string {
    const hoy = new Date();
    const mes = String(hoy.getMonth() + 1).padStart(2, "0");
    const dia = String(hoy.getDate()).padStart(2, "0");
    return hoy.getFullYear() + "-" + mes + "-" + dia;
}

const DIAS = ["domingo", "lunes", "martes", "miercoles", "jueves", "viernes", "sabado"];
const ORDEN = ["lunes", "martes", "miercoles", "jueves", "viernes", "sabado", "domingo"];

function sinTildes(texto: string): string {
    return texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

export function atiendeEseDia(diasAtencion: string, fecha: string): boolean {
    const texto = sinTildes(diasAtencion);
    const dia = DIAS[new Date(fecha + "T00:00").getDay()];

    const rango = texto.match(/([a-z]+) a ([a-z]+)/);
    if (rango !== null && ORDEN.includes(rango[1]) && ORDEN.includes(rango[2])) {
        const posicion = ORDEN.indexOf(dia);
        return posicion >= ORDEN.indexOf(rango[1]) && posicion <= ORDEN.indexOf(rango[2]);
    }

    const nombraAlgunDia = ORDEN.some(d => texto.includes(d));
    if (!nombraAlgunDia) {
        return true;
    }

    return texto.includes(dia);
}

export function sumarDias(fecha: string, dias: number): string {
    const nueva = new Date(fecha + "T00:00");
    nueva.setDate(nueva.getDate() + dias);
    const mes = String(nueva.getMonth() + 1).padStart(2, "0");
    const dia = String(nueva.getDate()).padStart(2, "0");
    return nueva.getFullYear() + "-" + mes + "-" + dia;
}

export function fechaMaxima(): string {
    return sumarDias(fechaDeHoy(), 90);
}

export function horasQueNoPasaron(horas: string[], fecha: string, ahora: Date): string[] {
    if (fecha !== fechaDeHoy()) {
        return horas;
    }
    return horas.filter(h => Number(h.substring(0, 2)) > ahora.getHours());
}

export function nombraDias(diasAtencion: string): boolean {
    const texto = sinTildes(diasAtencion);
    return ORDEN.some(d => texto.includes(d));
}
