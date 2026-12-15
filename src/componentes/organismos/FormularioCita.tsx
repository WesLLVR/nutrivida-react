import { useEffect, useState } from "react";
import CampoFormulario from "../moleculas/CampoFormulario";
import CampoSelect from "../moleculas/CampoSelect";
import CampoArea from "../moleculas/CampoArea";
import { atiendeEseDia, fechaDeHoy, fechaMaxima, horasAtencion, horasDeAtencion, horasQueNoPasaron } from "../../datos/citas";
import { hayErrores } from "../../validaciones/validaciones";
import type { Errores } from "../../validaciones/validaciones";
import type { Nutricionista } from "../../api/catalogo";
import { listarHorasOcupadas } from "../../api/citas";
import type { Cita, DatosCita } from "../../api/citas";

interface FormularioCitaProps {
    nutricionistas: Nutricionista[];
    citaReprogramar: Cita | null;
    alEnviar: (datos: DatosCita) => Promise<void>;
    alCancelar: () => void;
}

function FormularioCita({ nutricionistas, citaReprogramar, alEnviar, alCancelar }: FormularioCitaProps) {
    const esNueva = citaReprogramar === null;

    const [nutricionista, setNutricionista] = useState(citaReprogramar ? citaReprogramar.nutricionista : "");
    const [fecha, setFecha] = useState(citaReprogramar ? citaReprogramar.fecha : "");
    const [hora, setHora] = useState("");
    const [motivo, setMotivo] = useState(citaReprogramar ? citaReprogramar.motivo : "");
    const [ocupadas, setOcupadas] = useState<string[]>([]);
    const [errores, setErrores] = useState<Errores>({});
    const [enviando, setEnviando] = useState(false);

    const seleccionado = nutricionistas.find(n => n.nombre === nutricionista);
    const idNutricionista = seleccionado ? seleccionado.id : 0;

    const diaNoAtendido = seleccionado !== undefined && fecha !== "" && !atiendeEseDia(seleccionado.diasAtencion, fecha);

    const horasDelNutricionista = seleccionado ? horasDeAtencion(seleccionado.horario) : horasAtencion;
    const horasLibres = horasDelNutricionista.filter(h => !ocupadas.includes(h));
    const horas = diaNoAtendido ? [] : horasQueNoPasaron(horasLibres, fecha, new Date());

    useEffect(() => {
        if (idNutricionista === 0 || fecha === "") {
            return;
        }
        listarHorasOcupadas(idNutricionista, fecha).then(lista => setOcupadas(lista)).catch(() => setOcupadas([]));
    }, [idNutricionista, fecha]);

    const cambiarNutricionista = (valor: string) => {
        setNutricionista(valor);
        setHora("");
        setOcupadas([]);
    };

    const cambiarFecha = (valor: string) => {
        setFecha(valor);
        setHora("");
        setOcupadas([]);
    };

    const validar = (): Errores => {
        const nuevos: Errores = {};

        if (seleccionado === undefined) {
            nuevos.nutricionista = "Seleccione un nutricionista";
        }

        if (fecha === "") {
            nuevos.fecha = "Seleccione la fecha";
        } else if (fecha < fechaDeHoy()) {
            nuevos.fecha = "La fecha no puede ser anterior a hoy";
        } else if (fecha > fechaMaxima()) {
            nuevos.fecha = "Solo se pueden pedir citas hasta 90 días hacia adelante";
        } else if (diaNoAtendido) {
            nuevos.fecha = "Ese día no atiende. Atiende: " + seleccionado!.diasAtencion;
        }

        if (hora === "") {
            nuevos.hora = "Seleccione la hora";
        }

        if (motivo.trim() === "") {
            nuevos.motivo = "Indique el motivo de la consulta";
        } else if (motivo.length > 300) {
            nuevos.motivo = "El motivo no puede tener más de 300 caracteres";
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
        await alEnviar({
            nutricionistaId: seleccionado!.id,
            fecha: fecha,
            hora: hora,
            motivo: motivo.trim()
        });
        setEnviando(false);
    };

    let ayudaHora = "Primero elija nutricionista y fecha";
    if (seleccionado && fecha !== "") {
        ayudaHora = horas.length === 0 ? "No quedan horas disponibles ese día, pruebe otra fecha" : "Solo se muestran las horas libres";
    }

    return (
        <form onSubmit={manejarEnvio} noValidate>
            <h2 className="h5">{esNueva ? "Solicitar cita" : "Reprogramar cita"}</h2>

            {esNueva ? (
                <CampoSelect
                    etiqueta="Nutricionista"
                    nombre="nutricionista"
                    valor={nutricionista}
                    opciones={nutricionistas.map(n => n.nombre)}
                    alCambiar={cambiarNutricionista}
                    error={errores.nutricionista}
                />
            ) : (
                <p>Nutricionista: <strong>{nutricionista}</strong></p>
            )}

            {seleccionado && (
                <p className="small text-muted">
                    {seleccionado.especialidad}. Atiende {seleccionado.diasAtencion.toLowerCase()} de {seleccionado.horario}.
                </p>
            )}

            <CampoFormulario
                etiqueta="Fecha"
                tipo="date"
                nombre="fecha"
                valor={fecha}
                alCambiar={cambiarFecha}
                minimo={fechaDeHoy()}
                tope={fechaMaxima()}
                error={diaNoAtendido && !errores.fecha ? "Ese día no atiende. Atiende: " + seleccionado!.diasAtencion : errores.fecha}
            />

            <CampoSelect
                etiqueta="Hora"
                nombre="hora"
                valor={hora}
                opciones={horas}
                alCambiar={setHora}
                ayuda={ayudaHora}
                error={errores.hora}
            />

            {esNueva && (
                <CampoArea
                    etiqueta="Motivo de la consulta"
                    nombre="motivo"
                    valor={motivo}
                    alCambiar={setMotivo}
                    ejemplo="Ej: Quiero bajar de peso y ordenar mis comidas"
                    maximo={300}
                    error={errores.motivo}
                />
            )}

            <button type="submit" className="btn btn-success me-2" disabled={enviando}>
                {enviando ? "Enviando..." : esNueva ? "Solicitar" : "Guardar cambio"}
            </button>

            {!esNueva && (
                <button type="button" className="btn btn-secondary" onClick={alCancelar}>
                    Cancelar
                </button>
            )}
        </form>
    );
}

export default FormularioCita;
