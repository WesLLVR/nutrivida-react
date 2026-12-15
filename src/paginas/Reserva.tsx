import TablaReserva from "../componentes/organismos/TablaReserva";
import BotonEnlace from "../componentes/atomos/BotonEnlace";
import Boton from "../componentes/atomos/Boton";
import { calcularTotal } from "../datos/reserva";
import type { ItemReserva } from "../datos/reserva";
import { formatearPrecio } from "../datos/servicios";

interface ReservaProps {
    items: ItemReserva[];
    alQuitar: (codigo: string) => void;
    alCambiarCantidad: (codigo: string, cantidad: number) => void;
    alVaciar: () => void;
}

function Reserva({ items, alQuitar, alCambiarCantidad, alVaciar }: ReservaProps) {
    if (items.length === 0) {
        return (
            <div className="container">
                <h1>Mi reserva</h1>
                <p>Todavía no has seleccionado servicios.</p>
                <BotonEnlace ruta="/servicios" texto="Ver servicios" color="success" />
            </div>
        );
    }

    return (
        <div className="container">
            <h1>Mi reserva</h1>

            <TablaReserva items={items} alQuitar={alQuitar} alCambiarCantidad={alCambiarCantidad} />

            <p className="h5">Total: {formatearPrecio(calcularTotal(items))}</p>
            <p className="text-muted small">Máximo 10 unidades por servicio. Para pagar debes iniciar sesión como paciente.</p>

            <BotonEnlace ruta="/pago" texto="Ir a pagar" color="success" />
            <Boton
                texto="Vaciar"
                color="secondary"
                alHacerClick={() => {
                    if (confirm("¿Seguro que deseas vaciar tu reserva?")) {
                        alVaciar();
                    }
                }}
            />
        </div>
    );
}

export default Reserva;
