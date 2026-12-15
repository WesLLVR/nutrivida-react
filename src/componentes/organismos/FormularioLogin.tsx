import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CampoFormulario from "../moleculas/CampoFormulario";
import MensajeError from "../atomos/MensajeError";
import { correoValido, hayErrores, sugerenciasCorreo } from "../../validaciones/validaciones";
import type { Errores } from "../../validaciones/validaciones";
import { iniciarSesion } from "../../api/usuarios";
import { rutaInicio } from "../../datos/sesion";
import type { Sesion } from "../../datos/sesion";

interface FormularioLoginProps {
    alIniciar: (sesion: Sesion) => void;
    desde: string;
}

function FormularioLogin({ alIniciar, desde }: FormularioLoginProps) {
    const [correo, setCorreo] = useState("");
    const [clave, setClave] = useState("");
    const [errores, setErrores] = useState<Errores>({});
    const [error, setError] = useState("");
    const [enviando, setEnviando] = useState(false);

    const navegar = useNavigate();

    const validar = (): Errores => {
        const nuevos: Errores = {};

        if (correo.trim() === "") {
            nuevos.correo = "Debe ingresar su correo";
        } else if (!correoValido(correo)) {
            nuevos.correo = "Ingrese un correo válido, por ejemplo nombre@gmail.com";
        }

        if (clave === "") {
            nuevos.clave = "Debe ingresar su contraseña";
        } else if (clave.length < 4 || clave.length > 10) {
            nuevos.clave = "La contraseña debe tener entre 4 y 10 caracteres";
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
            const sesion = await iniciarSesion(correo.trim(), clave);
            alIniciar(sesion);
            navegar(desde !== "" ? desde : rutaInicio(sesion.rol));
        } catch (err) {
            setError((err as Error).message);
            setEnviando(false);
        }
    };

    return (
        <form onSubmit={manejarEnvio} noValidate>

            <CampoFormulario
                etiqueta="Correo electrónico"
                tipo="email"
                nombre="correo"
                valor={correo}
                alCambiar={setCorreo}
                autocompletar="email"
                ejemplo="Ej: juan@gmail.com"
                error={errores.correo}
                sugerencias={sugerenciasCorreo(correo)}
            />

            <CampoFormulario
                etiqueta="Contraseña"
                tipo="password"
                nombre="clave"
                valor={clave}
                alCambiar={setClave}
                autocompletar="current-password"
                maximo={10}
                error={errores.clave}
            />

            <MensajeError mensaje={error} />

            <button type="submit" className="btn btn-success" disabled={enviando}>
                {enviando ? "Ingresando..." : "Ingresar"}
            </button>
        </form>
    );
}

export default FormularioLogin;
