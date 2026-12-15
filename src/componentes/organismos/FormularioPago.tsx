import { useEffect, useState } from "react";
import CampoFormulario from "../moleculas/CampoFormulario";
import CampoSelect from "../moleculas/CampoSelect";
import {
    correoValido,
    hayErrores,
    soloLetras,
    runSinPuntos,
    runValido,
    telefonoValido,
    formatoVencimiento,
    tarjetaVencida,
    sugerenciasCorreo
} from "../../validaciones/validaciones";
import type { Errores } from "../../validaciones/validaciones";
import type { DatosPago } from "../../datos/boletas";
import { obtenerPerfil } from "../../api/usuarios";

interface FormularioPagoProps {
    alPagar: (datos: DatosPago) => Promise<void>;
}

function FormularioPago({ alPagar }: FormularioPagoProps) {
    const [nombre, setNombre] = useState("");
    const [run, setRun] = useState("");
    const [correo, setCorreo] = useState("");
    const [telefono, setTelefono] = useState("");

    const [tipoTarjeta, setTipoTarjeta] = useState("");
    const [numeroTarjeta, setNumeroTarjeta] = useState("");
    const [titular, setTitular] = useState("");
    const [vencimiento, setVencimiento] = useState("");
    const [cvv, setCvv] = useState("");
    const [cuotas, setCuotas] = useState("");

    const [errores, setErrores] = useState<Errores>({});
    const [enviando, setEnviando] = useState(false);

    const cambiarTipo = (valor: string) => {
        setTipoTarjeta(valor);
        setCuotas("");
    };

    useEffect(() => {
        obtenerPerfil().then(perfil => {
            const completo = perfil.nombre + " " + perfil.apellidos;
            setNombre(actual => actual === "" ? completo : actual);
            setRun(actual => actual === "" ? perfil.run : actual);
            setCorreo(actual => actual === "" ? perfil.correo : actual);
            setTelefono(actual => actual === "" && perfil.telefono ? perfil.telefono : actual);
            setTitular(actual => actual === "" ? completo : actual);
        }).catch(() => null);
    }, []);

    const validar = (): Errores => {
        const nuevos: Errores = {};

        if (nombre.trim() === "") {
            nuevos.nombre = "Debe ingresar su nombre";
        } else if (!soloLetras(nombre)) {
            nuevos.nombre = "El nombre solo puede tener letras";
        }

        if (run.trim() === "") {
            nuevos.run = "Debe ingresar su RUN";
        } else if (!runSinPuntos(run)) {
            nuevos.run = "Escriba el RUN sin puntos ni guion. Ejemplo: 190876543";
        } else if (!runValido(run)) {
            nuevos.run = "El dígito verificador del RUN no es correcto";
        }

        if (!correoValido(correo)) {
            nuevos.correo = "Ingrese un correo válido, por ejemplo nombre@gmail.com";
        }

        if (!telefonoValido(telefono)) {
            nuevos.telefono = "El teléfono debe tener 9 dígitos y comenzar con 9";
        }

        if (tipoTarjeta === "") {
            nuevos.tipoTarjeta = "Seleccione el tipo de tarjeta";
        }

        if (numeroTarjeta.trim() === "") {
            nuevos.numeroTarjeta = "Debe ingresar el número de la tarjeta";
        } else if (!/^[0-9]{16}$/.test(numeroTarjeta.replace(/ /g, ""))) {
            nuevos.numeroTarjeta = "El número de la tarjeta debe tener 16 dígitos";
        }

        if (titular.trim() === "") {
            nuevos.titular = "Debe ingresar el nombre del titular";
        } else if (!soloLetras(titular)) {
            nuevos.titular = "El nombre del titular solo puede tener letras";
        }

        if (vencimiento.trim() === "") {
            nuevos.vencimiento = "Debe ingresar la fecha de vencimiento";
        } else if (!formatoVencimiento(vencimiento)) {
            nuevos.vencimiento = "La fecha de vencimiento debe tener el formato MM/AA";
        } else if (tarjetaVencida(vencimiento, new Date())) {
            nuevos.vencimiento = "La tarjeta está vencida";
        }

        if (!/^[0-9]{3}$/.test(cvv)) {
            nuevos.cvv = "El CVV debe tener 3 dígitos";
        }

        if (tipoTarjeta === "Crédito" && cuotas === "") {
            nuevos.cuotas = "Seleccione la cantidad de cuotas";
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
        await alPagar({
            nombre: nombre.trim(),
            run: run.trim().toUpperCase(),
            correo: correo.trim(),
            telefono: telefono.trim(),
            tipoTarjeta: tipoTarjeta,
            numeroTarjeta: numeroTarjeta.replace(/ /g, ""),
            cuotas: tipoTarjeta === "Crédito" ? Number(cuotas) : 1
        });
        setEnviando(false);
    };

    return (
        <form onSubmit={manejarEnvio} noValidate>

            <h2 className="h5">Datos del cliente</h2>

            <div className="row">
                <div className="col-12 col-md-6">
                    <CampoFormulario etiqueta="Nombre completo" tipo="text" nombre="nombre" valor={nombre} alCambiar={setNombre}
                        autocompletar="name" maximo={100} error={errores.nombre} />
                </div>
                <div className="col-12 col-md-6">
                    <CampoFormulario etiqueta="RUN (sin puntos ni guion)" tipo="text" nombre="run" valor={run} alCambiar={setRun}
                        ejemplo="Ej: 190876543" maximo={9} error={errores.run} />
                </div>
                <div className="col-12 col-md-6">
                    <CampoFormulario etiqueta="Correo" tipo="email" nombre="correo" valor={correo} alCambiar={setCorreo}
                        autocompletar="email" maximo={100} error={errores.correo} sugerencias={sugerenciasCorreo(correo)} />
                </div>
                <div className="col-12 col-md-6">
                    <CampoFormulario etiqueta="Teléfono (9 dígitos)" tipo="tel" nombre="telefono" valor={telefono} alCambiar={setTelefono}
                        autocompletar="tel-national" ejemplo="Ej: 912345678" maximo={9} error={errores.telefono} />
                </div>
            </div>

            <h2 className="h5 mt-2">Datos de la tarjeta</h2>

            <div className="row align-items-end">
                <div className="col-12 col-md-6">
                    <CampoSelect etiqueta="Tipo de tarjeta" nombre="tipoTarjeta" valor={tipoTarjeta} opciones={["Crédito", "Débito"]} alCambiar={cambiarTipo}
                        error={errores.tipoTarjeta} />
                </div>
                <div className="col-12 col-md-6">
                    <CampoFormulario etiqueta="Número de tarjeta" tipo="text" nombre="numeroTarjeta" valor={numeroTarjeta} alCambiar={setNumeroTarjeta}
                        autocompletar="cc-number" ejemplo="16 dígitos" maximo={19} error={errores.numeroTarjeta} />
                </div>
                <div className="col-12">
                    <CampoFormulario etiqueta="Nombre del titular" tipo="text" nombre="titular" valor={titular} alCambiar={setTitular}
                        autocompletar="cc-name" maximo={100} error={errores.titular} />
                </div>
                <div className="col-6">
                    <CampoFormulario etiqueta="Vencimiento (MM/AA)" tipo="text" nombre="vencimiento" valor={vencimiento} alCambiar={setVencimiento}
                        autocompletar="cc-exp" ejemplo="Ej: 08/28" maximo={5} error={errores.vencimiento} />
                </div>
                <div className="col-6">
                    <CampoFormulario etiqueta="CVV" tipo="password" nombre="cvv" valor={cvv} alCambiar={setCvv}
                        autocompletar="cc-csc" maximo={3} ayuda="Los 3 números del reverso" error={errores.cvv} />
                </div>

                {tipoTarjeta === "Crédito" && (
                    <div className="col-12 col-md-6">
                        <CampoSelect etiqueta="Cuotas" nombre="cuotas" valor={cuotas} opciones={["1", "3", "6", "12"]} alCambiar={setCuotas}
                            error={errores.cuotas} />
                    </div>
                )}
            </div>

            <button type="submit" className="btn btn-success" disabled={enviando}>
                {enviando ? "Procesando pago..." : "Pagar"}
            </button>
        </form>
    );
}

export default FormularioPago;
