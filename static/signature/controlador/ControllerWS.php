<?php

error_reporting(E_ALL);
ini_set('display_errors', 1);

/**
*   @package GSignIntCliente
*
*/

class GSignControladorIntegError extends Exception {}

/**
 *   @package GSignIntCliente
 *   Clase para comunicarse con el Servicio WEB jsonRPC de GSign.
 *   @throws GSignControladorIntegError
 */
class GSignControladorCliente {
  //var $urlServicio = 'https://e-firma.guanajuato.gob.mx/DEVSTARS/Production/webservice/GSignService.php';
  var $urlServicio = 'https://devgsign/DEVSTARS/GSignQA/webservice/GSignService.php';
	public $referencia;
	public $certificado;
	public $OCSP;
	public $cadenaOriginal;
	public $codificacionOriginal;
	public $firmaDigitalCadena;
	public $tsa;
	public $pamFolio;
	public $razon;
	public $clientSerial;
  public $tipoFirma;

  /**
  *   Constructor de la clase GSignIntClient
  *   @param string Ruta del certificado de integracion en formato PEM sin encriptar
  */
  function __construct($integPemCert){
    $this->integPemCert = $integPemCert;
  }

  /****INICIO nueva integracion****************/

  function setPamFolio ( $__pamFolio ) {
    $this->pamFolio = $__pamFolio;
  }

  function getPamFolio () {
    return $this->PamFolio;
  }

  function setRazon ( $__razon ) {
    $this->razon = $__razon;
  }

  function getRazon () {
    return $this->razon;
  }

  function setClientSerial ( $__clientSerial ) {
    $this->clientSerial = $__clientSerial;
  }

  function getClientSerial () {
    return $this->clientSerial;
  }

  function setOCSP ( $__ocsp ) {
    $this->OCSP = $__ocsp;
  }

  function getOCSP () {
    return $this->OCSP;
  }

  function setCertificado ( $__certificado ) {
    $this->certificado = $__certificado;
  }

	function getCertificado () {
    return $this->certificado;
  }

  function setReferencia ( $__referencia ) {
    $this->referencia = $__referencia;
  }

  function getReferencia () {
    return $this->referencia;
  }

  function setCadenaOriginal ( $__cadenaOriginal ) {
    $this->cadenaOriginal = $__cadenaOriginal;
  }

  function getCadenaOriginal () {
    return $this->cadenaOriginal;
  }

  function setCodificacionCadenaOriginal ( $__codificacionCadenaOriginal ) {
    $this->codificacionCadenaOriginal = $__codificacionCadenaOriginal;
  }

	function getCodificacionCadenaOriginal () {
    return $this->codificacionCadenaOriginal;
  }

  function setTipoFirma ( $__tipoFirma )
  {
    $this->tipoFirma = $__tipoFirma;
  }

  function getTipoFirma ()
  {
    return $this->tipoFirma;
  }

  /*
  $WS->setFirmaDigitalCadena($firma);
	$WS->setTSA($strTSA);
  */

  function setFirmaDigitalCadena ( $__firmaDigitalCadena ) {
    $this->firmaDigitalCadena = $__firmaDigitalCadena;
  }

	function getFirmaDigitalCadena () {
    return $this->firmaDigitalCadena;
  }

  function setTSA ( $__tsa ) {
    $this->tsa = $tsa;
  }

  function getTSA () {
    return $this->tsa;
  }

  function getDer ( $strDigestion ) {
    $params = array(
      'digest' => $strDigestion
    );

    try {
      $resp = $this->__callMethod('getDigestVector', $params);
    }
    catch (Exception $e) {
      throw new GSignControladorIntegError($e->getMessage());
    }
    return $resp;
  }

  function decodificaCertificado () {
    $params = array(
      'OCSP'        => $this->OCSP,
      'Certificado' => $this->certificado
    );

    try {
      $resp = $this->__callMethod('getCertificateDetails', $params);
    }
    catch (Exception $e) {
      throw new GSignControladorIntegError($e->getMessage());
    }

    return $resp;
  }


  function firmaExtendida () {
    $params = array(
            'CadenaOriginal'             => $this->cadenaOriginal,
            'CodificacionCadenaOriginal' => $this->codificacionCadenaOriginal,
            'FirmaDigitalCadena'         => $this->firmaDigitalCadena,
            'Certificado'                => $this->certificado,
            'Referencia'                 => $this->referencia,
            'pamFolio'                   => $this->pamFolio,
            'clientSerial'               => $this->clientSerial,
            'razon'                      => $this->razon,
            'tipoFirma'                  => $this->tipoFirma);
    try {
      $resp = $this->__callMethod('FirmaExtendida', $params);
    }
    catch (Exception $e) {
      throw new GSignControladorIntegError($e->getMessage());
    }
    return $resp;
  }

