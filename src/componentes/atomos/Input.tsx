type Props = {
    tipo: string;
    nombre: string;
    valor: string;
    alCambiar: (valor: string) => void;
    ejemplo?: string;
    autocompletar?: string;
    maximo?: number;
    hayError?: boolean;
    lista?: string;
    minimo?: string;
    tope?: string;
};

function Input({ tipo, nombre, valor, alCambiar, ejemplo, autocompletar, maximo, hayError, lista, minimo, tope }: Props) {
    return (
        <input
            type={tipo}
            id={nombre}
            name={nombre}
            className={hayError ? "form-control is-invalid" : "form-control"}
            value={valor}
            placeholder={ejemplo}
            autoComplete={autocompletar}
            maxLength={maximo}
            list={lista}
            min={minimo}
            max={tope}
            onChange={(e) => alCambiar(e.target.value)}
        />
    );
}

export default Input;
