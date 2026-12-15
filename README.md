# NutriVida - Frontend

Sitio web de la Clínica Nutricional NutriVida (Temuco), hecho con React, TypeScript, Vite y Bootstrap. Se conecta al backend de microservicios a través del API Gateway (`http://localhost:8080/api/v1`).

## Integrantes

- Lucas Valderrama
- Bastián González
- Pedro Cid

## Tecnologías

- React 19 con TypeScript
- Vite
- React Router
- Bootstrap 5
- Vitest y React Testing Library

## Estructura

```
src/
  api/            llamadas al backend con fetch (una por microservicio)
  componentes/
    atomos/       Boton, Input, Select, Etiqueta, ...
    moleculas/    CampoFormulario, CampoSelect, CampoArea, CardServicio
    organismos/   Navbar, Footer, formularios y tablas
  datos/          sesión, reserva, tipos y funciones de apoyo
  paginas/        una página por ruta
  rutas/          RutaProtegida (restricción por rol)
  validaciones/   validaciones de formularios
  test/           pruebas con Vitest
```

Los componentes siguen Atomic Design: átomos, moléculas, organismos y páginas.

## Sesión y roles

- Al iniciar sesión el backend entrega un token JWT. La sesión (token, nombre, correo y rol) se guarda en `localStorage`, por eso se mantiene al recargar la página.
- Al abrir la página se revisa la fecha de expiración del token. Si ya venció, la sesión se borra.
- Cada minuto se revisa cuánto le queda al token. Si quedan menos de 10 minutos se pide uno nuevo a `/auth/renovar`.
- Todas las peticiones envían el encabezado `Authorization: Bearer <token>`. Si el backend responde 401, la sesión se cierra y el login avisa que la sesión expiró.
- `RutaProtegida` no deja entrar sin sesión (manda a `/login` recordando la página pedida) ni con un rol que no corresponde (manda a `/sin-permiso`). Después del login o del registro el usuario vuelve a la página que quería ver.
- Al registrarse, el paciente queda con la sesión iniciada.
- El menú muestra solo las opciones del rol que inició sesión.
- La reserva de servicios también se guarda en `localStorage`, así no se pierde al recargar. Si los datos guardados están dañados, se descartan y la página sigue funcionando.
- Solo los visitantes y los pacientes pueden reservar, con un máximo de 10 unidades por servicio.

| Rol | Páginas |
|---|---|
| Sin sesión | Inicio, Nosotros, Servicios, Consejos, Contacto, Login, Registro, Mi reserva, Agendar cita (lleva al login) |
| PACIENTE | Lo anterior, Pago, Boleta, Mis citas, Mi progreso, Perfil |
| NUTRICIONISTA | Agenda, Fichas, Perfil y páginas informativas |
| ADMINISTRADOR | Panel, Servicios, Usuarios, Nutricionistas, Citas, Mensajes, Ventas, Perfil y páginas informativas |

## Formularios

- Cada campo con error se marca en rojo y muestra su mensaje justo debajo (clases `is-invalid` e `invalid-feedback` de Bootstrap).
- Los campos tienen texto de ejemplo, ayudas, largo máximo y autocompletado del navegador (`autoComplete`). Los campos de correo sugieren dominios mientras se escribe (`datalist`).
- Si el usuario inició sesión, Pago y Contacto vienen con sus datos escritos.
- Los botones de envío se bloquean mientras se procesa la petición, para no crear registros duplicados.
- El formulario de citas solo ofrece las horas libres, revisa que el nutricionista atienda ese día y permite pedir hasta 90 días hacia adelante.

## Estructura de las páginas

Las páginas usan HTML5 semántico: `header` con el menú (`nav`), `main` con `section`, tarjetas como `article` y un `footer` con la dirección, el teléfono, el horario y enlaces. Contacto incluye un mapa de Google Maps con la ubicación de la clínica. Cada servicio tiene su propia imagen en `public/img/servicios`.

## Ejecución

Primero se debe levantar el backend (Eureka, microservicios y gateway). Luego:

```
npm install
npm run dev
```

El sitio queda en `http://localhost:5173`. El gateway solo acepta peticiones desde ese puerto (CORS).

## Usuarios de prueba

Todos tienen la contraseña `1234`.

| Correo | Rol |
|---|---|
| admin@nutrivida.cl | ADMINISTRADOR |
| usuario@correo.cl | PACIENTE |
| carolina.fuentes@nutrivida.cl | NUTRICIONISTA |

## Pruebas

```
npm test
npm run coverage
```

Son 78 pruebas con Vitest y React Testing Library, todas aprobadas, con 56 % de cobertura de líneas.

El detalle de las pruebas está en `TESTING.md`.