  function getHashPAM ()
  {
  	$params = array(
      'pamFolio'     => $this->pamFolio,
      'clientSerial' => $this->clientSerial,
    );

    try
    {
		  $resp = $this->__callMethod('getHashPAM', $params);
    }
    catch (Exception $e)
    {
      throw new GSignControladorIntegError($e->getMessage());
    }

    return $resp;
  }

  /****FIN nueva integracion****************/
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
  * @throws GSignControladorIntegError
  */

  /**
  *   Función para enviar mensajes jsonRPC
  *   @param string Nombre del método del jsonRPC
  *   @param array  Array asociativo con los parámetros a enviar al jsonRPC
  *   @return array Respuesta del jsonRPC
  */
  public function __callMethod ( $method, $params )
  {
    $post = array();
    $post['method'] = $method;
    $post['params'] = json_encode($params);
    $postId         = time();
    $post['id']     = $postId;

    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $this->urlServicio);
    curl_setopt($ch, CURLOPT_HEADER, false);
    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
    curl_setopt($ch, CURLOPT_SSLCERT, $this->integPemCert);
    curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, false);
    curl_setopt($ch, CURLOPT_POST, 1);
    curl_setopt($ch, CURLOPT_POSTFIELDS, $post);
    curl_setopt($ch, CURLOPT_BINARYTRANSFER, 1);
    curl_setopt($ch, CURLOPT_TIMEOUT, 1800);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);

    $output   = curl_exec($ch);
    $errorMsg = curl_error($ch);
    curl_close($ch);
    if ($errorMsg)
      throw new GSignControladorIntegError($errorMsg);
    $response = json_decode($output);

    if ( $response === NULL )
      throw new GSignControladorIntegError($output);
    if ( !is_object($response) )
      throw new GSignControladorIntegError($output);
    if ( $response->id != $postId )
      throw new GSignControladorIntegError($errorMsg);
    if ( property_exists($response, 'error') )
      throw new GSignControladorIntegError($response->error);
    return $response->result;
  }

  /**
  *   Función para enviar mensajes jsonRPC con un archivo adjunto
  *   @param string Nombre del método del jsonRPC
  *   @param array  Array asociativo con los parámetros a enviar al jsonRPC
  *   @param string Ruta del archivo que se desea subir
  *   @return mixed Respuesta del jsonRPC
  */
  public function __sendMethodWithFile ( $method, $params, $filePath = null )
  {
    $post = array();
    $post['method'] = $method;
    $post['params'] = json_encode($params);
    $post['file']   = "@$filePath";
    $postId         = time();
    $post['id']     = $postId;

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

    $output   = curl_exec($ch);
    $errorMsg = curl_error($ch);
    curl_close($ch);
    if ($errorMsg)
      throw new GSignControladorIntegError($errorMsg);

    $response = json_decode($output);
    if ( json_last_error() != 0 )
      throw new GSignControladorIntegError($output);
    if (!is_object($response))
      throw new GSignControladorIntegError($output);
    if ($response->id != $postId)
      throw new GSignControladorIntegError($errorMsg);
    if (property_exists($response, 'error'))
      throw new GSignControladorIntegError($response->error);
    return $response->result;
  }

  public function __callMethodRaw ( $method, $params )
  {
    $post = array();
    $post['method'] = $method;
    $post['params'] = json_encode($params);
    $postId         = time();
    $post['id']     = $postId;

    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $this->urlServicio);
    curl_setopt($ch, CURLOPT_HEADER, false);
    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
    curl_setopt($ch, CURLOPT_SSLCERT, $this->integPemCert);
    curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, false);
    curl_setopt($ch, CURLOPT_POST, 1);
    curl_setopt($ch, CURLOPT_POSTFIELDS, $post);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
    curl_setopt($ch, CURLOPT_SSLVERSION,3);
    $output = curl_exec($ch);
    $errorMsg = curl_error($ch);
    curl_close($ch);
    if ($errorMsg)
      throw new GSignControladorIntegError($errorMsg);
    return $response->result;
  }

}


