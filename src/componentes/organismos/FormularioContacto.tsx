import { useState } from "react";
import CampoFormulario from "../moleculas/CampoFormulario";
import CampoArea from "../moleculas/CampoArea";
import MensajeError from "../atomos/MensajeError";
import { correoValido, hayErrores, soloLetras, sugerenciasCorreo } from "../../validaciones/validaciones";
import type { Errores } from "../../validaciones/validaciones";
import { enviarMensaje } from "../../api/contactos";
import { leerSesion } from "../../datos/sesion";

function nombreDeSesion(): string {
    const sesion = leerSesion();
    return sesion === null ? "" : sesion.nombre + " " + sesion.apellidos;
}

function correoDeSesion(): string {
    const sesion = leerSesion();
    return sesion === null ? "" : sesion.correo;
}

function FormularioContacto() {
    const [nombre, setNombre] = useState(nombreDeSesion);
    const [correo, setCorreo] = useState(correoDeSesion);
    const [mensaje, setMensaje] = useState("");

    const [errores, setErrores] = useState<Errores>({});
    const [error, setError] = useState("");
    const [enviando, setEnviando] = useState(false);

    const validar = (): Errores => {
        const nuevos: Errores = {};

        if (nombre.trim() === "") {
            nuevos.nombre = "Debe ingresar su nombre";
        } else if (!soloLetras(nombre)) {
            nuevos.nombre = "El nombre solo puede tener letras";
        }

        if (correo.trim() === "") {
            nuevos.correo = "Debe ingresar su correo";
        } else if (!correoValido(correo)) {
            nuevos.correo = "Ingrese un correo válido, por ejemplo nombre@gmail.com";
        }

        if (mensaje.trim() === "") {
            nuevos.mensaje = "Debe ingresar un mensaje";
        } else if (mensaje.trim().length < 10) {
            nuevos.mensaje = "El mensaje debe tener al menos 10 caracteres";
        }

        return nuevos;
    };

    const manejarEnvio = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const nuevos = validar();
        setErrores(nuevos);
        setError("");

        if (hayErrores(nuevos)) {
            return;
        }

        setEnviando(true);
        try {
            await enviarMensaje(nombre.trim(), correo.trim(), mensaje.trim());
            alert("Gracias " + nombre.trim() + ", recibimos tu mensaje");
            setMensaje("");
        } catch (err) {
            setError((err as Error).message);
        }
        setEnviando(false);
    };

    return (
        <form onSubmit={manejarEnvio} noValidate>

            <CampoFormulario
                etiqueta="Nombre"
                tipo="text"
                nombre="nombre"
                valor={nombre}
                alCambiar={setNombre}
                autocompletar="name"
                ejemplo="Ej: Juan Pérez"
                maximo={100}
                error={errores.nombre}
            />

            <CampoFormulario
                etiqueta="Correo electrónico"
                tipo="email"
                nombre="correo"
                valor={correo}
                alCambiar={setCorreo}
                autocompletar="email"
                ejemplo="Ej: juan@gmail.com"
                maximo={100}
                error={errores.correo}
                sugerencias={sugerenciasCorreo(correo)}
            />

            <CampoArea
                etiqueta="Mensaje"
                nombre="mensaje"
                valor={mensaje}
                alCambiar={setMensaje}
                ejemplo="Escribe tu consulta"
                maximo={500}
                error={errores.mensaje}
            />

            <MensajeError mensaje={error} />

            <button type="submit" className="btn btn-success" disabled={enviando}>
                {enviando ? "Enviando..." : "Enviar mensaje"}
            </button>
        </form>
    );
}

export default FormularioContacto;
