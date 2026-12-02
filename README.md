# snasfotos · app de clientes (demostración)

Prototipo navegable de la app privada para clientes de snasfotos y del panel del estudio.
**No es el sitio oficial de snasfotos.** Los nombres, montos y datos son de ejemplo.

- `index.html`: app del cliente (asistente de ingreso, reservas, acceso y espacio privado).
- `estudio/`: dashboard de Luis y Stephany.
- `assets/store.js`: datos de la demostración, guardados solo en el navegador (`localStorage`).

## Cómo probarlo

1. Abre la app y entra como cliente con **Google** (Valentina) o **Apple** (Carolina): ambas ya compraron antes.
   Dentro verás sesiones, calendario mensual, entregas con enlaces, línea directa y podrás reservar una nueva sesión.
2. Como cliente nuevo: «Quiero reservar» → asistente → reserva y anticipo.
   Abre `estudio/` en otra pestaña, confirma el anticipo y vuelve: aparece el código de acceso.
   Actívalo y elige entrar con Google, Apple o contraseña.
3. En el estudio puedes confirmar anticipos, emitir o revocar códigos, marcar galerías como entregadas y responder mensajes.
   Todo se refleja en la app del cliente.

Para empezar de cero: Perfil → «Reiniciar la demostración».

## Qué está simulado y qué hace falta para producción

| En la demostración | En producción |
|---|---|
| Inicio de sesión con Google y Apple simulado | Supabase Auth con proveedores Google y Apple (requiere cuenta de Apple Developer y cliente OAuth de Google de snasfotos) |
| Datos en el navegador | Base de datos PostgreSQL con permisos por cliente (RLS): cada cliente solo ve lo suyo |
| Código mostrado en pantalla | Código de un solo uso, con vencimiento de 72 h, guardado cifrado y enviado por la API de WhatsApp Business |
| Comprobante simulado | Subida del comprobante a almacenamiento privado |
| Enlaces de Pixieset de ejemplo | Enlace real de cada galería, registrado por el estudio |
| Archivo .ics descargable | Además, sincronización con el Google Calendar del estudio |
