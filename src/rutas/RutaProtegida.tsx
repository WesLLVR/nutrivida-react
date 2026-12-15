import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import type { Sesion } from "../datos/sesion";

interface RutaProtegidaProps {
    usuario: Sesion | null;
    roles: string[];
    children: ReactNode;
}

function RutaProtegida({ usuario, roles, children }: RutaProtegidaProps) {
    const ubicacion = useLocation();

    if (usuario === null) {
        return <Navigate to="/login" state={{ desde: ubicacion.pathname }} />;
    }

    if (!roles.includes(usuario.rol)) {
        return <Navigate to="/sin-permiso" />;
    }

    return <>{children}</>;
}

export default RutaProtegida;
