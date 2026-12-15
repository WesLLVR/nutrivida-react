import { useState } from "react";
import CampoFormulario from "../moleculas/CampoFormulario";
import CampoSelect from "../moleculas/CampoSelect";
import { hayErrores } from "../../validaciones/validaciones";
import type { Errores } from "../../validaciones/validaciones";
import { imagenPorTipo, tiposServicio } from "../../datos/servicios";
import type { Servicio } from "../../datos/servicios";
import type { DatosServicio } from "../../api/catalogo";

interface FormularioServicioProps {
    servicioEditar: Servicio | null;
    alGuardar: (datos: DatosServicio) => Promise<void>;
    alCancelar: () => void;
}

function FormularioServicio({ servicioEditar, alGuardar, alCancelar }: FormularioServicioProps) {
    const esNuevo = servicioEditar === null;

    const [codigo, setCodigo] = useState(servicioEditar ? servicioEditar.codigo : "");
    const [nombre, setNombre] = useState(servicioEditar ? servicioEditar.nombre : "");
    const [tipo, setTipo] = useState(servicioEditar ? servicioEditar.tipo.nombre : "");
    const [duracion, setDuracion] = useState(servicioEditar ? servicioEditar.duracion : "");
    const [modalidad, setModalidad] = useState(servicioEditar ? servicioEditar.modalidad : "");
    const [precio, setPrecio] = useState(servicioEditar ? String(servicioEditar.precio) : "");
    const [descripcion, setDescripcion] = useState(servicioEditar ? servicioEditar.descripcion : "");
    const [errores, setErrores] = useState<Errores>({});
    const [enviando, setEnviando] = useState(false);

    const validar = (): Errores => {
        const nuevos: Errores = {};

        if (codigo.trim() === "") {
            nuevos.codigo = "El código es obligatorio";
        } else if (!/^[A-Za-z]{2,3}[0-9]{3}$/.test(codigo.trim())) {
            nuevos.codigo = "El código debe tener 2 o 3 letras y 3 números. Ejemplo: CN001";
        }
        if (nombre.trim() === "") {
            nuevos.nombre = "El nombre es obligatorio";
        }
        if (tipo === "") {
            nuevos.tipo = "Seleccione el tipo de servicio";
        }
        if (duracion.trim() === "") {
            nuevos.duracion = "La duración es obligatoria";
        }
        if (modalidad === "") {
            nuevos.modalidad = "Seleccione la modalidad";
        }
        if (precio.trim() === "" || isNaN(Number(precio)) || Number(precio) <= 0) {
            nuevos.precio = "El precio debe ser un número mayor que cero";
        } else if (!Number.isInteger(Number(precio))) {
            nuevos.precio = "El precio debe ser un número entero, sin decimales";
        }
        if (descripcion.trim() === "") {
            nuevos.descripcion = "La descripción es obligatoria";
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
            tipo: { nombre: tipo },
            duracion: duracion.trim(),
            modalidad: modalidad,
            precio: Number(precio),
            descripcion: descripcion.trim(),
            imagen: servicioEditar && servicioEditar.imagen ? servicioEditar.imagen : imagenPorTipo(tipo),
            destacado: servicioEditar ? servicioEditar.destacado : false
        });
        setEnviando(false);
    };

    return (
        <form onSubmit={manejarEnvio} noValidate>
            <h2 className="h5">{esNuevo ? "Nuevo servicio" : "Editar servicio"}</h2>

            {esNuevo ? (
                <CampoFormulario etiqueta="Código" tipo="text" nombre="codigo" valor={codigo} alCambiar={setCodigo} ejemplo="Ej: CN006" maximo={6} error={errores.codigo} />
            ) : (
                <p>Código: <strong>{codigo}</strong></p>
            )}

            <CampoFormulario etiqueta="Nombre" tipo="text" nombre="nombre" valor={nombre} alCambiar={setNombre} maximo={100} error={errores.nombre} />
            <CampoSelect etiqueta="Tipo" nombre="tipo" valor={tipo} opciones={tiposServicio} alCambiar={setTipo} error={errores.tipo} />
            <CampoFormulario etiqueta="Duración" tipo="text" nombre="duracion" valor={duracion} alCambiar={setDuracion} maximo={50} error={errores.duracion}
                sugerencias={["30 minutos", "45 minutos", "60 minutos", "90 minutos", "1 mes", "3 meses"]} />
            <CampoSelect etiqueta="Modalidad" nombre="modalidad" valor={modalidad} opciones={["Presencial", "Grupal", "Online"]} alCambiar={setModalidad} error={errores.modalidad} />
            <CampoFormulario etiqueta="Precio" tipo="number" nombre="precio" valor={precio} alCambiar={setPrecio} ejemplo="Ej: 25000" ayuda="En pesos chilenos, sin puntos" error={errores.precio} />
            <CampoFormulario etiqueta="Descripción" tipo="text" nombre="descripcion" valor={descripcion} alCambiar={setDescripcion} maximo={500} error={errores.descripcion} />

            <button type="submit" className="btn btn-success me-2" disabled={enviando}>
                {enviando ? "Guardando..." : "Guardar"}
            </button>

            <button type="button" className="btn btn-secondary" onClick={alCancelar}>
                Cancelar
            </button>
        </form>
    );
}

export default FormularioServicio;
