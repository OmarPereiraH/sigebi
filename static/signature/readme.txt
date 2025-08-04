Estructura de directorio de Nueva integración de Firma Electrónica Certificada (FEC)

newGsignApi
.
├── controlador
│   ├── ...
│   ├── ControllerWS.php  # Archivo para conectarse al servicio de FEC.
├── css
│   ├── ...
│   ├── gsign.api.css     # Estilos para la ventana de la Integración
├── gsign.api.js          # jQuery plugin de FEC
├── gsign.config.js       # Configuración de rutas.
├── gsign.firma.js        # JS de FEC
├── GSIntegCliente.php    # API para la creación y consulta de PAM.
├── img                   # Imagenes para la ventan de la Integración
├── Scripts               # JS de FEC


Configuraciones para el uso de la integración de FEC
- controlador/ControllerWS.php
  - Línea 343: Asignar a la variable $RutaCertificadoPEM  la ruta del certificado de
    integración en formato .pem


Nota:
- GSIntegCliente.php
  - Línea 325: Apunta al servicio de pruebas para la nueva integración.
    Una vez liberado se actualizará esta ruta a producción
    https://devgsign.guanajuato.gob.mx/DEVSTARS/Criptobus/webservice/GSignService.php
- controlador/ControllerWS.php
  - Línea 19: Apunta al servicio de pruebas para la nueva integración.
    Una vez liberado se actualizará esta ruta a producción
    https://devgsign.guanajuato.gob.mx/DEVSTARS/Criptobus/webservice/GSignService.php
