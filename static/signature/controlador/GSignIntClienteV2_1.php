<?php

/**
*   @package GSignIntCliente
*   @version 2.1
*   Se tiene la actualizacion de 
*       - Buscar usuarios por rfc o curp
*       - Agregar valor si el documento será publico en sitio de informacion general o privado
*/



class GSignIntegError extends Exception {}

/**
*   @package GSignIntCliente
*   Clase para crear/leer PAMS usando una instancia de GSignIntegClient.
*   Por default el PAM ya contiene un asunto de correo, es de tipo obligatorio, sin secuencia, con un maximo de notificaciones de 1 y expira en 2 horas (120 minutos).
*   Ejemplo de creación de un pam sin secuencia y con un mínimo obligatorio de 2 firmas y tiempo de compensación de 30 min, con 3 particpantes firmantes y un testigo:
*   <code>
*       $cliente = new GSignIntCliente();
*       $docId = $cliente->enviarDocumento('ruta/documento.docx');
*       $pam = new PAM();
*       $pam->setTipo(PAM::MIN_OBLIGATORIO);
*       $pam->setTolerancia(30)
*       $part1 = $cliente->buscarUsuarios('correo1@servidor.com.mx','email')[0];
*       $part2 =
*       $part3 =
*       $part4 =
*       $pam->addParticipante( ->serial,
*
*
*   </code>
*/
class PAM {

    const OBLIGATORIO       = 1;
    const MIN_OBLIGATORIO   = 2;
    const MIN_OBLIGATORIO_LIMITADO = 3;
    const SIN_SECUENCIA = 0;
    const SECUENCIA     = 1;
    const FIRMANTE      = 1;
    const DESTINATARIO  = 2;
    const REVISOR       = 3;
    const TESTIGO       = 4;
    const PUBLICO       = 1;
    const PRIVADO       = 0;

    public $__asunto;
    public $__fechaExp;
    public $__tiempoExp;
    public $__maxNotificaciones;
    public $__tipoPam;
    public $__minFirmas;
    public $__tolerancia;
    public $__secuencia;
    public $__participantes;
    public $__docId;
    public $__disponibilidadPublico;

    function __construct() {

        $this->__asunto = 'Da clic en la siguiente liga para estampar tu Firma Electrónica en [filename], ' .
                'antes de la fecha y hora de expiración. Favor de contactarme para cualquier ' .
                'pregunta que tengas, Gracias.';
        $this->__fechaExp = null;
        $this->__tiempoExp = 120;
        $this->__maxNotificaciones = 1;
        $this->__tipoPam = PAM::OBLIGATORIO;
        $this->__minFirmas = 1;
        $this->__tolerancia = 30;
        $this->__secuencia = PAM::SIN_SECUENCIA;
        $this->__participantes = array();
        $this->__docId = null;
        $this->__serialCertIni = null;
        $this->__seriales = array();
        $this->__disponibilidadPublico  = 0;
    }

     /**
     *   Método para establecer si el documento estara disponible publicamente en sitio de informaci{on}.
     *   @param int Valor 0, no se publica, Valor 1, si se publica.
     */
    function setDisponibilidadPublico($disponibilidadPublico) {
       
        $this->__disponibilidadPublico = $disponibilidadPublico;
    }
    

     
    /**
     *   Método para obtener el valor si el documento estara disponible publicamente.
     *   @return int Disponibilidad Publico
     */
    function getDisponibilidadPublico() {
        return $this->__disponibilidadPublico;
    }

    /**
     *   Método para establecer el asunto del correo que se enviará a los participantes del PAM una vez creado.
     *   @param string Asunto del correo. Debe medir por lo menos 10 caracteres.
     */
    function setAsuntoCorreo($asunto) {
        if (strlen($asunto) < 10) {
            throw new GSignIntegError('El asunto de correo no puede medir menos de 10 caracteres.');
        }
        $this->__asunto = $asunto;
    }

    /**
     *   Método para obtener el asunto del correo que se enviará a los participantes del PAM una vez creado.
     *   @return string Asunto del correo
     */
    function getAsuntoCorreo() {
        return $this->__asunto;
    }

