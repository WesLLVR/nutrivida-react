import Boton from "../atomos/Boton";
import { formatearPrecio } from "../../datos/servicios";
import { MAXIMO_POR_SERVICIO } from "../../datos/reserva";
import type { ItemReserva } from "../../datos/reserva";

interface TablaProps {
    items: ItemReserva[];
    alQuitar: (codigo: string) => void;
    alCambiarCantidad: (codigo: string, cantidad: number) => void;
}

function TablaReserva({ items, alQuitar, alCambiarCantidad }: TablaProps) {
    return (
        <div className="table-responsive">
            <table className="table align-middle">
                <thead>
                    <tr>
                        <th>Servicio</th>
                        <th>Valor</th>
                        <th>Cantidad</th>
                        <th>Subtotal</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {items.map(item => (
                        <tr key={item.codigo}>
                            <td>{item.nombre}</td>
                            <td>{formatearPrecio(item.precio)}</td>
                            <td>
                                <div className="btn-group btn-group-sm" role="group" aria-label={"Cantidad de " + item.nombre}>
                                    <button type="button" className="btn btn-outline-secondary" disabled={item.cantidad <= 1}
                                        onClick={() => alCambiarCantidad(item.codigo, item.cantidad - 1)}>-</button>
                                    <span className="btn btn-light disabled">{item.cantidad}</span>
                                    <button type="button" className="btn btn-outline-secondary" disabled={item.cantidad >= MAXIMO_POR_SERVICIO}
                                        onClick={() => alCambiarCantidad(item.codigo, item.cantidad + 1)}>+</button>
                                </div>
                            </td>
                            <td>{formatearPrecio(item.precio * item.cantidad)}</td>
                            <td>
                                <Boton
                                    texto="Quitar"
                                    color="outline-danger"
                                    alHacerClick={() => alQuitar(item.codigo)}
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TablaReserva;
