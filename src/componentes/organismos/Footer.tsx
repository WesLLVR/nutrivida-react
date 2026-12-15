import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="bg-dark text-light pt-4 pb-2 mt-auto">
            <div className="container">
                <div className="row">
                    <section className="col-12 col-md-4 mb-3">
                        <h2 className="h6">Clínica Nutricional NutriVida</h2>
                        <p className="small mb-0">Av. Alemania 0450, Temuco, Región de La Araucanía</p>
                    </section>

                    <section className="col-12 col-md-4 mb-3">
                        <h2 className="h6">Contacto</h2>
                        <p className="small mb-0">Teléfono: +56 45 2123456</p>
                        <p className="small mb-0">Correo: contacto@nutrivida.cl</p>
                        <p className="small mb-0">Lunes a viernes de 08:00 a 19:00 y sábado de 09:00 a 14:00</p>
                    </section>

                    <section className="col-12 col-md-4 mb-3">
                        <h2 className="h6">Enlaces</h2>
                        <ul className="list-unstyled small mb-0">
                            <li><Link className="link-light" to="/servicios">Servicios</Link></li>
                            <li><Link className="link-light" to="/mis-citas">Agendar cita</Link></li>
                            <li><Link className="link-light" to="/contacto">Contacto y ubicación</Link></li>
                        </ul>
                    </section>
                </div>

                <p className="text-center small mb-0 border-top pt-2">© 2026 NutriVida. Todos los derechos reservados.</p>
            </div>
        </footer>
    );
}

export default Footer;
