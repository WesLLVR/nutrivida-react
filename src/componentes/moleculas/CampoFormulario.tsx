import Input from "../atomos/Input";

type Props = {
    etiqueta: string;
    tipo: string;
    nombre: string;
    valor: string;
    alCambiar: (valor: string) => void;
    ayuda?: string;
    ejemplo?: string;
    autocompletar?: string;
    maximo?: number;
    error?: string;
    sugerencias?: string[];
    minimo?: string;
    tope?: string;
};

function CampoFormulario({ etiqueta, tipo, nombre, valor, alCambiar, ayuda, ejemplo, autocompletar, maximo, error, sugerencias, minimo, tope }: Props) {
    return (
        <div className="mb-3">
            <label className="form-label" htmlFor={nombre}>
                {etiqueta}
            </label>

            <Input
                tipo={tipo}
                nombre={nombre}
                valor={valor}
                alCambiar={alCambiar}
                ejemplo={ejemplo}
                autocompletar={autocompletar}
                maximo={maximo}
                hayError={error !== undefined && error !== ""}
                minimo={minimo}
                tope={tope}
                lista={sugerencias ? nombre + "-sugerencias" : undefined}
            />

            {sugerencias && (
                <datalist id={nombre + "-sugerencias"}>
                    {sugerencias.map(texto => (
                        <option key={texto} value={texto} />
                    ))}
                </datalist>
            )}

            {error && <div className="invalid-feedback">{error}</div>}
            {ayuda && <div className="form-text">{ayuda}</div>}
        </div>
    );
}

export default CampoFormulario;
