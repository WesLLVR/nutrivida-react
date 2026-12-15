import { useState } from "react";
import CampoFormulario from "../moleculas/CampoFormulario";
import CampoSelect from "../moleculas/CampoSelect";
import { correoValido, hayErrores } from "../../validaciones/validaciones";
import type { Errores } from "../../validaciones/validaciones";
import { nombraDias } from "../../datos/citas";
import type { DatosNutricionista, Nutricionista } from "../../api/catalogo";

interface FormularioNutricionistaProps {
    nutricionistaEditar: Nutricionista | null;
    alGuardar: (datos: DatosNutricionista) => Promise<void>;
    alCancelar: () => void;
}

const horasDelDia = ["07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00",
    "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"];

function FormularioNutricionista({ nutricionistaEditar, alGuardar, alCancelar }: FormularioNutricionistaProps) {
    const esNuevo = nutricionistaEditar === null;

    const [codigo, setCodigo] = useState(nutricionistaEditar ? nutricionistaEditar.codigo : "");
    const [nombre, setNombre] = useState(nutricionistaEditar ? nutricionistaEditar.nombre : "");
    const [especialidad, setEspecialidad] = useState(nutricionistaEditar ? nutricionistaEditar.especialidad : "");
    const [diasAtencion, setDiasAtencion] = useState(nutricionistaEditar ? nutricionistaEditar.diasAtencion : "");
    const [inicio, setInicio] = useState(nutricionistaEditar ? nutricionistaEditar.horario.substring(0, 5) : "");
    const [termino, setTermino] = useState(nutricionistaEditar ? nutricionistaEditar.horario.substring(8) : "");
    const [correo, setCorreo] = useState(nutricionistaEditar ? nutricionistaEditar.correo : "");
    const [errores, setErrores] = useState<Errores>({});
    const [enviando, setEnviando] = useState(false);

    const validar = (): Errores => {
        const nuevos: Errores = {};

        if (codigo.trim() === "") {
            nuevos.codigo = "El código es obligatorio";
        }
        if (nombre.trim() === "") {
            nuevos.nombre = "El nombre es obligatorio";
        }
        if (especialidad.trim() === "") {
            nuevos.especialidad = "La especialidad es obligatoria";
        }
        if (diasAtencion.trim() === "") {
            nuevos.dias = "Indique los días de atención";
        } else if (!nombraDias(diasAtencion)) {
            nuevos.dias = "Debe nombrar días de la semana, por ejemplo: Lunes a viernes";
        }
        if (inicio === "") {
            nuevos.inicio = "Seleccione la hora de inicio";
        }
        if (termino === "") {
            nuevos.termino = "Seleccione la hora de término";
        } else if (inicio !== "" && inicio >= termino) {
            nuevos.termino = "La hora de inicio debe ser anterior a la hora de término";
        }
        if (!correoValido(correo)) {
            nuevos.correo = "Ingrese un correo válido";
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
            codigo: codigo.trim().toUpperCase(),
            nombre: nombre.trim(),
            especialidad: especialidad.trim(),
            diasAtencion: diasAtencion.trim(),
            horario: inicio + " a " + termino,
            correo: correo.trim()
        });
        setEnviando(false);
    };

    return (
        <form onSubmit={manejarEnvio} noValidate>
            <h2 className="h5">{esNuevo ? "Nuevo nutricionista" : "Editar nutricionista"}</h2>

            <CampoFormulario etiqueta="Código" tipo="text" nombre="codigo" valor={codigo} alCambiar={setCodigo} ejemplo="Ej: NU005" maximo={10} error={errores.codigo} />
            <CampoFormulario etiqueta="Nombre" tipo="text" nombre="nombre" valor={nombre} alCambiar={setNombre} ejemplo="Ej: Carolina Muñoz" maximo={100} error={errores.nombre} />
            <CampoFormulario etiqueta="Especialidad" tipo="text" nombre="especialidad" valor={especialidad} alCambiar={setEspecialidad} maximo={100} error={errores.especialidad}
                sugerencias={["Nutrición clínica", "Nutrición deportiva", "Nutrición infantil", "Nutrición vegetariana"]} />
            <CampoFormulario etiqueta="Días de atención" tipo="text" nombre="dias" valor={diasAtencion} alCambiar={setDiasAtencion} maximo={100} error={errores.dias}
                sugerencias={["Lunes a viernes", "Lunes a sábado", "Martes a sábado", "Lunes, miércoles y viernes"]} />

            <div className="row">
                <div className="col-6">
                    <CampoSelect etiqueta="Desde" nombre="inicio" valor={inicio} opciones={horasDelDia} alCambiar={setInicio} error={errores.inicio} />
                </div>
                <div className="col-6">
                    <CampoSelect etiqueta="Hasta" nombre="termino" valor={termino} opciones={horasDelDia} alCambiar={setTermino} error={errores.termino} />
                </div>
            </div>

            <CampoFormulario etiqueta="Correo" tipo="email" nombre="correo" valor={correo} alCambiar={setCorreo} maximo={100} error={errores.correo} />
            <p className="small text-muted">Debe ser el mismo correo de su usuario con rol NUTRICIONISTA, así el sistema sabe cuál es su agenda.</p>

            <button type="submit" className="btn btn-success me-2" disabled={enviando}>
                {enviando ? "Guardando..." : "Guardar"}
            </button>

            <button type="button" className="btn btn-secondary" onClick={alCancelar}>
                Cancelar
            </button>
        </form>
    );
}

export default FormularioNutricionista;