    /**
     *   Método para establecer la fecha/hora en la que expira el PAM.
     *   <p>
     *   Nota: setFechaExpiracion y setTiempoExpiracion son mutuamente excluyentes.
     *   @param string Fecha/Hora en formato ISO sin segundos (AAAA-mmm-ddTHH:MM), por ejemplo: "2013-08-01T15:30"
     *
     */
    function setFechaExpiracion($fechaExp) {
        $fechaExp = trim($fechaExp);
        if (preg_match('/^([0-9]{4})\-([0-1][0-9])\-([0-3][0-9])T([0-2][0-9])\:([0-5][0-9])$/', $fechaExp, $matches)) {
            list($dt, $Y, $m, $d, $H, $M) = $matches;
            if (!(checkdate($m, $d, $Y) && $H >= 0 && $H <= 23 && $M >= 0 && $M <= 59 ))
                throw new GSignIntegError("La fecha/hora \"$fechaExp\" no es válida");
            $this->__fechaExp = $fechaExp;
            $this->__tiempoExp = null;
            $tsNow = time();
            
            $tsExp = mktime($H, $M, 0, $m, $d, $Y);
            
            $delta = ceil(($tsExp - $tsNow) / 60);
            
            if ($delta < 120)
                throw new GSignIntegError('El PAM no puede expirar en menos de dos horas - Ahora->'.$tsNow .' - Fin PAM'.$tsExp.' -> '.$H.', '.$M.', 0, '.$m.', '.$d.', '.$Y);
        }else{
            throw new GSignIntegError('La fecha/hora debe tener formato ISO (AAAA-mmm-ddTHH:MM)');
        }
    }

    /**
     *   Método para obtener la fecha/hora en la que expira el PAM.
     *   @return string Fecha/Hora en formato ISO sin segundos (AAAA-mmm-ddTHH:MM)
     */
    function getFechaExpiracion() {
        return $this->__fechaExp;
    }

    /**
    *   Método para establecer el tiempo de vigencia de un PAM.
    *   @param integer Número de minutos que durará el PAM a partir de su fecha de creación.
    *   Nota: setFechaExpiracion y setTiempoExpiracion son mutuamente excluyentes.
    */
    function setTiempoExpiracion($minutos){
        if( !is_numeric($minutos) && !ctype_digit($minutos) )
            throw new GSignIntegError('Minutos debe ser un número entero');
        else if ($minutos < 120)
            throw new GSignIntegError('El pam debe durar más de 120 minutos');
        $this->__tiempoExp = $minutos;
    }

    /**
    *   Método para establecer el tiempo de vigencia de un PAM.
    *   @param integer Número de minutos que durará el PAM a partir de su fecha de creación.
    *   @return string Fecha/Hora en formato ISO sin segundos (AAAA-mmm-ddTHH:MM)
    */
    function getTiempoExpiracion(){
        return $this->__tiempoExp;
    }

    /**
    *   Método para establecer el número maximo de notificaciones por Correo electrónico que se le enviarán al participante.
    *   @param integer Número máximo de notificaciones.
    */
    function setMaxNotificaciones($maxNotif){
        $this->__maxNotificaciones = $maxNotif;
    }

    /**
    *   Método para obtener el número maximo de notificaciones por Correo electrónico que se le enviarán al participante.
    *   @return integer Número máximo de notificaciones
    */
    function getMaxNotificaciones(){
        return $this->__maxNotificaciones;
    }

    /**
    *   Método para establecer el tipo de PAM.
    *   @param integer El tipo del PAM a crear. Puede ser cualquiera de las siguientes constantes:
        <ul>
            <li>PAM::OBLIGATORIO: El PAM sólo se completa si todos firman</li>
            <li>PAM::MIN_OBLIGATORIO: El PAM se completa al recibir un número determinado de firmas</li>
            <li>PAM::MIN_OBLIGATORIO_LIMITADO: El PAM se completa después de recibir un número mínimo de firmas más un tiempo de tolerancia</li>
        </ul>
    */
    function setTipoPam($tipoPam){
        $this->__tipoPam = $tipoPam;
    }

    /**
    *   Método para obtener el tipo de PAM.
    *   @return integer El tipo de pam.
    */
    function getTipoPam(){
        return $this->__tipoPam;
    }

    /**
    *   Método para establecer el número mínimo de firmas requeridas para completar el PAM.
    *   @param integer Número de minutos que durará el PAM a partir de su fecha de creación.
    *   @return string Fecha/Hora en formato ISO sin segundos (AAAA-mmm-ddTHH:MM)
    */
    function setMinFirmas($minFirmas){
        $this->__minFirmas = $minFirmas;
    }

    /**
    *   Método para establecer el tiempo de vigencia de un PAM.
    *   @param integer Número de minutos que durará el PAM a partir de su fecha de creación.
    *   @return string Fecha/Hora en formato ISO sin segundos (AAAA-mmm-ddTHH:MM)
    */
    function getMinFirmas(){
        return $this->__minFirmas;
    }

