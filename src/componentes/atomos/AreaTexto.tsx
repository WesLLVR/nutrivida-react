type Props = {
    nombre: string;
    valor: string;
    alCambiar: (valor: string) => void;
    ejemplo?: string;
    maximo?: number;
    hayError?: boolean;
};

function AreaTexto({ nombre, valor, alCambiar, ejemplo, maximo, hayError }: Props) {
    return (
        <textarea
            id={nombre}
            name={nombre}
            className={hayError ? "form-control is-invalid" : "form-control"}
            rows={3}
            value={valor}
            placeholder={ejemplo}
            maxLength={maximo}
            onChange={(e) => alCambiar(e.target.value)}
        />
    );
}

export default AreaTexto;
