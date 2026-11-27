# Inventario de red del aula

Cinco dispositivos observados. Las IP y MAC publicadas son sustitutos de documentación, no las direcciones reales. Tres tipos de dispositivo y cuatro ubicaciones están sin confirmar. Las fechas de compra no se conocen y se omiten en ambos formatos.

XML permite validar la estructura, las direcciones y las fechas con XSD. JSON resulta práctico para enviar datos a herramientas de monitorización mediante API REST, por su lectura directa en JavaScript. Elegiría JSON si la herramienta admite ese formato.

Validación: `xmllint --noout --schema inventario.xsd inventario.xml`.