    /**
    *   Método para establecer el tiempo de tolerancia de un PAM Mínimo Obligatorio Limitado (PAM::MIN_OBLIGATORIO_LIMITADO).
    *   @param integer Minutos de tolerancia después de recabar el mínimo de firmas.
    */
    function setTolerancia($tolerancia){
        $this->__tolerancia = $tolerancia;
    }

    /**
    *   Método para obtener del tiempo de tolerancia de un PAM Mínimo Obligatorio Limitado.
    *   @return integer Tiempo de tolerancia en minutos.
    */
    function getTolerancia(){
        return $this->__tolerancia;
    }

    /**
    *   Método para establecer si el PAM necesita recabar las firmas de manera secuencial.
    *   @param integer Debe ser alguna de las siguientes constantes: PAM::SIN_SECUENCIA, PAM::SECUENCIA
    */
    function setSecuencia($secuencia){
        $this->__secuencia = $secuencia;
    }

    /**
    *    Método para obtener si el PAM necesita recabar las firmas de manera secuencial.
    *   @return integer Puede ser: PAM::SIN_SECUENCIA, PAM::SECUENCIA
    */
    function getSecuencia(){
        return $this->__secuencia;
    }

    /**
    *   Método para agregar un participante al PAM.
    *   @param string El número serial del certificado del participante en sistema hexadecimal.
    *   @param integer El rol que desempeña el participante en el PAM. Debe ser una de las siguientes constantes: PAM::FIRMANTE, PAM::DESTINATARIO, PAM::REVISOR, PAM::TESTIGO
    */
    function addParticipante($serialCertPart, $rolId){
        if( $this->getSerialIniciador() == null && count($this->__participantes)==0  )
            $this->setSerialIniciador($serialCertPart);
        if( in_array($serialCertPart, $this->__seriales) )
            throw new GSignIntegError("Ya se había agregado un participante con el serial \"$serialCertPart\"");
        $this->__participantes[] = array($serialCertPart, $rolId);
        $this->__seriales[] = $serialCertPart;
    }

    /**
    *   Método para eliminar todos los participantes del PAM.
    */
    function clearParticipantes(){
        $this->__participantes[] = array();
        $this->setSerialIniciador(null);
    }

    /**
    *   Método para establecer en una matriz todos los participantes del PAM,
    *   @param array<array> Matriz de n renglones y 2 columnas. La primer columna es el serial del participante y la segunda el rolId.
    *      conforme a documentación del método PAM::addParticipante.
    */
    function setParticipantes($participantes){
        $this->setSerialIniciador(null);
        foreach ($participantes as $p) {
            if (count($p) != 2)
                throw new GSignIntegError('Cada participante debe ser un array de 2 elementos (serialCertPart, $rolId)');
            $this->addParticipante($p[0], $p[1]);
        }
    }

    /**
    *   Método para obtener la lista de participantes en una matriz.
    *   @return string Matriz de n renglones y 2 columnas. La primer columna es el serial del participante y la segunda el rolId.
    */
    function getParticipantes(){
        return $this->__participantes;
    }

    /**
    *   Método para establecer el ID del documento cargado en el servidor GSign.
    *   @param string ID del documento
    */
    function setDocumentoID($docId){
        $this->__docId = $docId;
    }

    /**
    *   Método para obtener el ID del documento del PAM.
    *   @param string ID del documento
    */
    function getDocumentoID(){
        return $this->__docId;
    }

    /**
    *   Método para establecer el número serial del participante Iniciador, en caso de no establecerse, se utiliza el primer participante
    *   que se haya agregado.
    *   @param string Serial del participante en hexadecimal.
    */
    function setSerialIniciador($serialCert){
        $this->__serialCertIni = $serialCert;
    }

    /**
    *   Método para obtener el número serial del participante Iniciador.
    *   @return string Serial del participante en hexadecimal.
    */
    function getSerialIniciador(){
        return $this->__serialCertIni;
    }

}

/**
 *   @package GSignIntCliente
 *   Clase para comunicarse con el Servicio WEB jsonRPC de GSign.
 *   @throws GSignIntegError
 */
class GSignIntCliente {

    const TIPO_PDF = "PDF";
    const TIPO_P7 = "P7";
    const TIPO_RAM = "RAM";
    const TIPO_GTO = "GTO";