if ( strcmp($_SERVER['REQUEST_METHOD'],'POST') == 0)
{
  $RutaCertificadoPEM = "";
  $WS                 = new GSignControladorCliente($RutaCertificadoPEM);
  $strMetodo          = $_POST["metodo"];

  if ( isset($_POST["cert"]) )
  {
		$strCertificado = htmlentities($_POST["cert"]);
	 	$WS->setCertificado($strCertificado);
	}

  if ( isset($_POST["referencia"]) )
  {
  	$strReferencia = htmlentities($_POST["referencia"]);
		$WS->setReferencia($strReferencia);
	}

  if ( $strMetodo == 'der' )
  {
	  $strDigestion   = htmlentities($_POST["digest"]);
   	$resultado      = $WS->getDer($strDigestion);
   	$iEstado        = 0;
   	$strDescription = "Satisfactorio";

    if ( strlen($resultado) == 0 )
    {
	    $iEstado        = 99;
   		$strDescription = "No se obtuvo vector de firma";
		}

    echo("{\"state\":$iEstado,\"description\":\"$strDescription\",\"data\":\"$resultado\"}");
	}
	else if ( $strMetodo == 'decodecert' )
  {
	  $bOCSP = strcmp($_POST["ocsp"],"true") == 0 ? 2 : 1;

    $WS->setOCSP($bOCSP);
	  $resultado = $WS->decodificaCertificado();
	  $resultado = json_decode($resultado);
	  $resultado = "{\"state\":\"" . $resultado->State . "\",\"description\":\""
                    . $resultado->Description . "\",\"hexSerie\":\"" . $resultado->HexSerie
                    . "\",\"notBefore\":\"" . $resultado->StrBegin . "\",\"notAfter\":\""
                    . $resultado->StrEnd . "\",\"subjectName\":\"" . $resultado->SubjectCn
                    . "\",\"subjectEmail\":\"" . $resultado->SubjectEmail . "\",\"subjectOrganization\":\""
                    . $resultado->SubjectOrganization . "\",\"subjectDepartament\":\""
                    . $resultado->SubjectDepartament . "\",\"subjectState\":\""
                    . $resultado->SubjectState . "\",\"subjectCountry\":\"" . $resultado->SubjectCountry
                    . "\",\"subjectRFC\":\"" . $resultado->SubjectRFC . "\",\"subjectCURP\":\""
                    . $resultado->SubjectCurp . "\",\"issuerName\":\"" . $resultado->IssuerCn
                    . "\",\"issuerEmail\":\"" . $resultado->IssuerEmail . "\",\"issuerOrganization\":\""
                    . $resultado->IssuerOrganization . "\",\"issuerDepartament\":\""
                    . $resultado->IssuerDepartament . "\",\"issuerState\":\"" . $resultado->IssuerState
                    . "\",\"issuerCountry\":\"" . $resultado->IssuerCountry . "\",\"issuerRFC\":\""
                    . $resultado->IssuerRFC . "\",\"issuerCURP\":\"" . $resultado->IssuerCurp
                    . "\",\"publicKey\":\"" . $resultado->PublicKey . "\",\"fingerPrint\":\""
                    . $resultado->FingerPrint . "\",\"transfer\":\"" . $resultado->Id . "\",\"date\":\""
                    . $resultado->StrDate . "\",\"evidence\":\"" . $resultado->Acuse . "\"}";

	  echo $resultado;
  }
  else if ( $strMetodo == 'vector' )
  {
	  $pamFolio          = $_POST["pamFolio"];
	  $clientSerial      = $_POST["clientSerial"];
	  $razon             = $_POST["razon"];
	  $strCadenaOriginal = htmlentities($_POST["vector"]);
	  $tipoFirma         = $_POST["tipoFirma"];
    $firma             = htmlentities($_POST["firma"]);

	  $WS->setCadenaOriginal($strCadenaOriginal);
	  $WS->setCodificacionCadenaOriginal(3);
	  $WS->setFirmaDigitalCadena($firma);
	  $WS->setPamFolio($pamFolio);
	  $WS->setClientSerial($clientSerial);
	  $WS->setRazon($razon);
	  $WS->setTipoFirma($tipoFirma);
    $response = array( "$pamFolio" => $WS->firmaExtendida() );
	  echo	json_encode( $response );
  }
  else if ( $strMetodo == 'getHashPAM' )
  {
    $pamFolio     = $_POST["pamFolio"];
	  $clientSerial = $_POST["clientSerial"];
  	$WS->setPamFolio($pamFolio);
	  $WS->setClientSerial($clientSerial);

    //$resultado = json_decode($WS->getHashPAM());
    $resultado = $WS->getHashPAM();
	  $state     = $resultado->state;
	  $data      = $resultado->data;

    echo("{\"state\":$state,\"data\":\"$data\"}");
  }

}

?>
