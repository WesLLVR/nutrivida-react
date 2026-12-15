type Props = {
    nombre: string;
    valor: string;
    opciones: string[];
    textoInicial: string;
    alCambiar: (valor: string) => void;
    autocompletar?: string;
    hayError?: boolean;
};

function Select({ nombre, valor, opciones, textoInicial, alCambiar, autocompletar, hayError }: Props) {
    return (
        <select
            id={nombre}
            name={nombre}
            className={hayError ? "form-select is-invalid" : "form-select"}
            value={valor}
            autoComplete={autocompletar}
            onChange={(e) => alCambiar(e.target.value)}
        >
            <option value="">{textoInicial}</option>

            {opciones.map(opcion => (
                <option key={opcion} value={opcion}>
                    {opcion}
                </option>
            ))}
        </select>
    );
}

export default Select;