    var $urlServicio = 'https://devgsign.guanajuato.gob.mx/DEVSTARS/GSignQA/webservice/GSignService.php';
    //var $urlServicio = 'https://e-firma.guanajuato.gob.mx/DEVSTARS/Production/webservice/GSignService.php';
	
    /**
    *   Constructor de la clase GSignIntClient
    *   @param string Ruta del certificado de integracion en formato PEM sin encriptar
    */
    function __construct($integPemCert){
        $this->integPemCert = $integPemCert;
    }

    /**
     * Obtiene una evidencia de PAM del servidor y la guarda en el servidor
     * local.
     *
     * @param folio folio del PAM de la evidencia que se quiere traer.
     * @param tipoEvidencia tipo de evidencia a traerse ver constantes.
     * @param serial serial del certificado del participante que quiere traerse
     * la evidencia.
     * @param rutaDescarga ruta del server donde se desea guardar la evidencia
     * descargada:
     * @return Ruta del archivo de evidencia.
     * @throws GSignIntegError
     */
    function getEvidencia($folio, $tipoEvidencia, $serial, $rutaDescarga) {



        if (strlen($folio) != 40) {
            throw new GSignIntegError("Folio no valido");
        }

        if (!ctype_xdigit($serial)) {
            throw new GSignIntegError("Serial del certificado no valido");
        }

        if (!file_exists($rutaDescarga)) {
            if (mkdir($rutaDescarga)) {
                throw new GSignIntegError("La ruta dada no existe y no es posible crearla");
            }
        }

        if (!is_dir($rutaDescarga)) {
            throw new GSignIntegError("La ruta de descarga no es un directorio");
        }

        if (!is_writable($rutaDescarga)) {
            throw new GSignIntegError("No se puede escribir en la ruta especificada");
        }


        if ($tipoEvidencia == self::TIPO_GTO) {
            $extencion = ".gto";
        } else {

            if ($tipoEvidencia == self::TIPO_P7) {
                $extencion = "";
            } else {
                if ($tipoEvidencia == self::TIPO_PDF) {
                    $extencion = ".pdf";
                } else if ($tipoEvidencia == self::TIPO_RAM) {
                    $extencion = "(RAM).pdf";
                } else {
                    throw new GSignIntegError("tipo de evidencia invalido");
                }
            }
        }




        $params = array(
            'folio' => $folio,
            'serial' => $serial,
            'tipo' => $tipoEvidencia
        );

        try {


            $resp = $this->__callMethod('downloadEvidencias', $params);

            $datos = $resp->datos;
            $aux = "";

            if ($tipoEvidencia == self::TIPO_P7) {
                $aux = $rutaDescarga . $folio . "_" . $resp->nombre . $extencion;
            } else {
                $aux = $rutaDescarga . $folio . $extencion;
            }
            $exito = file_put_contents($aux, base64_decode($datos));


            if ($exito) {
                return $aux;
            } else {
                throw new GSignIntegError("No se pudo almacenar archivo en el server local archivo");
            }
        } catch (Exception $e) {
            throw new GSignIntegError($e->getMessage());
        }
    }



