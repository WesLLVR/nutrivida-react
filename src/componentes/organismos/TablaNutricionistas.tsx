import Boton from "../atomos/Boton";
import type { Nutricionista } from "../../api/catalogo";

interface TablaProps {
    nutricionistas: Nutricionista[];
    alEditar: (nutricionista: Nutricionista) => void;
    alEliminar: (id: number) => void;
}

function TablaNutricionistas({ nutricionistas, alEditar, alEliminar }: TablaProps) {
    return (
        <div className="table-responsive">
            <table className="table table-bordered align-middle">
                <thead>
                    <tr>
                        <th>Código</th>
                        <th>Nombre</th>
                        <th>Especialidad</th>
                        <th>Atención</th>
                        <th>Correo</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {nutricionistas.map(nutricionista => (
                        <tr key={nutricionista.id}>
                            <td>{nutricionista.codigo}</td>
                            <td>{nutricionista.nombre}</td>
                            <td>{nutricionista.especialidad}</td>
                            <td>{nutricionista.diasAtencion}, {nutricionista.horario}</td>
                            <td>{nutricionista.correo}</td>
                            <td className="text-nowrap">
                                <Boton texto="Editar" color="outline-primary" alHacerClick={() => alEditar(nutricionista)} />
                                <Boton texto="Eliminar" color="outline-danger" alHacerClick={() => alEliminar(nutricionista.id)} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TablaNutricionistas;
