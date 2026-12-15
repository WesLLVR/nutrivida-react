import { Link, useLocation } from "react-router-dom";
import FormularioRegistro from "../componentes/organismos/FormularioRegistro";
import type { Sesion } from "../datos/sesion";

interface RegistroProps {
    alIniciar: (sesion: Sesion) => void;
}

function Registro({ alIniciar }: RegistroProps) {
    const ubicacion = useLocation();
    const desde: string = ubicacion.state && ubicacion.state.desde ? ubicacion.state.desde : "";

    return (
        <div className="container">
            <div className="row justify-content-center">
                <section className="col-12 col-lg-8">
                    <div className="card shadow-sm p-4">
                        <h1 className="h3 mb-3">Crear cuenta</h1>

                        {desde === "/mis-citas" && (
                            <div className="alert alert-info py-2">Completa tus datos para crear tu cuenta. Después podrás elegir día y hora de tu cita.</div>
                        )}

                        <FormularioRegistro alIniciar={alIniciar} desde={desde} />

                        <p className="mt-3 mb-0">
                            ¿Ya tienes cuenta? <Link to="/login" state={{ desde: desde }}>Inicia sesión</Link>
                        </p>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default Registro;
