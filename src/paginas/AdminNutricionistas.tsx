import { useEffect, useState } from "react";
import TablaNutricionistas from "../componentes/organismos/TablaNutricionistas";
import FormularioNutricionista from "../componentes/organismos/FormularioNutricionista";
import Boton from "../componentes/atomos/Boton";
import BotonEnlace from "../componentes/atomos/BotonEnlace";
import MensajeError from "../componentes/atomos/MensajeError";
import {
    actualizarNutricionista,
    crearNutricionista,
    eliminarNutricionista,
    listarNutricionistas
} from "../api/catalogo";
import type { DatosNutricionista, Nutricionista } from "../api/catalogo";

function AdminNutricionistas() {
    const [nutricionistas, setNutricionistas] = useState<Nutricionista[]>([]);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [nutricionistaEditar, setNutricionistaEditar] = useState<Nutricionista | null>(null);
    const [error, setError] = useState("");
    const [recargar, setRecargar] = useState(0);

    useEffect(() => {
        listarNutricionistas().then(lista => setNutricionistas(lista)).catch(err => setError(err.message));
    }, [recargar]);

    const nuevo = () => {
        setNutricionistaEditar(null);
        setMostrarFormulario(true);
    };

    const editar = (nutricionista: Nutricionista) => {
        setNutricionistaEditar(nutricionista);
        setMostrarFormulario(true);
    };

    const guardar = async (datos: DatosNutricionista) => {
        try {
            if (nutricionistaEditar === null) {
                await crearNutricionista(datos);
            } else {
                await actualizarNutricionista(nutricionistaEditar.id, datos);
            }
            alert("Nutricionista guardado correctamente");
            setError("");
            setMostrarFormulario(false);
            setRecargar(recargar + 1);
        } catch (err) {
            setError((err as Error).message);
        }
    };

    const eliminar = async (id: number) => {
        if (!confirm("¿Seguro que desea eliminar este nutricionista? Sus citas y fichas quedarán sin nutricionista asociado.")) {
            return;
        }
        try {
            await eliminarNutricionista(id);
            setError("");
            setRecargar(recargar + 1);
        } catch (err) {
            setError((err as Error).message);
        }
    };

    return (
        <div className="container">

            <h1>Nutricionistas</h1>
            <p>Para que un nutricionista use su agenda y sus fichas, primero se crea su usuario con rol NUTRICIONISTA en Usuarios y luego se registra aquí con el mismo correo.</p>

            <div className="mb-3">
                <Boton texto="Nuevo nutricionista" color="success" alHacerClick={nuevo} />
                <BotonEnlace ruta="/admin" texto="Volver al panel" color="secondary" />
            </div>

            <MensajeError mensaje={error} />

            {mostrarFormulario && (
                <div className="row mb-4">
                    <div className="col-12 col-lg-6">
                        <div className="card p-3">
                            <FormularioNutricionista
                                key={nutricionistaEditar ? nutricionistaEditar.id : "nuevo"}
                                nutricionistaEditar={nutricionistaEditar}
                                alGuardar={guardar}
                                alCancelar={() => setMostrarFormulario(false)}
                            />
                        </div>
                    </div>
                </div>
            )}

            <TablaNutricionistas nutricionistas={nutricionistas} alEditar={editar} alEliminar={eliminar} />

        </div>
    );
}

export default AdminNutricionistas;
