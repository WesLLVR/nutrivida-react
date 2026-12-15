export interface ItemReserva {
    codigo: string;
    nombre: string;
    precio: number;
    cantidad: number;
}

export function agregarItem(lista: ItemReserva[], servicio: { codigo: string; nombre: string; precio: number }): ItemReserva[] {
    const existe = lista.find(item => item.codigo === servicio.codigo);

    if (existe === undefined) {
        return [...lista, { codigo: servicio.codigo, nombre: servicio.nombre, precio: servicio.precio, cantidad: 1 }];
    }

    return cambiarCantidad(lista, servicio.codigo, existe.cantidad + 1);
}

export const MAXIMO_POR_SERVICIO = 10;

export function cambiarCantidad(lista: ItemReserva[], codigo: string, cantidad: number): ItemReserva[] {
    if (cantidad < 1) {
        return lista;
    }
    if (cantidad > MAXIMO_POR_SERVICIO) {
        cantidad = MAXIMO_POR_SERVICIO;
    }

    return lista.map(item => {
        if (item.codigo === codigo) {
            return { ...item, cantidad: cantidad };
        }
        return item;
    });
}

export function quitarItem(lista: ItemReserva[], codigo: string): ItemReserva[] {
    return lista.filter(item => item.codigo !== codigo);
}

export function contarItems(lista: ItemReserva[]): number {
    let total = 0;

    for (let i = 0; i < lista.length; i++) {
        total = total + lista[i].cantidad;
    }

    return total;
}

export function calcularTotal(lista: ItemReserva[]): number {
    let total = 0;

    for (let i = 0; i < lista.length; i++) {
        total = total + lista[i].precio * lista[i].cantidad;
    }

    return total;
}

const CLAVE_RESERVA = "nutrivida-reserva";

export function guardarReserva(lista: ItemReserva[]) {
    localStorage.setItem(CLAVE_RESERVA, JSON.stringify(lista));
}

export function leerReserva(): ItemReserva[] {
    const texto = localStorage.getItem(CLAVE_RESERVA);

    if (texto === null) {
        return [];
    }

    try {
        const lista = JSON.parse(texto);
        return Array.isArray(lista) ? lista : [];
    } catch {
        return [];
    }
}
