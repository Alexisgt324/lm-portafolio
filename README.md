# Inventario de red del aula

Se abrió la consola de Windows con Windows + R y `cmd`. Con `arp -a` se consultaron las asociaciones IP/MAC conocidas por el ordenador, y con `ipconfig /all` se identificaron el ordenador y su puerta de enlace. Se seleccionaron cinco dispositivos observados. ARP no permite confirmar el tipo ni la ubicación física de los demás dispositivos.

## Procedencia

- `observado`: tipo de E01 (puerta de enlace), tipo y ubicación de E02 (ordenador del aula).
- `anonimizado`: todas las IP y MAC publicadas son sustitutos de documentación, no direcciones reales.
- `simulado`: tipos de E03–E05, ubicaciones de E01 y E03–E05, y todas las fechas de compra. Son valores de ejemplo para probar la estructura, no datos confirmados del centro.

## Comparativa

XML admite atributos, elementos y validación mediante XSD, incluidos patrones de IP/MAC y fechas. JSON representa los mismos valores y su origen mediante objetos; es práctico para integraciones con API REST. Para exportar a una herramienta de monitorización elegiría JSON si la API lo admite.

Validación: `xmllint --noout --schema inventario.xsd inventario.xml`.
