import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CampoFormulario from "../moleculas/CampoFormulario";
import CampoSelect from "../moleculas/CampoSelect";
import MensajeError from "../atomos/MensajeError";
import { correoValido, hayErrores, runSinPuntos, runValido, soloLetras, sugerenciasCorreo, telefonoValido } from "../../validaciones/validaciones";
import type { Errores } from "../../validaciones/validaciones";
import { regiones, obtenerComunas } from "../../datos/usuarios";
import { iniciarSesion, registrarPaciente } from "../../api/usuarios";
import type { Sesion } from "../../datos/sesion";

interface FormularioRegistroProps {
    alIniciar: (sesion: Sesion) => void;
    desde: string;
}

function FormularioRegistro({ alIniciar, desde }: FormularioRegistroProps) {
    const [run, setRun] = useState("");
    const [nombre, setNombre] = useState("");
    const [apellidos, setApellidos] = useState("");
    const [correo, setCorreo] = useState("");
    const [telefono, setTelefono] = useState("");
    const [clave, setClave] = useState("");
    const [repetirClave, setRepetirClave] = useState("");
    const [region, setRegion] = useState("");
    const [comuna, setComuna] = useState("");
    const [direccion, setDireccion] = useState("");
    const [errores, setErrores] = useState<Errores>({});
    const [error, setError] = useState("");
    const [enviando, setEnviando] = useState(false);

    const navegar = useNavigate();

    const nombresRegiones = regiones.map(r => r.nombre);

    const cambiarRegion = (valor: string) => {
        setRegion(valor);
        setComuna("");
    };

    const validar = (): Errores => {
        const nuevos: Errores = {};

        if (run.trim() === "") {
            nuevos.run = "El RUN es obligatorio";
        } else if (!runSinPuntos(run)) {
            nuevos.run = "Escriba el RUN sin puntos ni guion. Ejemplo: 190876543";
        } else if (!runValido(run)) {
            nuevos.run = "El dígito verificador del RUN no es correcto";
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

        if (correo.trim() === "") {
            nuevos.correo = "El correo es obligatorio";
        } else if (!correoValido(correo)) {
            nuevos.correo = "Ingrese un correo válido, por ejemplo nombre@gmail.com";
        }

        if (telefono.trim() !== "" && !telefonoValido(telefono)) {
            nuevos.telefono = "El teléfono debe tener 9 dígitos y comenzar con 9";
        }

        if (clave.length < 4 || clave.length > 10) {
            nuevos.clave = "La contraseña debe tener entre 4 y 10 caracteres";
        }

        if (repetirClave !== clave) {
            nuevos.repetirClave = "Las contraseñas no coinciden";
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
            await registrarPaciente({
                run: run.trim().toUpperCase(),
                nombre: nombre.trim(),
                apellidos: apellidos.trim(),
                correo: correo.trim(),
                clave: clave,
                telefono: telefono.trim(),
                comuna: comuna,
                direccion: direccion.trim(),
                rol: "PACIENTE"
            });
            const sesion = await iniciarSesion(correo.trim(), clave);
            alIniciar(sesion);
            alert("Bienvenido(a) " + sesion.nombre + ", tu cuenta fue creada");
            navegar(desde !== "" ? desde : "/");
        } catch (err) {
            setError((err as Error).message);
            setEnviando(false);
        }
    };

    return (
        <form onSubmit={manejarEnvio} noValidate>
            <div className="row">
                <div className="col-12 col-md-6">
                    <CampoFormulario etiqueta="RUN (sin puntos ni guion)" tipo="text" nombre="run" valor={run} alCambiar={setRun}
                        ejemplo="Ej: 190876543" maximo={9} ayuda="Si termina en K escríbela al final" error={errores.run} />
                </div>
                <div className="col-12 col-md-6">
                    <CampoFormulario etiqueta="Correo" tipo="email" nombre="correo" valor={correo} alCambiar={setCorreo}
                        autocompletar="email" ejemplo="Ej: juan@gmail.com" maximo={100} error={errores.correo}
                        sugerencias={sugerenciasCorreo(correo)} />
                </div>
                <div className="col-12 col-md-6">
                    <CampoFormulario etiqueta="Nombre" tipo="text" nombre="nombre" valor={nombre} alCambiar={setNombre}
                        autocompletar="given-name" ejemplo="Ej: Juan" maximo={50} error={errores.nombre} />
                </div>
                <div className="col-12 col-md-6">
                    <CampoFormulario etiqueta="Apellidos" tipo="text" nombre="apellidos" valor={apellidos} alCambiar={setApellidos}
                        autocompletar="family-name" ejemplo="Ej: Pérez Soto" maximo={80} error={errores.apellidos} />
                </div>
                <div className="col-12 col-md-6">
                    <CampoSelect etiqueta="Región" nombre="region" valor={region} opciones={nombresRegiones} alCambiar={cambiarRegion}
                        autocompletar="address-level1" error={errores.region} />
                </div>
                <div className="col-12 col-md-6">
                    <CampoSelect etiqueta="Comuna" nombre="comuna" valor={comuna} opciones={obtenerComunas(region)} alCambiar={setComuna}
                        autocompletar="address-level2" ayuda={region === "" ? "Primero elija una región" : undefined} error={errores.comuna} />
                </div>
                <div className="col-12 col-md-6">
                    <CampoFormulario etiqueta="Dirección" tipo="text" nombre="direccion" valor={direccion} alCambiar={setDireccion}
                        autocompletar="street-address" ejemplo="Ej: Av. Alemania 123" maximo={150} error={errores.direccion} />
                </div>
                <div className="col-12 col-md-6">
                    <CampoFormulario etiqueta="Teléfono (opcional)" tipo="tel" nombre="telefono" valor={telefono} alCambiar={setTelefono}
                        autocompletar="tel-national" ejemplo="Ej: 912345678" maximo={9} error={errores.telefono} />
                </div>
                <div className="col-12 col-md-6">
                    <CampoFormulario etiqueta="Contraseña" tipo="password" nombre="clave" valor={clave} alCambiar={setClave}
                        autocompletar="new-password" maximo={10} ayuda="Entre 4 y 10 caracteres" error={errores.clave} />
                </div>
                <div className="col-12 col-md-6">
                    <CampoFormulario etiqueta="Repetir contraseña" tipo="password" nombre="repetirClave" valor={repetirClave} alCambiar={setRepetirClave}
                        autocompletar="new-password" maximo={10} error={errores.repetirClave} />
                </div>
            </div>

            <MensajeError mensaje={error} />

            <button type="submit" className="btn btn-success" disabled={enviando}>
                {enviando ? "Creando cuenta..." : "Crear cuenta"}
            </button>
        </form>
    );
}

export default FormularioRegistro;