    /**
     *   Método para buscar usuarios
     *   @param string Palabras clave a buscar
     *   @param string Campos en lo que se debe realizar la búsqueda separados por comas, pueden ser: serial, name, email, organization, unit.
     *                 Si es null buscará en todos los campos.
     *   @param string Criterio de ordenación. Son uno o varios campos de busqueda mas la palabra ASC, o DESC. Ejemplo: name ASC.
     *                 Si es null ordenará por nombre de forma ascendente.
     *   @param integer Número máximo de resultados.
     *   @param offset Número de resultados a saltar. Útil para hacer paginado.
     *   @return object[] Array de objetos con los detalles de los usuarios encontrados.
     *                    Cada objeto contiene los siguientes atributos: serial, nombre, email, organizacion, unidad.
     */
    function buscarUsuarios($filtro, $camposBusqueda = 'serial, nombre, email, organizacion, unidad, rfc, curp, id', $orden = 'nombre', $limite = 10, $offset = 0) {
        if ($camposBusqueda === null)
            $camposBusqueda = 'serial, nombre, email, organizacion, unidad, rfc, curp, id';
        if ($orden === null)
            $orden = 'nombre';
        $camposBusqueda = strtolower(trim($camposBusqueda));
        if (is_string($camposBusqueda) && strlen($camposBusqueda) == 0)
            throw new GSignIntegError('Los campos de búsqueda no pueden ser una cadena vacía');
        $arrCamposBusqueda = preg_split("/\,\s*/", $camposBusqueda);
        $arrCampos = array('serial', 'nombre', 'email', 'organizacion', 'unidad','rfc','curp','id');
        foreach ($arrCamposBusqueda as $c) {
            if (!in_array($c, $arrCampos))
                throw new GSignIntegError("El campo de búsqueda \"$c\" no es válido");
        }
        $orden = strtolower(trim($orden));
        if (is_string($orden) && strlen($orden) == 0)
            throw new GSignIntegError('Los campos de ordenación no pueden ser una cadena vacía');
        $arrOrden = preg_split("/\,\s*/", $orden);
        foreach ($arrOrden as $o) {
            preg_match("/^([A-z]+)\s+(asc|desc)$|^([A-z]+)$/", $o, $matches);
            if (count($matches) == 0)
                throw new GSignIntegError("El criterio de ordenación \"$o\", no es válido");
            if (count($matches) == 2)
                $o = $matches[1];
            if (count($matches) == 3) {
                $d = $matches[2];
                if ($d != 'asc' && $d != 'desc')
                    throw new GSignIntegError("El criterio de ordenación \"$o\", no es válido");
                $o = $matches[1];
            }
            if (!in_array($o, $arrCampos))
                throw new GSignIntegError("El campo de ordenación \"$o\" no es válido");
        }
        if (!( is_int($limite) && $limite > 0 ))
            throw new GSignIntegError("Límite debe ser un número entero mayor que 0.");
        if (!( is_int($offset) && $offset >= 0 ))
            throw new GSignIntegError("Offset debe ser un número entero igual o mayor que 0.");
        $response = $this->__callMethod('BuscarUsuariosV2', array(
            'valorBusqueda' => $filtro,
            'orden' => $orden,
            'camposBusqueda' => $camposBusqueda,
            'offset' => $offset,
            'limit' => $limite,
        ));
        return $response;
    }

    /**
     *   Metodo para abreviar busquedas de usuario. Internamente llama buscarUsuarios pero
     *   automáticamente devuelve el primero o null si no encuentra nada.
     *   @param string Palabras clave a buscar
     *   @param string Campos en lo que se debe realizar la búsqueda separados por comas, pueden ser: serial, name, email, organization, unit.
     *                 Si es null buscará en email.
     *   @param string Criterio de ordenación. Son uno o varios campos de busqueda mas la palabra ASC, o DESC. Ejemplo: name ASC.
     *                 Si es null ordenará por nombre de forma ascendente.
     *   @return object El objeto con los datos del usuario encontrado o null.
     */
    function buscarUsuario($filtro, $camposBusqueda = 'rfc', $orden = 'nombre') {
        if ($camposBusqueda === null)
            $camposBusqueda = 'serial, nombre, email, organizacion, unidad, rfc, curp, id';
            
        if ($orden === null)
            $orden = 'nombre';
        $result = $this->buscarUsuarios($filtro, $camposBusqueda, $orden, 1, 0);
        if (count($result) == 0)
            return null;
        else
            return $result[0];
    }

    /*
    *   Método para crear un PAM
    *   @param PAM El objeto PAM correctamente configurado.
    *   @return string El folio del PAM que fue creado. En caso de error lanza una excepción de tipo GSignIntegError.
    */
    function crearPAM($objPAM){
        //echo json_encode($objPAM)."\n";
        if (!$objPAM->getDocumentoID())
            throw new GSignIntegError('No se ha establecido un ID de documento');
        if (count($objPAM->__participantes) == 0)
            throw new GSignIntegError('El PAM no tiene participantes');
        if( !in_array($objPAM->getSerialIniciador(), $objPAM->__seriales) )
            throw new GSignIntegError('El serial del iniciador no se encuentra en los seriales de los participantes.');
        $serialInit = $objPAM->getSerialIniciador();
        if ($serialInit == null)
            throw new GSignIntegError('Se requiere especificar el serial del certificado del iniciador');
        $serialInitExists = False;
        $participantes = array();
        foreach ($objPAM->__participantes as $p) {
            if ($serialInit == $p[0])
                $serialInitExists = True;
            $participantes[] = array(
                'serial' => $p[0],
                'Role' => $p[1]
            );
        }

        if (!$serialInitExists)
            throw new GSignIntegError('El serial del certificado del iniciador no existe en la lista de participantes');
        $params = array(
            'fechaExpiracion' => $objPAM->getFechaExpiracion(),
            'tiempoExpiracion' => $objPAM->getTiempoExpiracion(),
            'mensaje' => $objPAM->getAsuntoCorreo(),
            'minimoDeFirmas' => $objPAM->getMinFirmas(),
            'numeroNotificaciones' => $objPAM->getMaxNotificaciones(),
            'tipoPamId' => $objPAM->getTipoPam(),
            'secuencia' => $objPAM->getSecuencia() ? 1 : 0,
            'tolerancia' => $objPAM->getTolerancia(),
            'participantes' => $participantes,
            'serialCertificado' => $objPAM->getSerialIniciador(),
            'documentoId' => $objPAM->getDocumentoID(),
            'DisponibilidadPublico' => $objPAM->getDisponibilidadPublico()
        );
        $resp = $this->__callMethod('crearPAM', $params);
        $folio = $resp->resultado;

        if (strlen($folio) != 64) {
            throw new Exception("Error al  obtener el folio del PAM");
        } else {
            return $folio;
        }
    }

