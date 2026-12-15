import { Link, useLocation } from "react-router-dom";
import FormularioLogin from "../componentes/organismos/FormularioLogin";
import type { Sesion } from "../datos/sesion";

interface LoginProps {
    alIniciar: (sesion: Sesion) => void;
    sesionVencida: boolean;
}

function Login({ alIniciar, sesionVencida }: LoginProps) {
    const ubicacion = useLocation();
    const desde: string = ubicacion.state && ubicacion.state.desde ? ubicacion.state.desde : "";

    return (
        <div className="container">
            <div className="row justify-content-center">
                <section className="col-12 col-md-8 col-lg-5">
                    <div className="card shadow-sm p-4">
                        <h1 className="h3 mb-3">Iniciar sesión</h1>

                        {sesionVencida && (
                            <div className="alert alert-warning py-2">Tu sesión expiró. Vuelve a ingresar.</div>
                        )}

                        {!sesionVencida && desde === "/mis-citas" && (
                            <div className="alert alert-info py-2">
                                Para agendar una cita debes ingresar con tu cuenta. Si no tienes una, regístrate con tus datos y volverás aquí.
                            </div>
                        )}

                        {!sesionVencida && desde !== "" && desde !== "/mis-citas" && (
                            <div className="alert alert-info py-2">Debes iniciar sesión para continuar.</div>
                        )}

                        <FormularioLogin alIniciar={alIniciar} desde={desde} />

                        <p className="mt-3 mb-0">
                            ¿No tienes cuenta? <Link to="/registro" state={{ desde: desde }}>Regístrate</Link>
                        </p>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default Login;
