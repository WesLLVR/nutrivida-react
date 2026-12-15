import FormularioContacto from "../componentes/organismos/FormularioContacto";

function Contacto() {
    return (
        <div className="container">
            <h1 className="h3 mb-3">Contacto</h1>

            <div className="row g-4">
                <section className="col-12 col-lg-6">
                    <div className="card shadow-sm p-4 h-100">
                        <h2 className="h5">Escríbenos</h2>
                        <p>Atención de lunes a viernes de 08:00 a 19:00 y sábado de 09:00 a 14:00.</p>

                        <FormularioContacto />
                    </div>
                </section>

                <section className="col-12 col-lg-6">
                    <div className="card shadow-sm p-4 h-100">
                        <h2 className="h5">Dónde estamos</h2>
                        <p>Av. Alemania 0450, Temuco, Región de La Araucanía.</p>

                        <div className="ratio ratio-4x3">
                            <iframe
                                title="Mapa de la clínica NutriVida"
                                src="https://www.google.com/maps?q=Av.%20Alemania%200450,%20Temuco,%20Chile&z=15&output=embed"
                                loading="lazy"
                            ></iframe>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default Contacto;