    /**
     *   Este método permite enviar un documento que posteriormete será utilizado para crear un PAM.
     *   <p>
     *   Si el documento es muy
     *   grande y se obtiene un error directamente de php es necesario modificar los siguientes
     *   parámetros en el archivo php.ini:
     *       <ul>
     *           <li>upload_max_filesize = 30M
     *           <li>post_max_size = 30M
     *           <li>max_execution_time = 1800
     *       </ul>
     *
     *   O bien, en el archivo .htaccess agregar los siguientes parámetros:
     *       <ul>
     *          <li>php_value upload_max_filesize 30M
     *           <li>php_value post_max_size 30M
     *           <li>php_value max_execution_time 1800
     *       </ul>
     *
     *   donde XXX es el tamaño máximo de los archivos.
     *
     *   <p>
     *   Nota: Solo se permiten archivos con las siguientes extensiones: *.jpg, *jpeg, *.png, *.pdf, *.txt, *.docx, *.ppt, *.pptx, *.xls,
     *          *.xlsx, *.ods, *.csv, *.odt, *.doc, *.rar, *.7z, *.zip, *.xml, *.rtf.
     *
     *   @param string Ruta local del documento a enviar.
     *   @return string ID del documento enviado al servidor. Este id debe ser enviado a un objeto crearPAM por medio del método "setDocumentoId".
     */
    function enviarDocumento($rutaDocumento) {
        if (!is_file($rutaDocumento))
            throw new GSignIntegError("El documento en la ruta \"$rutaDocumento\" no existe.");
        $extValidas = explode(',', 'jpg,jpeg,png,pdf,txt,docx,ppt,pptx,xls,xlsx,ods,csv,odt,doc,rar,7z,zip,xml,rtf');
        $info = pathinfo($rutaDocumento);
        $ext = $info['extension'];
        $ext = strtolower($ext);
        if (!in_array($ext, $extValidas))
            throw new GSignIntegError("El documento " . basename($rutaDocumento) . " no contiene una extensión permitida");
        if (filesize($rutaDocumento) > 1024 * 1024 * 20)
            throw new GSignIntegError("El documento no debe medir mas de 20 megas.");
        $response = $this->__callMethod('subirDocumento', array(
            'nombreDocumento' => basename($rutaDocumento),
            'datosDocumento' => str_replace("\n", '', base64_encode(file_get_contents($rutaDocumento)))
        ));
        return $response->uid;
    }

