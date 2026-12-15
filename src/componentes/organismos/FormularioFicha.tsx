import { useState } from "react";
import CampoFormulario from "../moleculas/CampoFormulario";
import CampoSelect from "../moleculas/CampoSelect";
import CampoArea from "../moleculas/CampoArea";
import { hayErrores } from "../../validaciones/validaciones";
import type { Errores } from "../../validaciones/validaciones";
import { fechaDeHoy } from "../../datos/citas";
import type { DatosFicha, Ficha } from "../../api/fichas";

interface FormularioFichaProps {
    pacientes: { id: number; nombre: string }[];
    fichaEditar: Ficha | null;
    alGuardar: (datos: DatosFicha) => Promise<void>;
    alCancelar: () => void;
}

function FormularioFicha({ pacientes, fichaEditar, alGuardar, alCancelar }: FormularioFichaProps) {
    const esNueva = fichaEditar === null;

    const [paciente, setPaciente] = useState(fichaEditar ? fichaEditar.paciente : "");
    const [fecha, setFecha] = useState(fichaEditar ? fichaEditar.fecha : fechaDeHoy());
    const [peso, setPeso] = useState(fichaEditar ? String(fichaEditar.peso) : "");
    const [talla, setTalla] = useState(fichaEditar ? String(fichaEditar.talla) : "");
    const [cintura, setCintura] = useState(fichaEditar && fichaEditar.cintura !== null ? String(fichaEditar.cintura) : "");
    const [observaciones, setObservaciones] = useState(fichaEditar ? fichaEditar.observaciones : "");
    const [plan, setPlan] = useState(fichaEditar ? fichaEditar.planAlimenticio : "");
    const [errores, setErrores] = useState<Errores>({});
    const [enviando, setEnviando] = useState(false);

    const elegido = pacientes.find(p => p.nombre === paciente);

    const validar = (): Errores => {
        const nuevos: Errores = {};

        if (esNueva && elegido === undefined) {
            nuevos.paciente = "Seleccione un paciente";
        }
        if (fecha === "") {
            nuevos.fecha = "Seleccione la fecha de la medición";
        } else if (fecha > fechaDeHoy()) {
            nuevos.fecha = "La fecha de la ficha no puede ser futura";
        }
        if (peso.trim() === "" || isNaN(Number(peso)) || Number(peso) < 2 || Number(peso) > 300) {
            nuevos.peso = "Entre 2 y 300 kg";
        }
        if (talla.trim() === "" || isNaN(Number(talla)) || Number(talla) < 0.4 || Number(talla) > 2.5) {
            nuevos.talla = "En metros, entre 0.40 y 2.50";
        }
        if (cintura !== "" && (isNaN(Number(cintura)) || Number(cintura) < 30 || Number(cintura) > 250)) {
            nuevos.cintura = "Entre 30 y 250 cm";
        }
        if (plan.trim() === "") {
            nuevos.plan = "Escriba el plan alimenticio";
        }

        return nuevos;
    };

    const manejarEnvio = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const nuevos = validar();
        setErrores(nuevos);

        if (hayErrores(nuevos)) {
            return;
        }

        setEnviando(true);
        await alGuardar({
            pacienteId: elegido ? elegido.id : fichaEditar!.pacienteId,
            fecha: fecha,
            peso: Number(peso),
            talla: Number(talla),
            cintura: cintura === "" ? null : Number(cintura),
            observaciones: observaciones.trim(),
            planAlimenticio: plan.trim()
        });
        setEnviando(false);
    };

    return (
        <form onSubmit={manejarEnvio} noValidate>
            <h2 className="h5">{esNueva ? "Nueva medición" : "Editar medición"}</h2>

            {esNueva ? (
                <CampoSelect etiqueta="Paciente" nombre="paciente" valor={paciente} opciones={pacientes.map(p => p.nombre)} alCambiar={setPaciente} error={errores.paciente} />
            ) : (
                <p>Paciente: <strong>{paciente}</strong></p>
            )}

            <CampoFormulario etiqueta="Fecha" tipo="date" nombre="fecha" valor={fecha} alCambiar={setFecha} tope={fechaDeHoy()} error={errores.fecha} />

            <div className="row">
                <div className="col-4">
                    <CampoFormulario etiqueta="Peso (kg)" tipo="number" nombre="peso" valor={peso} alCambiar={setPeso} ejemplo="70.5" error={errores.peso} />
                </div>
                <div className="col-4">
                    <CampoFormulario etiqueta="Talla (m)" tipo="number" nombre="talla" valor={talla} alCambiar={setTalla} ejemplo="1.70" error={errores.talla} />
                </div>
                <div className="col-4">
                    <CampoFormulario etiqueta="Cintura (cm)" tipo="number" nombre="cintura" valor={cintura} alCambiar={setCintura} ejemplo="Opcional" error={errores.cintura} />
                </div>
            </div>

            <CampoArea etiqueta="Observaciones" nombre="observaciones" valor={observaciones} alCambiar={setObservaciones} maximo={500} />
            <CampoArea etiqueta="Plan alimenticio" nombre="plan" valor={plan} alCambiar={setPlan} maximo={1000} error={errores.plan} />

            <button type="submit" className="btn btn-success me-2" disabled={enviando}>
                {enviando ? "Guardando..." : "Guardar"}
            </button>

            <button type="button" className="btn btn-secondary" onClick={alCancelar}>
                Cancelar
            </button>
        </form>
    );
}

export default FormularioFicha;
