import { useState } from "react";
import CampoFormulario from "../moleculas/CampoFormulario";
import CampoSelect from "../moleculas/CampoSelect";
import { correoValido, hayErrores, runSinPuntos, runValido, soloLetras, sugerenciasCorreo } from "../../validaciones/validaciones";
import type { Errores } from "../../validaciones/validaciones";
import { regiones, obtenerComunas, roles } from "../../datos/usuarios";
import type { DatosUsuario, Usuario } from "../../api/usuarios";

interface FormularioUsuarioProps {
    usuarioEditar: Usuario | null;
    alGuardar: (datos: DatosUsuario) => Promise<void>;
    alCancelar: () => void;
}

function FormularioUsuario({ usuarioEditar, alGuardar, alCancelar }: FormularioUsuarioProps) {
    const esNuevo = usuarioEditar === null;

    const [run, setRun] = useState(usuarioEditar ? usuarioEditar.run : "");
    const [nombre, setNombre] = useState(usuarioEditar ? usuarioEditar.nombre : "");
    const [apellidos, setApellidos] = useState(usuarioEditar ? usuarioEditar.apellidos : "");
    const [correo, setCorreo] = useState(usuarioEditar ? usuarioEditar.correo : "");
    const [region, setRegion] = useState(usuarioEditar ? usuarioEditar.comuna.region.nombre : "");
    const [comuna, setComuna] = useState(usuarioEditar ? usuarioEditar.comuna.nombre : "");
    const [direccion, setDireccion] = useState(usuarioEditar ? usuarioEditar.direccion : "");
    const [rol, setRol] = useState(usuarioEditar ? usuarioEditar.rol.nombre : "");
    const [clave, setClave] = useState("");
    const [errores, setErrores] = useState<Errores>({});
    const [enviando, setEnviando] = useState(false);

    const validar = (): Errores => {
        const nuevos: Errores = {};

        if (!runSinPuntos(run) || !runValido(run)) {
            nuevos.run = "El RUN no es válido. Escríbalo sin puntos ni guion, ejemplo: 190876543";
        }
        if (nombre.trim() === "") {
            nuevos.nombre = "El nombre es obligatorio";
        } else if (!soloLetras(nombre)) {
            nuevos.nombre = "El nombre solo puede tener letras";
        }
        if (apellidos.trim() === "") {
            nuevos.apellidos = "Los apellidos son obligatorios";
        } else if (!soloLetras(apellidos)) {
            nuevos.apellidos = "Los apellidos solo pueden tener letras";
        }
        if (!correoValido(correo)) {
            nuevos.correo = "Ingrese un correo válido";
        }
        if (region === "") {
            nuevos.region = "Seleccione una región";
        }
        if (comuna === "") {
            nuevos.comuna = "Seleccione una comuna";
        }
        if (direccion.trim() === "") {
            nuevos.direccion = "La dirección es obligatoria";
        }
        if (rol === "") {
            nuevos.rol = "Seleccione el rol del usuario";
        }
        if (esNuevo && (clave.length < 4 || clave.length > 10)) {
            nuevos.clave = "La contraseña debe tener entre 4 y 10 caracteres";
        }
        if (!esNuevo && clave !== "" && (clave.length < 4 || clave.length > 10)) {
            nuevos.clave = "La nueva contraseña debe tener entre 4 y 10 caracteres";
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
            run: run.trim().toUpperCase(),
            nombre: nombre.trim(),
            apellidos: apellidos.trim(),
            correo: correo.trim(),
            clave: clave,
            telefono: usuarioEditar ? usuarioEditar.telefono : "",
            comuna: comuna,
            direccion: direccion.trim(),
            rol: rol
        });
        setEnviando(false);
    };

    return (
        <form onSubmit={manejarEnvio} noValidate>
            <h2 className="h5">{esNuevo ? "Nuevo usuario" : "Editar usuario"}</h2>

            <CampoFormulario etiqueta="RUN" tipo="text" nombre="run" valor={run} alCambiar={setRun} ejemplo="Ej: 190876543" maximo={9} error={errores.run} />
            <CampoFormulario etiqueta="Nombre" tipo="text" nombre="nombre" valor={nombre} alCambiar={setNombre} maximo={50} error={errores.nombre} />
            <CampoFormulario etiqueta="Apellidos" tipo="text" nombre="apellidos" valor={apellidos} alCambiar={setApellidos} maximo={80} error={errores.apellidos} />
            <CampoFormulario etiqueta="Correo" tipo="email" nombre="correo" valor={correo} alCambiar={setCorreo} maximo={100} error={errores.correo} sugerencias={sugerenciasCorreo(correo)} />
            <CampoSelect
                etiqueta="Región"
                nombre="region"
                valor={region}
                opciones={regiones.map(r => r.nombre)}
                alCambiar={(valor) => { setRegion(valor); setComuna(""); }}
                error={errores.region}
            />
            <CampoSelect etiqueta="Comuna" nombre="comuna" valor={comuna} opciones={obtenerComunas(region)} alCambiar={setComuna} error={errores.comuna} />
            <CampoFormulario etiqueta="Dirección" tipo="text" nombre="direccion" valor={direccion} alCambiar={setDireccion} maximo={150} error={errores.direccion} />
            <CampoSelect etiqueta="Rol" nombre="rol" valor={rol} opciones={roles} alCambiar={setRol} error={errores.rol} />
            <CampoFormulario
                etiqueta={esNuevo ? "Contraseña" : "Nueva contraseña (opcional)"}
                tipo="password"
                nombre="clave"
                valor={clave}
                alCambiar={setClave}
                autocompletar="new-password"
                maximo={10}
                ayuda={esNuevo ? "Entre 4 y 10 caracteres" : "Déjela vacía para mantener la actual"}
                error={errores.clave}
            />

            <button type="submit" className="btn btn-success me-2" disabled={enviando}>
                {enviando ? "Guardando..." : "Guardar"}
            </button>

            <button type="button" className="btn btn-secondary" onClick={alCancelar}>
                Cancelar
            </button>
        </form>
    );
}

export default FormularioUsuario;
