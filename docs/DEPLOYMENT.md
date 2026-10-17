# Publicación y acceso

## Estado del 16 de octubre de 2026

Los cuatro sitios se publican en Sites. El dominio `tribuna-lvd.netlify.app` es una fachada con reglas de proxy hacia ellos. Las reglas originales están en `sites/tribuna-cuatro-clubes/deployment/netlify/_redirects`.

Los identificadores originales de cada sitio permanecen en su `.openai/hosting.json`. No crear sitios nuevos ni cambiar esos IDs por tratarse de un cambio de cuenta.

## Lo que GitHub habilita

Compartir y versionar el código. Autorizar la cuenta de ChatGPT que se vaya a usar sobre el repositorio privado; tener Plus no concede automáticamente acceso de escritura a GitHub. Puede usarse la misma cuenta de GitHub en las dos conexiones o un colaborador autorizado por el dueño.

## Lo que falta configurar

GitHub por sí solo no otorga a otra cuenta personal permiso para desplegar el mismo proyecto en Sites. No hay un flujo GitHub→Sites configurado en este repositorio. La cuenta propietaria puede seguir publicando en Sites usando su flujo admitido y el código revisado en GitHub. Para publicar de forma autónoma desde cualquiera de las cuentas habrá que elegir/configurar un hosting controlado por el dueño (Workers+D1 u otro compatible), sus credenciales y una publicación automatizada. Eso implica una migración separada, no realizada aquí.

No habilitar un deploy estático del proyecto principal en Netlify: ese directorio actual solo contiene el proxy. Los juegos sí son estáticos.

## Datos y avisos

El chat está en Cloudflare D1 (`DB`). Las migraciones se encuentran en `drizzle/`. El respaldo de datos se entrega aparte, fuera de `github-ready`; no subirlo al repositorio.

Las variables del servidor son NOTIFY_BACKGROUND_ENABLED, NOTIFY_CRON_SECRET, NOTIFY_VAPID_PRIVATE y NOTIFY_VAPID_PUBLIC. Los secretos deben reconfigurarse de forma segura si se migra; el servidor no permite exportar su valor. Las notificaciones en segundo plano siguen deshabilitadas; los sonidos/avisos dentro de la web funcionan con la página abierta.

No hay acceso de administración de Netlify/GitHub/Cloudflare incluido en el código. Ninguna contraseña ni token de sesión se incluye en este paquete.