     /**
     * Método para traer la información de un PAM relativa a un participante en
     * particular.
     *
     * @param folio folio del PAM del cual se quiere obtener la información.
     * @param serial serial del certificado del participante del PAM del cual se
     * quiere obtener la información.
     * @return Array descriptivo información del PAM representado de la siguiente manera
     * <ul>
     * <li>'Folio' folio del PAM.</li>
     * <li>'NombreAcuerdo' Nombre del documento.</li>
     * <li>'Sha1Documento' sha1 del documento ejp: 'ECEDCB33203277BCCCB1E8409D4BAE24B93BF3D5'.</li>
     * <li>'RequerimientoFirma' Tipo de PAM ejemplo Obligatorio, mínimo Obligatorio o mínimo obligatorio limitado.</li>
     * <li>Vigencia_Ex'   Duracion del PAM  ejmp '2 hrs 10 min'.</li>
     * <li>'TiempoRestante' Tiempo restante del PAM  '2 hrs 9 min'.</li>
     * <li>'Tolerancia'  Tolerancia  del PAM de TIPO  mínimo obligatorio limitado ,regresa -1 en caso de no estar establecido.
     * <li>'MinimoFirmas'  Mínimo de firmas del de TIPO mínimo obligatorio, mínimo obligatorio limitado ,regresa -1 en caso de no estar establecido.
     * <li>'Notificaciones'  Número maximo de notificciones del PAM.</li>
     *<li> 'Estatus'  Estatus del PAM 'En proceso, completado,declinado,cancelado'.</li>
     * <li>'Secuencia'  Indica si el PAM tiene o  no secuencia.</li>
     * <li>'Iniciador' Usuario iniciador del PAM ejp. 'Rogelio Emmanuel Sanchez Lopez'.</li>
     * <li>'PuedoFirmar'  Indica si el usuario puede firmar o declinar el PAM en el momento de la consulta :true o false.</li>
     * <li>'FechaInicioUTC'  Fecha de inicio UTF del PAM en formato '24/09/2013 15:11:38'.</li>
     * <li>'FechaExpiracionUTC'   Fecha de inicio UTF del PAM en formato '24/09/2013 17:21:38'.</li>
     * <li>'FechaTerminoUTC'  Fecha de Termino UTF del PAM en formato '24/09/2013 17:21:38'.</li>
     * <li>'TieneSecuencia'  Mensaje 'PAM con secuencia de firmado'.</li>
     * <li>'RolUsuarioActual'  Rol del usuario en el PAM ejp: 'Firmante'.</li>
     * <li>'EvidenciaGenerada'  indica si el PAM tiene evidencia PDF.</li>
     * <li>'EvidenciaGeneradaExt'  indica si el PAM tiene evidencia GTO.</li>
     * <li>'EvidenciaGeneradaPKCS7'  indica si el PAM tiene evidencia P7.</li>
     * <li>'TieneRAM'  indica si el PAM tiene evidencia de declinación.</li>
     * <li>'NoSecuencia'  secuencia del usuario en el PAM.</li>
     * <li>'DisponibilidadPublico'  indica si la evidencia estará disponible en sitio publico cuando tiene un codigo qr generado.</li>
     *</ul>
     *
     */
    function getPamInfo($folio, $serialParticipante) {

        $response = $this->__callMethod('getPAMInfoInteg', array(
            'folio' => $folio,
            'serial' => $serialParticipante
        ));
        return $response;
    }

      /**
     * Método para traer la información de los participantes de un PAM.
     *
     * @param folio folio del PAM del cual se quiere obtener la información.
     * @param serial serial del certificado del participante del PAM del cual se
     * quiere obtener la información.
     * @return array cullos elementos son un  array descriptivo de los participantes del PAM con el siguiente formato:
     * <ul>
     * <li>'Nombre' nombre del participante.</li>
     * <li>'Organizacion' organizacion  del participante.</li>
     * <li>'unidad' unidad del participante.</li>
     * <li>'RutaAvatarCompleta' Avatar del participante en formato B64.</li>
     * <li>'Rol'   Rol del usuario en el PAM.</li>
     * <li>'Firma' tipo de firma (sin firmar, conformidad,delinación) y hora en que se firmo el PAM.</li>
     * <li>'MotivoFirma'  Motivo de firma o declinacion del PAM.</li>
     * <li>'fechaPrimerIngresoUTC'   Fecha en el que usuario ingreso por primera ves a ver la información del PAM.</li>
     * <li>'Secuencia'   Secuencia del Participante en el PAM 0 en caso de ser un PAM sin secuencia.</li>
     *</ul>
     */
    function getParticipantesPam($folio, $serialParticipante) {

        $response = $this->__callMethod('getParticipantesPAMInteg', array(
            'folio' => $folio,
            'serial' => $serialParticipante
        ));
        return $response;
    }

    function getEstatusPAM() {

    }

    /**
    *  Este método permite obtener un ID de documento antes de ser envíado, con la finalidad de utilizarlo en función "$.gsUpload"
    *  del pulgin jquery "GSDialogofirma.js" y posteriormente como parámetro del método setDocumentoId al crear el PAM.
    *
    *   @return string ID del documento que se enviuará al servidor.
    */
    function getDocumentoId(){
        $response = $this->__callMethod('getDocumentoId', array());
        return $response->documentoId;
    }

    /**
    *  Este método verifica que un documento haya sido enviado correctamente usando $.gsUpload.
    *
    *   @param string documentoId El ID del documento devuelto por getDocumentoId.
    *   @return boolean Devuelve True si el documento existe, False en caso contrario.
    */
    function verificarDocumento($documentoId){
        $response = $this->__callMethod('verificarDocumento', array(
            'documentoId'=>$documentoId
        ));
        return $response->existe;
    }

