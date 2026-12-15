import Select from "../atomos/Select";

type Props = {
    etiqueta: string;
    nombre: string;
    valor: string;
    opciones: string[];
    alCambiar: (valor: string) => void;
    ayuda?: string;
    autocompletar?: string;
    error?: string;
};

function CampoSelect({ etiqueta, nombre, valor, opciones, alCambiar, ayuda, autocompletar, error }: Props) {
    return (
        <div className="mb-3">
            <label className="form-label" htmlFor={nombre}>
                {etiqueta}
            </label>

            <Select
                nombre={nombre}
                valor={valor}
                opciones={opciones}
                textoInicial="Seleccione una opción"
                alCambiar={alCambiar}
                autocompletar={autocompletar}
                hayError={error !== undefined && error !== ""}
            />

            {error && <div className="invalid-feedback">{error}</div>}
            {ayuda && <div className="form-text">{ayuda}</div>}
        </div>
    );
}

export default CampoSelect;
