import BotonEnlace from "../atomos/BotonEnlace";

interface CardProps {
    id: number;
    titulo: string;
    resumen: string;
    imagen: string;
}

function CardPublicacion({ id, titulo, resumen, imagen }: CardProps) {
    return (
        <article className="card h-100">
            <img
                src={imagen}
                className="card-img-top"
                alt={titulo}
                style={{ height: '180px', objectFit: 'cover' }}
            />

            <div className="card-body">
                <h3 className="h5 card-title">
                    {titulo}
                </h3>

                <p className="card-text">
                    {resumen}
                </p>

                <BotonEnlace
                    ruta={`/blog/${id}`}
                    texto="Leer más"
                    color="outline-success"
                />
            </div>
        </article>
    );
}

export default CardPublicacion;