    /**
    *  Este método verifica que un documento haya sido enviado correctamente usando $.gsUpload y devuelve el nombre del archivo.
    *
    *   @param string documentoId El ID del documento devuelto por getDocumentoId.
    *   @return string Devuelve el nombre del documento enviado o una cadena vacía si el documento no fue enviado correctamente.
    */
    function getNombreDocumento($documentoId){
        $response = $this->__callMethod('getNombreDocumento', array(
            'documentoId'=>$documentoId
        ));
        return $response->nombreDocumento;
    }

    /**
    *   Función para enviar mensajes jsonRPC
    *   @param string Nombre del método del jsonRPC
    *   @param array  Array asociativo con los parámetros a enviar al jsonRPC
    *   @return array Respuesta del jsonRPC
    */
    public function __callMethod($method, $params){
        $post = array();
        $post['method'] = $method;
        $post['params'] = json_encode($params);
        $postId = time();
        $post['id'] = $postId;
        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, $this->urlServicio);
        curl_setopt($ch, CURLOPT_HEADER, false);
        curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
        curl_setopt($ch, CURLOPT_SSLCERT, $this->integPemCert);
        curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, false);
        curl_setopt($ch, CURLOPT_POST, 1);
        curl_setopt($ch, CURLOPT_POSTFIELDS, $post);
		curl_setopt ($ch, CURLOPT_SSLVERSION, 6);
        curl_setopt($ch, CURLOPT_BINARYTRANSFER, 1);
        curl_setopt($ch, CURLOPT_TIMEOUT, 1800);

        curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
        $output = curl_exec($ch);
        $errorMsg = curl_error($ch);
        curl_close($ch);
        if ($errorMsg)
            throw new GSignIntegError($errorMsg);
        $response = json_decode($output);

        if ($response === NULL)
            throw new GSignIntegError($output);
        if (!is_object($response))
            throw new GSignIntegError($output);
        if ($response->id != $postId)
            throw new GSignIntegError($errorMsg);
        if (property_exists($response, 'error'))
            throw new GSignIntegError($response->error);
        return $response->result;
    }

    /**
     *   Función para enviar mensajes jsonRPC con un archivo adjunto
     *   @param string Nombre del método del jsonRPC
     *   @param array  Array asociativo con los parámetros a enviar al jsonRPC
     *   @param string Ruta del archivo que se desea subir
     *   @return mixed Respuesta del jsonRPC
     */
    public function __sendMethodWithFile($method, $params, $filePath = null) {
        $post = array();
        $post['method'] = $method;
        $post['params'] = json_encode($params);
        $post['file'] = "@$filePath";
        $postId = time();
        $post['id'] = $postId;
        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, $this->urlServicio);
        curl_setopt($ch, CURLOPT_HEADER, false);
        curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
        curl_setopt($ch, CURLOPT_SSLCERT, $this->integPemCert);
        curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, false);
        curl_setopt($ch, CURLOPT_POST, 1);
        curl_setopt($ch, CURLOPT_POSTFIELDS, $post);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
        curl_setopt($ch, CURLOPT_BINARYTRANSFER, 1);
        curl_setopt($ch, CURLOPT_TIMEOUT, 1800);
        $output = curl_exec($ch);
        $errorMsg = curl_error($ch);
        curl_close($ch);
        if ($errorMsg)
            throw new GSignIntegError($errorMsg);
        $response = json_decode($output);
        if (json_last_error() != 0)
            throw new GSignIntegError($output);
        if (!is_object($response))
            throw new GSignIntegError($output);
        if ($response->id != $postId)
            throw new GSignIntegError($errorMsg);
        if (property_exists($response, 'error'))
            throw new GSignIntegError($response->error);
        return $response->result;
    }

    public function __callMethodRaw($method, $params){
        $post = array();
        $post['method'] = $method;
        $post['params'] = json_encode($params);
        $postId = time();
        $post['id'] = $postId;
        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, $this->urlServicio);
        curl_setopt($ch, CURLOPT_HEADER, false);
        curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
        curl_setopt($ch, CURLOPT_SSLCERT, $this->integPemCert);
        curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, false);
        curl_setopt($ch, CURLOPT_POST, 1);
        curl_setopt($ch, CURLOPT_POSTFIELDS, $post);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
        $output = curl_exec($ch);
        $errorMsg = curl_error($ch);
        curl_close($ch);
        if ($errorMsg)
            throw new GSignIntegError($errorMsg);
        return $response->result;
    }

}

?>
