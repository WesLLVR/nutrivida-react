import AreaTexto from "../atomos/AreaTexto";

type Props = {
    etiqueta: string;
    nombre: string;
    valor: string;
    alCambiar: (valor: string) => void;
    ejemplo?: string;
    maximo?: number;
    error?: string;
};

function CampoArea({ etiqueta, nombre, valor, alCambiar, ejemplo, maximo, error }: Props) {
    return (
        <div className="mb-3">
            <label className="form-label" htmlFor={nombre}>
                {etiqueta}
            </label>

            <AreaTexto
                nombre={nombre}
                valor={valor}
                alCambiar={alCambiar}
                ejemplo={ejemplo}
                maximo={maximo}
                hayError={error !== undefined && error !== ""}
            />

            {error && <div className="invalid-feedback">{error}</div>}
            {maximo && <div className="form-text">{valor.length} de {maximo} caracteres</div>}
        </div>
    );
}

export default CampoArea;
