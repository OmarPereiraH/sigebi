/*-------------------------------
	GsignApi
	gsign.api.js
	Plugin para la API de Firma Electrónica certificada
	@author Alfredo Berumen Saldivar
	@version 2.0.0
	@author Alfredo Ortiz Arellano
	@version 2.3.1
-------------------------------*/

//Funciones privadas

var XMLHttpFactories = [
	function () {
    	return new XMLHttpRequest();
  	},
  	function () {
    	return new ActiveXObject("Msxml2.XMLHTTP");
  	},
  	function () {
    	return new ActiveXObject("Msxml3.XMLHTTP");
  	},
  	function () {
    	return new ActiveXObject("Microsoft.XMLHTTP");
  	}
];

function getXMLHttpRequest () {
	var xmlhttp = false;
    	for ( var i = 0; i < XMLHttpFactories.length; i++ ) {
        	try {
            	xmlhttp = XMLHttpFactories[i]();
	        }
    		catch (e) {
		    continue;
    	}
    	currentXMLHttpRequest = xmlhttp;
    	break;
	}
    return xmlhttp;
}

function ajaxRequestGsign (opts) {
	var ajaxRequest = getXMLHttpRequest();
	if ( ajaxRequest != null ) {
    	if ( typeof opts.url == "undefined" || opts.url.length == 0 ) {
      		alert("No se ha especificado la url para iniciar la petición");
      	return;
    	}

    	if ( typeof opts.method == "undefined" ) {
      		opts.method = "POST";
    	}

    	//Define el tipo de petición.
    	opts.async = ajaxAsync;

    	try {
      		if ( opts.method.toUpperCase() == "GET" ) {
        		opts.url += "?" + opts.data;
      		}
      		ajaxRequest.open(opts.method, opts.url, opts.async);
      		if ( typeof opts.contentType == "undefined" ) {
        		ajaxRequest.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
      		}
      		else {
        		ajaxRequest.setRequestHeader("Content-Type", opts.contentType);
      		}
      		if ( typeof opts.data != "undefined" ) {
        		if (typeof opts.data == "string") {
          			//ajaxRequest.setRequestHeader("Content-Length", opts.data.length);
        		}
      		}
      		if ( typeof opts.headers != "undefined" ) {
        		if ( !Array.isArray ) {
          			Array.isArray = function (arg) {
            			return Object.prototype.toString.call(arg) === '[object Array]';
          			};
        		}
        		if ( Array.isArray(opts.headers)) {
          			for (var key in opts.headers)
            			ajaxRequest.setRequestHeader(key, opts.headers[key]);
        		}
      		}
	      	//Esto aplica para web browsers viejos
    	  	if ( typeof ajaxRequest.onloadend == "undefined" ) {
        		ajaxRequest.onreadystatechange = function (e) {
          			if ( ajaxRequest.readyState == 4 ) {//Cuando la petición esté terminada
            			if ( ajaxRequest.status == 200 ) { //200 exito
              				if ( typeof opts.success == "function" ) {
                				var data = ajaxRequest.responseText;
                				opts.success(data, ajaxRequest.status, ajaxRequest);
	              			}
    	          			if ( typeof opts.complete == "function" ) {
        	        			var data = ajaxRequest.responseText;
            	    			opts.complete(data, ajaxRequest.status, ajaxRequest);
              				}
            			}
	            		else { //error
    	          			if ( typeof opts.error == "function" ) {
        	        			var data = ajaxRequest.responseText;
            	    			opts.error(data, ajaxRequest.status, ajaxRequest);
              				}
            			}
	          		}
    	    	};
      		}//Aplica para web browsers actuales
			else
			{
				ajaxRequest.onerror = function (event) {
          			var data = event.currentTarget.responseText;
          			var status = event.currentTarget.status;
		          	if ( typeof opts.error != "undefined" ) {
    		        	if ( status == 0 ) {
        		      		data = "Error: Verifique que no tenga un firewall que bloquee la petición o que tenga permiso CORS ";
            			}
            			opts.error(data, status, event.currentTarget);
		          	}
    		      	else {
        		    	alert(data);
          			}
		        };

    		    if ( typeof opts.success == "function" ) {
        			ajaxRequest.onload = function (event) {
            			var data = event.currentTarget.responseText;
		        	    var status = event.currentTarget.status;
        		    	if ( typeof opts.success != "undefined" ) {
			              opts.success(data, status, event.currentTarget);
    	    		    }
        	  		};
        		}
	        	if ( typeof opts.complete == "function" ) {
    	      		ajaxRequest.onloadend = function (event) {
			            var data = event.currentTarget.responseText;
        			    var status = event.currentTarget.status;
		        	    if ( status == 0 ) {
		            		data = "Error: Verifique que no tenga un firewall que bloquee la petición o que tenga permiso CORS ";
	            		}
    	        		if ( typeof opts.complete != "undefined" ) {
        	      			opts.complete(data, status, event.currentTarget);
            			}
          			};
	        	}
    	    	if ( typeof opts.progress != "undefined" ) {
        	  		ajaxRequest.upload.addEventListener("progress", opts.progress, false);
        		}
	        	if ( typeof opts.beforeSend == "function" ) {
    	      		opts.beforeSend();
        		}
	      	}
    	  	if (ajaxAsync) {
        		ajaxRequest.timeout = 300000;
	      	}
    	  	ajaxRequest.send((opts.method.toUpperCase() == "POST" ? opts.data : null));
    	}
	    catch (e) {
			alert("Error: " + e.message);
	    }
	}
}

// End Funciones privadas

// Interfaz  pública
;(function($, window){
	'use strict';

  	var oFirma = new fielnet.Firma({
		subDirectory: gsignSettings.rutaGeneral + 'Scripts' ,
	  	ajaxAsync: true,
	  	controller: gsignSettings.rutaControlador
  	});

	/**
  	* método para firmar sin elemento asignado
  	*
  	* @param  {Object} settings
  	* @return {Object}
  	*/
  	$.firma = function(settings) {
		settings.type = 'firmar';
	  	var popup     = new $.Gsign(settings);
      	var content   = '';
	  	popup.open(content, settings.type);
  	};

  	/**
  	* método para declinar sin elemento asignado
  	*
  	* @param  {Object} settings
  	* @return {Object}
  	*/
  	$.declinacion = function(settings) {
		settings.type = 'declinar';
	  	var popup     = new $.Gsign(settings);
      	var content   = '';
	  	popup.open(content, settings.type);
  	};

  	/**
  	* método para firmar con elemento asignado
  	*
  	* @param  {Object} settings
  	* @return {Object}
  	*/
  	$.fn.firma = function(settings) {
		settings.type = 'firmar';
	  	var selector  = this.selector
	  	var popup     = new $.Gsign(settings);
      	var content   = '';

	  	$(document).on('click.popup', selector, function(e) {
	    	e.preventDefault();
	    	popup.open(content, settings.type, this);
	  	});

	  	return this.each(function() {
			$(this).data('popup', popup);
      	});
  	};

  	/**
  	* método para declinar con elemento asignado
  	*
  	* @param  {Object} settings
  	* @return {Object}
  	*/
	$.fn.declinacion = function(settings) {
		settings.type = 'declinar';
		var selector  = this.selector
		var popup     = new $.Gsign(settings);
        var content   = '';

		$(document).on('click.popup', selector, function(e) {
			e.preventDefault();
			popup.open(content, settings.type, this);
		});

		return this.each(function(){
			$(this).data('popup', popup);
		});
	};

	/**
	 * Clase principal de Gsign API
	 *
	 * @param {Object} settings
	 */
	$.Gsign = function(settings)
	{
		var p = this,
		confidential={
			selectContentFirma : '<button id="gs-selectPfx" type="button" class="gs-btn gsign-select"><span class="select-icon"></span> </button>',
			closeContentFirma : '<button id="cerrarFirma" type="button" class="gs-btn gsign-close"><span class="close-icon"></span> Cerrar</button>',
			signContentFirma : '<button id="gs-firmar" type="submit" class="gs-btn gsign-firmar"><span class="sign-icon"></span> Firmar</button>',
			declineContentFirma : '<button id="gs-declinar" type="submit" class="gs-btn gsign-declinar"><span class="decline-icon"></span> Declinar</button>',
			backClass : 'gsign-back',
			backOpacity : 0.7,
			containerClass : 'gsign-cont',
			markup : '<div class="gsign"><div class="gsign-title" /> <div class="gsign-version" /> <div class="gsign-content"/> </div>',
			contentClass : 'gsign-content',
			titleClass : 'gsign-title',
			signTitleClass :'gsign-sign-title',
			declineTitleClass :'gsign-decline-title',
			preloaderContent : '<p class="gsign-preloader">Cargando ventana de firma</p>',
			activeClass : 'gsign-active',
			hideFlash : false,
			versionClass : 'gsign-version',
			version : 'v si.2.3.1',
			speed : 200,
            width : 550,
			height : 230,
			popupPlaceholderClass : 'gsign-placeholder',
			keepInlineChanges :  true,
			// Contenido
			modal : true,
			content : '<form class="gs-form-horizontal"><div class="gs-form-group"><label for="gs-pfx" class="gs-control-label">Certificado:</label><div class="gs-col-input gsign-certificado"><input name="gs-pfx" id="gs-pfx" accept=".pfx" type="file"> <span id="gs-cert-info"></span> </div></div><div class="gs-form-group"><label for="gsign-password" class="gs-control-label">Contraseña:</label><div class="gs-col-input gsign-password"><input class="gs-form-control" name="gsign-password" id="gsign-password" placeholder="Contraseña" type="password" onkeydown="if (event.keyCode == 13){ $(\'#gs-firmar\').click(); $( \'#gs-firmar\' ).focus(); return false;}" >  <span id="gs-password-info"></span> </div> <input id="gsign-recordar" type="checkbox"> Recordar </div><div class="gs-form-group razon"><label for="agregarRazon" class="gs-control-label">Razón:</label><div class="gs-col-input" id="checkRazon"> <div><textarea id="razonTxt" class="gs-form-control" rows="3" style="display:none;"></textarea></div></div></div> <div class="gsign-success"></div> <div class="gsign-error"></div> </form>',
			declineContent : '<form class="gs-form-horizontal"><div class="gs-form-group"><label for="gs-pfx" class="gs-control-label">Certificado:</label><div class="gs-col-input gsign-certificado"><input name="gs-pfx" id="gs-pfx" accept=".pfx" type="file"> <span id="gs-cert-info"></span> </div></div><div class="gs-form-group"><label for="gsign-password" class="gs-control-label">Contraseña:</label><div class="gs-col-input gsign-password"><input class="gs-form-control" name="gsign-password" id="gsign-password" placeholder="Contraseña" type="password" onkeydown="if (event.keyCode == 13){ $(\'#gs-declinar\').click(); $( \'#gs-declinar\' ).focus(); return false;}"> <span id="gs-password-info"></span> </div> <input id="gsign-recordar" type="checkbox"> Recordar </div><div class="gs-form-group razon"><label for="agregarRazon" class="gs-control-label">Razón:</label><div class="gs-col-input"> <div><textarea id="razonTxt" class="gs-form-control" rows="3" ></textarea></div> </div></div> <div class="gsign-success"></div> <div class="gsign-error"></div> </form>',
			agregarRazonClass: '<input name="agregarRazon" class="agregarRazon" id="agregarRazon" type="checkbox"> Agregar',
			cleanContent : '<div class="gsign-clean"><a id="gsign-limpiar" class="gsign-limpiar">Limpiar campos</a></div>'
		},
		defaults = {
			// Settings
      	  	serie : '',
            folio : '',
			titulo : 'Firma Electrónica Certificada',
			// Callbacks
			beforeOpen : function(type){},
			afterOpen : function(){ oFirma.readPfx("gs-pfx"); },
			beforeClose : function(e){},
			afterClose : function(e){},
			error : function(){},
			show : function($popup, $back){
				var plugin = this;
				plugin.center();
				$popup.animate({opacity : 1}, plugin.o.speed, function(){
					plugin.o.afterOpen.call(plugin);
				});
			},
			replaced : function($popup, $back){
				this.center().o.afterOpen.call(this);
			},
			hide : function($popup, $back){
				if( $popup !== undefined ){
					$popup.animate({opacity : 0}, this.o.speed);
				}
			},
			types : {
				html: function(content, callback){
					callback.call(this, content);
				}
			}
		},
		type,
		cachedContent,
		$back,
		$pCont,
		$close,
		$selectPfx,
		$cleanData,
		$closeFirma,
		$signFirma,
		$signRazon,
		$declineFirma,
		$preloader,
		$p;

		p.o = $.extend(true, {}, defaults, settings, confidential);

		/**
		 * Abre laventana
		 *
		 * @param  {string} contenido
		 * @param  {string} tipo de ventana
		 * @return {void}
		 */
		p.open = function(content, popupType ) {

			content = p.o.content;
			// Si no tiene contenido
			if ( content === null ) {
				p.o.error.call(p, content, type);
				return false;
			}

			// Si todavía no se abre
			if ( $back === undefined ) {
				$back = $('<div class="'+p.o.backClass+'"/>').appendTo($('body')).css('opacity', 0).animate({ opacity : p.o.backOpacity }, p.o.speed);
				// si no es modal
				if ( !p.o.modal ) {
					$back.one('click.popup', function() {
						p.close();
					});
				}

				if ( p.o.hideFlash ) {
					$('object, embed').css('visibility', 'hidden');
				}

				// Preloader
				if ( p.o.preloaderContent ) {
					$preloader = $(p.o.preloaderContent).appendTo($('body'));
				}
			}

			// Para usar el tipo de manera global
			type = popupType;

			// Para width personalizado
			p.width = ( p.o.width ) ? p.o.width : null;

			// Para height personalizado
			p.height = ( p.o.height ) ? p.o.height : null;
			// Callback
			p.o.beforeOpen.call(p, popupType);
			p.o.types['html'].call(p, content, showContent);
		};

		/**
		* Muestra el contenido
		*
		* @param  {string} contenido
		* @return {void}
		*/
		function showContent(content) {
			var respuesta = {};
      	  	var folios    = [];

          	if ( $preloader ) {
		    	$preloader.fadeOut('fast', function() {
			  		$(this).remove();
				});
		  	}

		  	var replacing  = true;
		  	var response   = '';

			// Busca la info en LocalStorage
			var CertInLocalStorage = localStorage.getItem( 'gsignCertInfo' );

			if ( CertInLocalStorage != null )
			{
				// Carga el Cert
  				var loadResult = oFirma.loadPfx(fielnet.Storages.LOCAL_STORAGE,"GsignCertificadoPfx");
  			}
  			else
  			{
	  			// Sino busca el Cert y PrivateKey
	        	var loadResult = oFirma.loadCertificateAndPrivateKey(fielnet.Storages.LOCAL_STORAGE, "GsignCertificadoUsuario", "GsignLlaveUsuario");
	        }

          	if ( $pCont === undefined ) {
		    	replacing = false;
				// Crea el contenido
				$pCont = $('<div class="'+p.o.containerClass+'">');
				$p     = $(p.o.markup).appendTo($pCont);

				/*
				* Agrega el botón de cerrar
				*/
				$closeFirma = $(p.o.closeContentFirma).one('click', function(e) {
					p.close(respuesta);
				}).appendTo($pCont);

				/*
				* Agrega el botón para seleccionar un nuevo certificado
				*/
				$selectPfx = $(p.o.selectContentFirma).on('click', function(e) {
        			$p.find('#gs-cert-info').hide();
        			$p.find('#gs-pfx').show();

		        	$p.find('#gs-password-info').html('');
        			$p.find('#gs-password-info').hide();
		       	 	$p.find('#gsign-password').show();
				}).appendTo($pCont);

				/*
				* Agrega el botón para limpiar campos
				*/
				$cleanData = $(p.o.cleanContent).on('click', function(e) {
        			$p.find('#gs-cert-info').hide();
        			$p.find('#gs-pfx').show();

		        	$p.find('#gs-password-info').html('');
        			$p.find('#gs-password-info').hide();
		       	 	$p.find('#gsign-password').show();
					$('#gsign-recordar').prop('checked',false);
					localStorage.removeItem( 'gsignCertInfo' );
					localStorage.removeItem( 'GsignCertificadoPfx' );
	                localStorage.removeItem( 'GsignCertificadoUsuario' );
            		localStorage.removeItem( 'GsignLlaveUsuario' );
					oFirma.readPfx("gs-pfx");
				 	$p.find('#gsign-password').val('');
				 	$p.find('#razonTxt').val('');
				 	if( $('#agregarRazon').is(":visible")  ) {
						$('#agregarRazon').prop('checked',false);
				 	}
				 	$p.find('#razonTxt').hide();
				}).appendTo($pCont);

				/*
				* Agrega el botón de firmar
				*/
            	if ( p.o.type === 'firmar' || p.o.type === 'multifirmar' ) {
			  		$signFirma = $(p.o.signContentFirma).on('click', function( e) {

            			var elementos  = '';
            			var folios     = [];
            			if ( (typeof p.o.folio === "object") && (p.o.folio !== null) ) {
              				folios = p.o.folio;
            			} else {
              				folios.push(p.o.folio);
            			}

            			elementos = folios.length;
						var pfxState       = 1;
						var pfxDescription = '';
            			var digest         = '';
            			var respuestaHash  = '';
						var	razonTxt       = $('#razonTxt').val();
// Asigna el pfxState 0 es correcto



	 					if ( elementos == 0 ) {
                  			$('.gsign-error').html('<p>Debe mandar al menos un folio para firma</p>');
                  			respuesta = '{"error":"Debe mandar al menos un folio para firma"}' ;
                  			respuesta = $.parseJSON(respuesta);
                  			return respuesta;
                		}

						// Si no existe en local storage no se hace la validación del pfx
//						if ( CertInLocalStorage == null && pfxState != 0 ) {
						if ( CertInLocalStorage == null ) {
							pfxState = loadResult.state;
							if ( pfxState != 0 ) {
								var ext    = $('#gs-pfx').val().slice( $('#gs-pfx').val().length - 3);

								var strExt = ext.toUpperCase();
								if ( strExt != 'PFX' || strExt.length == 0 ) {
									$('.gsign-error').html('<p>Debe seleccionar un archivo PFX</p>');
	 				   			  	respuesta = '{"error":"Debe seleccionar un archivo PFX"}' ;
					  				respuesta = $.parseJSON(respuesta);
					  				return respuesta;
								}
							}
						}

						pfxState = loadResult.state;
						if ( CertInLocalStorage != null && pfxState == 0 ) {
							if( $('#gs-pfx').is(":visible")  ) {
								var ext    = $('#gs-pfx').val().slice( $('#gs-pfx').val().length - 3);
								var strExt = ext.toUpperCase();
								if ( strExt != 'PFX'  || strExt.length == 0 ) {
									$('.gsign-error').html('<p>Debe seleccionar un archivo PFX</p>');
 					   			  	respuesta = '{"error":"Debe seleccionar un archivo PFX"}' ;
					  				respuesta = $.parseJSON(respuesta);
				  					return respuesta;
								}
							}
						}

						if ( $('#agregarRazon').prop('checked') ) {
				  			if ( razonTxt.length < 6 ) {
				    			$('.gsign-error').html('<p>Debe capturar una razón mayor a 5 caracteres</p>');
		                    	respuesta = '{"error":"Debe capturar una razón mayor a 5 caracteres"}' ;
                    			respuesta = $.parseJSON(respuesta);
								return respuesta;
				  			}
			    		}

  					if ( CertInLocalStorage != null && pfxState != 0 ) {
						if ( $('#gsign-password').val().length == 0 ) {
			    			$('.gsign-error').html('<p>Debe capturar una contraseña</p>');
	                    	respuesta = '{"error":"Debe capturar una contraseña"}' ;
                   			respuesta = $.parseJSON(respuesta);
							return respuesta;
			    		}
					}

		        if ( pfxState === 0 ) {

					// Para el cambio de certificado
					if( $('#gs-pfx').is(":visible")  ) {
						localStorage.removeItem( 'gsignCertInfo' );
						CertInLocalStorage = localStorage.getItem( 'gsignCertInfo' );
					}

					if ( CertInLocalStorage != null ) {
		        	// está en local storage e intenta abrir el certificado
						oFirma.openPfx(document.getElementById('gsign-password').value,function(e) {
							pfxState       = e.state;
						   	pfxDescription = e.description;
                  		});
					}
					else
					{
						// Para el cambio de certificado
						if( $('#gs-pfx').is(":visible")  ) {
								oFirma.openPfx(document.getElementById('gsign-password').value,function(e) {
								pfxState       = e.state;
							   	pfxDescription = e.description;

								if ( pfxState == 0 )
 								{
        							oFirma.decodeCertificate(false, function (e) {
							         	var certNombre = e.subjectName;
								      	var certSerie = e.hexSerie;
								      	var seriePartes = certSerie.split(".");
			        	  				
										if(seriePartes.length>2)
											var certSerie = seriePartes[0] + seriePartes[1] + seriePartes[2] + seriePartes[3] + seriePartes[4] + seriePartes[5] + seriePartes[6] + seriePartes[7] + seriePartes[8] + seriePartes[9];
											
									  	else
											var certSerie = seriePartes[0] + seriePartes[1];


										//certSerie = seriePartes[0] + seriePartes[1];
										
										var strCertSerie = String(certSerie);

							  			strCertSerie = strCertSerie.toUpperCase();

										if ( CertInLocalStorage == null )
										{
								           	var result = oFirma.savePfx(fielnet.Storages.LOCAL_STORAGE,"GsignCertificadoPfx");
											localStorage.setItem('gsignCertInfo', '{ "hexSerie" : "' + strCertSerie + '", "subjectName" : "' + certNombre + '"} ' );
										}
									});
								}
    	              		});
        				}
                  	}
				}
				else
				{
				// No hay elementos en memoria
					if ( CertInLocalStorage != null ) {
		        	// está en local storage e intenta abrir el certificado
						oFirma.openPfx(document.getElementById('gsign-password').value,function(e) {
							pfxState       = e.state;
						   	pfxDescription = e.description;
                  		});
					}
					else
					{
						// NO está en local storage e intenta abrir el certificado y guardarlo en local storage

						oFirma.openPfx(document.getElementById('gsign-password').value,function(e) {
							pfxState       = e.state;
						   	pfxDescription = e.description;

							if ( pfxState == 0 )
 							{
        						oFirma.decodeCertificate(false, function (e) {
						         	var certNombre = e.subjectName;
							      	var certSerie = e.hexSerie;
							      	var seriePartes = certSerie.split(".");
			        	  			
			        	  				
										if(seriePartes.length>2)
											certSerie = seriePartes[0] + seriePartes[1] + seriePartes[2] + seriePartes[3] + seriePartes[4] + seriePartes[5] + seriePartes[6] + seriePartes[7] + seriePartes[8] + seriePartes[9];
									  	else
											certSerie = seriePartes[0] + seriePartes[1];
									//certSerie = seriePartes[0] + seriePartes[1];
									var strCertSerie = String(certSerie);

						  			strCertSerie = strCertSerie.toUpperCase();

									if ( CertInLocalStorage == null && $('#gsign-recordar').prop('checked') == false )
									{
							           	var result = oFirma.savePfx(fielnet.Storages.LOCAL_STORAGE,"GsignCertificadoPfx");
										localStorage.setItem('gsignCertInfo', '{ "hexSerie" : "' + strCertSerie + '", "subjectName" : "' + certNombre + '"} ' );
									} else {

									}
								});
							}
                  		});

                  	}
				}

					// inica la validación del certificado
              		if ( pfxState === 0 ) {

						// abre y guarda en local strorage el certificado

		                $('#gs-firmar').attr('disabled', 'disabled');
$('#cerrarFirma').attr('disabled', 'disabled');

            		    if ( $('#gsign-recordar').prop('checked') )	{
//		                	if ( pfxState == 0 ) {
		                		localStorage.removeItem( 'gsignCertInfo' );
		                    	var result = oFirma.saveCertificateAndPrivateKey(fielnet.Storages.LOCAL_STORAGE, "GsignCertificadoUsuario", "GsignLlaveUsuario");
//		                  	}
		                }
        		        else
                		{
	                		localStorage.removeItem( 'GsignCertificadoUsuario' );
                			localStorage.removeItem( 'GsignLlaveUsuario' );
		                	//localStorage.clear();
                		}

                		$('.gsign-error').html('');
                		$('.gsign-success').html('<p><img class="gsign-loading" src="' + gsignSettings.rutaGeneral + 'img/loading.gif"> Firmando PAM</p>');
//                		$('#cerrarFirma').removeAttr('disabled');
		                var pamsCounter = 0;

        		      	// Par la multifirma
                		$.each(folios, function(key,folio) {
                  			if ( elementos > 1 ) {
                    			$('.gsign-error').html('');
                  			}

                  			// Obtiene el hash
                  			ajaxRequestGsign({
								//                  ajaxAsync: false,
		                    	url: CONTROLLER,
        		            	method: 'POST',
                		    	dataType: 'json',
                    			data: "metodo=getHashPAM&pamFolio=" + folio + "&clientSerial=" + p.o.serie,
		                    	beforeSend: function () {
        	          			},
                  				complete:function (dataHash, status, xmlhttp) {
                  				},
                  				success: function (dataHash, status, xmlhttp) {
                    				pamsCounter = pamsCounter + 1;
                    				try {
                      					var resultHash = $.parseJSON(dataHash);
                    				} catch (e) {
                      					response = '{"' + folio + '":"Fatal error"}' ;
                      					if ( elementos == 1 ) {
                $('#cerrarFirma').removeAttr('disabled');
                        					$('.gsign-success').html('');
                        					$('.gsign-error').html('<p>Fatal error</p>');
                        					respuesta = $.parseJSON(response);
                        					return respuesta;
                      					} else {
                        					respuesta[ folio ] = 'Fatal error';
                        					$('.gsign-error').html('');
                        					$('.gsign-success').html('<p><img class="gsign-loading" src="' + gsignSettings.rutaGeneral + 'img/loading.gif"> Firmando PAM ' + (key+1) + ' de ' + elementos + ' </p>');
                        					if ( pamsCounter == elementos && elementos > 1 ) {
					                        	$('.gsign-success').html('<p><img class="gsign-loading" src="' + gsignSettings.rutaGeneral + 'img/concluida.png"> Firma concluida ' + pamsCounter + ' de ' + elementos + '</p>');
				                        	}
                			      		}
                    				}

                    				if ( (typeof resultHash === "object") && (resultHash !== null) ) {
                      					if ( resultHash.state == 0 ) {
                        					digest = resultHash.data;
	                    					oFirma.setURLExtraParameters('pamFolio=' + folio + '&clientSerial=' + p.o.serie + '&razon=' + razonTxt + '&tipoFirma=1');
                        					oFirma.setReferencia( razonTxt );
                        					oFirma.signPKCS7FileDigest( digest, fielnet.Format.HEX, fielnet.Digest.SHA2, function(e) {
	                        					// para la busqueda del elemento folio
						                        $.each(e, function(i, pam) {
        	            				      		if ( i == folio ) {
            	                						// Para validar el mensaje de firma satisfactorio
                	            						if ( (typeof pam === "object") && (pam !== null) ) {
                    	          							if ( 'mensaje' in pam ) {
                        	        							if ( 'state' in pam ) {
                            	      								pfxDescription = pam.description;
                                								}
                                								else {
                                 	 								pfxDescription = 'OK';
                                								}
                              								}
                              								else {
                                								pfxDescription = '500 Internal Server Error';
                              								}
                            							}
                            							else {
                              								pfxDescription = pam;
                            							}
                          							}
                        						});

                        						if ( elementos == 1 ) {
                          							if ( pfxDescription != 'OK' ) {
                            							$('.gsign-success').html('');
                            							$('.gsign-error').html('<p>' + pfxDescription + '</p>');
                          							}
                          							else {
                            							$('.gsign-error').html('');
                            							$('.gsign-success').html('<p><img class="gsign-loading" src="' + gsignSettings.rutaGeneral + 'img/concluida.png"> Firma concluida</p>');
                          							}

                          							respuesta = '{"' + p.o.folio + '":"' + pfxDescription + '"}' ;
                          							respuesta = $.parseJSON(respuesta);
              			$('#cerrarFirma').removeAttr('disabled');
                          							return respuesta;
                        						}
                        						else {
                          							$('.gsign-error').html('');
                          							$('.gsign-success').html('<p><img class="gsign-loading" src="' + gsignSettings.rutaGeneral + 'img/loading.gif"> Firmando PAM ' + pamsCounter + ' de ' + elementos + ' </p>');
                          							if ( pamsCounter == elementos && elementos > 1 ) {
                            							$('.gsign-success').html('<p><img class="gsign-loading" src="' + gsignSettings.rutaGeneral + 'img/concluida.png"> Firma concluida ' + pamsCounter + ' de ' + elementos + '</p>');
                          							}
                          							respuesta[ folio ] = pfxDescription;
                        						}
                      						});
                    					}
                    					else {
                      						// Mensaje de error  resultHash.state == 0
                      						respuestaHash = resultHash.data;
                      						if ( elementos == 1 ) {
                        						$('.gsign-success').html('');
                        						$('.gsign-error').html('<p>' + respuestaHash + '</p>');
                        						response = '{"' + folio + '":"' + respuestaHash + '"}' ;
                        						respuesta = $.parseJSON(response);
              			$('#cerrarFirma').removeAttr('disabled');
                        						return respuesta;
                      						}
                      						else {
					                        	$('.gsign-error').html('');
                        						$('.gsign-success').html('<p><img class="gsign-loading" src="' + gsignSettings.rutaGeneral + 'img/loading.gif"> Firmando PAM ' + pamsCounter + ' de ' + elementos + ' </p>');

                        						if ( pamsCounter == elementos && elementos > 1 ) {
                          							$('.gsign-success').html('<p><img class="gsign-loading" src="' + gsignSettings.rutaGeneral + 'img/concluida.png"> Firma concluida ' + pamsCounter + ' de ' + elementos + '</p>');
                        						}
                        						response = '"' + folio + '":"' + respuestaHash + '"' ;
                        						respuesta[ folio ] = respuestaHash;
					                    	}
                    					}
                  					}// end object hash
                  					else {
                    					// mensaje de error resultHash === "object"
                    					try {
                      						var resultHash = $.parseJSON(dataHash);
                    					} catch (e) {
                      						response = '{"' + folio + '":"Fatal error"}' ;
                      						if ( elementos == 1 ) {
                        						respuesta = $.parseJSON(response);
                        						$('.gsign-success').html('');
                        						$('.gsign-error').html('<p>Fatal error</p>');
              			$('#cerrarFirma').removeAttr('disabled');
                        						return respuesta;
                      						}
                      						else {
                        						respuesta[ folio ] = 'Fatal error';
                        						$('.gsign-error').html('');
                        						$('.gsign-success').html('<p><img class="gsign-loading" src="' + gsignSettings.rutaGeneral + 'img/loading.gif"> Firmando PAM ' + (key+1) + ' de ' + elementos + ' </p>');
                        						if ( pamsCounter == elementos && elementos > 1 ) {
                          							$('.gsign-success').html('<p><img class="gsign-loading" src="' + gsignSettings.rutaGeneral + 'img/concluida.png"> Firma concluida ' + pamsCounter + ' de ' + elementos + '</p>');
                        						}
                      						}
                    					}
                  					}
                				},
                				error: function (data, status, xmlhttp) {
                  					if (typeof fCallback == "function") {
                    					fCallback(data);
                  					}
                				}
                			});
              				// End Obtiene el hash
            			});

              			if ( elementos > 1 ) {
              			$('#cerrarFirma').removeAttr('disabled');
                			return respuesta;
              			}
            		} // termina la validación del certificado
            		else {
              			$('.completado').html('');

            			if ( pfxState == -97 ) {
                			pfxDescription = "Contraseña de acceso no válida";
              			}
              			if ( pfxState == -98 ) {
                			pfxDescription = "No se ha especificado el certificado PFX";
              			}

              			$('.gsign-error').html('<p>' + pfxDescription + '</p>');
              			$('#cerrarFirma').removeAttr('disabled');
              			respuesta = '{"error":"' + pfxDescription + '"}' ;
              			respuesta = $.parseJSON(respuesta);
            			return respuesta;
           	 		}
		  		}).appendTo($pCont);

		  		$signRazon = $(p.o.agregarRazonClass).on('click', function( e) {
		    		if ( $(this).prop('checked') ) {
			  			$('#razonTxt').show();
					}
					else
					{
			  			$('#razonTxt').hide();
					}
		  		}).appendTo($pCont);
        	}

			/*
			* Agrega el botón de declinar
			*/
        	if ( p.o.type === 'declinar') {
	      		var $pDeclineTitle = $('.'+p.o.titleClass, $pCont);
		  		$pDeclineTitle.addClass(p.o.declineTitleClass);

		  		$declineFirma = $(p.o.declineContentFirma).on('click', function( e) {
          			var pfxState       = 1;
		  			var pfxDescription = '';
          			var digest         = '';
		  			var	razonTxt       = $('#razonTxt').val();


		  			if ( p.o.folio.length == 0 ) {
                  		$('.gsign-error').html('<p>Debe mandar al menos un folio para firma</p>');
                  		respuesta = '{"error":"Debe mandar al menos un folio para firma"}' ;
                  		respuesta = $.parseJSON(respuesta);
                  		return respuesta;
                	}

					if ( CertInLocalStorage == null ) {
						pfxState = loadResult.state;
						if ( pfxState != 0 ) {
							var ext    = $('#gs-pfx').val().slice( $('#gs-pfx').val().length - 3);
							var strExt = ext.toUpperCase();
							if ( strExt != 'PFX'  || strExt.length == 0 ) {
								$('.gsign-error').html('<p>Debe seleccionar un archivo PFX</p>');
					   		  	respuesta = '{"error":"Debe seleccionar un archivo PFX"}' ;
					  			respuesta = $.parseJSON(respuesta);
					  			return respuesta;
							}
						}
					}
		  			pfxState = loadResult.state;
						if ( CertInLocalStorage != null && pfxState == 0 ) {
							if( $('#gs-pfx').is(":visible")  ) {
								var ext    = $('#gs-pfx').val().slice( $('#gs-pfx').val().length - 3);
								var strExt = ext.toUpperCase();
								if ( strExt != 'PFX'  || strExt.length == 0 ) {
									$('.gsign-error').html('<p>Debe seleccionar un archivo PFX</p>');
 					   			  	respuesta = '{"error":"Debe seleccionar un archivo PFX"}' ;
					  				respuesta = $.parseJSON(respuesta);
				  					return respuesta;
								}
							}
						}

		  			if ( razonTxt.length < 6 ) {
		    			$('.gsign-error').html('<p>Debe capturar una razón mayor a 5 caracteres</p>');
            			respuesta = '{"error":"Debe capturar una razón mayor a 5 caracteres"}' ;
            			respuesta = $.parseJSON(respuesta);
			  			return respuesta;
					}


  					if ( CertInLocalStorage != null && pfxState != 0 ) {
						if ( $('#gsign-password').val().length == 0 ) {
			    			$('.gsign-error').html('<p>Debe capturar una contraseña</p>');
	                    	respuesta = '{"error":"Debe capturar una contraseña"}' ;
                   			respuesta = $.parseJSON(respuesta);
							return respuesta;
			    		}
					}

		        	if ( pfxState === 0 ) {

						// Para el cambio de certificado
						if( $('#gs-pfx').is(":visible")  ) {
							localStorage.removeItem( 'gsignCertInfo' );
							CertInLocalStorage = localStorage.getItem( 'gsignCertInfo' );
						}

						if ( CertInLocalStorage != null ) {
			        	// está en local storage e intenta abrir el certificado
							oFirma.openPfx(document.getElementById('gsign-password').value,function(e) {
								pfxState       = e.state;
							   	pfxDescription = e.description;
                	  		});
						}
						else
						{
						// Para el cambio de certificado
							if( $('#gs-pfx').is(":visible")  ) {
								oFirma.openPfx(document.getElementById('gsign-password').value,function(e) {
								pfxState       = e.state;
							   	pfxDescription = e.description;

								if ( pfxState == 0 )
 								{
        							oFirma.decodeCertificate(false, function (e) {
						         		var certNombre = e.subjectName;
								      	var certSerie = e.hexSerie;
								      	var seriePartes = certSerie.split(".");
			        	  				
										if(seriePartes.length>2)
											var certSerie = seriePartes[0] + seriePartes[1] + seriePartes[2] + seriePartes[3] + seriePartes[4] + seriePartes[5] + seriePartes[6] + seriePartes[7] + seriePartes[8] + seriePartes[9];
									  	else
											var certSerie = seriePartes[0] + seriePartes[1];
										//certSerie = seriePartes[0] + seriePartes[1];
										var strCertSerie = String(certSerie);

							  			strCertSerie = strCertSerie.toUpperCase();

										if ( CertInLocalStorage == null )
										{
							    	       	var result = oFirma.savePfx(fielnet.Storages.LOCAL_STORAGE,"GsignCertificadoPfx");
											localStorage.setItem('gsignCertInfo', '{ "hexSerie" : "' + strCertSerie + '", "subjectName" : "' + certNombre + '"} ' );
										}
									});
								}
                	  		});
        	        	  	}
        	        	}
					}
					else
					{
					// No hay elementos en memoria
						if ( CertInLocalStorage != null ) {
		        		// está en local storage e intenta abrir el certificado
							oFirma.openPfx(document.getElementById('gsign-password').value,function(e) {
								pfxState       = e.state;
						   		pfxDescription = e.description;
	                  		});
						}
						else
						{
							// NO está en local storage e intenta abrir el certificado y guardarlo en local storage

							oFirma.openPfx(document.getElementById('gsign-password').value,function(e) {
								pfxState       = e.state;
							   	pfxDescription = e.description;

								if ( pfxState == 0 )
 								{
        							oFirma.decodeCertificate(false, function (e) {
							         	var certNombre = e.subjectName;
								      	var certSerie = e.hexSerie;
								      	//var seriePartes = certSerie.split(".");
			        	  				//certSerie = seriePartes[0] + seriePartes[1];
										var seriePartes = certSerie.split(".");
			        	  				if(seriePartes.length>2)
											certSerie = seriePartes[0] + seriePartes[1] + seriePartes[2] + seriePartes[3] + seriePartes[4] + seriePartes[5] + seriePartes[6] + seriePartes[7] + seriePartes[8] + seriePartes[9];
										else
											certSerie = seriePartes[0] + seriePartes[1];
										
										var strCertSerie = String(certSerie);

						  				strCertSerie = strCertSerie.toUpperCase();

										if ( CertInLocalStorage == null && $('#gsign-recordar').prop('checked') == false )
										{
								           	var result = oFirma.savePfx(fielnet.Storages.LOCAL_STORAGE,"GsignCertificadoPfx");
											localStorage.setItem('gsignCertInfo', '{ "hexSerie" : "' + strCertSerie + '", "subjectName" : "' + certNombre + '"} ' );
										}
									});
								}
    	              		});

        	          	}
					}


            		if ( pfxState === 0 ) {
              			$('#gs-declinar').attr('disabled', 'disabled');
$('#cerrarFirma').attr('disabled', 'disabled');
              			if ( $('#gsign-recordar').prop('checked') )	{
//		                	if ( pfxState == 0 ) {
		                		localStorage.removeItem( 'gsignCertInfo' );
		                    	var result = oFirma.saveCertificateAndPrivateKey(fielnet.Storages.LOCAL_STORAGE, "GsignCertificadoUsuario", "GsignLlaveUsuario");
//		                  	}
              			/*
                			if ( loadResult.state != 0 ) {
                  				var result = oFirma.saveCertificateAndPrivateKey(fielnet.Storages.LOCAL_STORAGE, "GsignCertificadoUsuario", "GsignLlaveUsuario");
                			}
                		*/
              			}
              			else
              			{
	                		localStorage.removeItem( 'GsignCertificadoUsuario' );
                			localStorage.removeItem( 'GsignLlaveUsuario' );
                			// sessionStorage.clear();
              			}

		              	$('.gsign-error').html('');
              			$('.gsign-success').html('<p><img class="gsign-loading" src="' + gsignSettings.rutaGeneral + 'img/loading.gif"> Declinando PAM</p>');
//            			$('#cerrarFirma').removeAttr('disabled');

              			// Obtiene el hash
		              	ajaxRequestGsign({
	                		url: CONTROLLER,
    	            		method: "POST",
        	        		dataType: 'json',
            	    		data: "metodo=getHashPAM&pamFolio=" + p.o.folio + "&clientSerial=" + p.o.serie,
                			success: function (dataHash, status, xmlhttp) {
                  				try {
                    				var resultHash = $.parseJSON(dataHash);
	                  			} catch (e) {
	    	                		respuesta = '{"' + p.o.folio + '":"Fatal error"}' ;
		    	                	respuesta = $.parseJSON(respuesta);
$('#cerrarFirma').removeAttr('disabled');
    		    	            	$('.gsign-success').html('');
        		    	        	$('.gsign-error').html('<p>Fatal error</p>');
            		    	    	return respuesta;
                		  		}

	                  			if ( (typeof resultHash === "object") && (resultHash !== null) ) {
	                    			if ( resultHash.state == 0 ) {
    	                  				digest = resultHash.data;
			                    		oFirma.setURLExtraParameters('pamFolio=' + p.o.folio + '&clientSerial=' + p.o.serie + '&razon=' + razonTxt + '&tipoFirma=2');
	    	    	              		oFirma.setReferencia( razonTxt );
    	    	    	          		oFirma.signPKCS7FileDigest( digest, fielnet.Format.HEX, fielnet.Digest.SHA2, function(e) {
        	    	    	        		$.each(e, function(i, pam) {
            	    	    	      			if ( i == p.o.folio ) {
                    		    	    			if ( (typeof pam === "object") && (pam !== null) ) {
                	        	    	  				if ( 'mensaje' in pam ) {
                        	    	    					if ( 'state' in pam ) {
                            	    	  						pfxDescription = pam.description;
                    	            						}
	                    	            					else
    	                    	        					{
        	                    	      						pfxDescription = 'OK';
	        	                    	    				}
                	              						}
                    	          						else {
            	                    						pfxDescription = '500 Internal Server Error';
                	              						}
	                    	        				}
			                	            		else {
					            	                	pfxDescription = pam;
            	                					}
                					    	    }
						                    });

					    	                if ( pfxDescription != 'OK' ) {
					        	            	$('.gsign-success').html('');
					            	            $('.gsign-error').html('<p>' + pfxDescription + '</p>');
					                	    }
				    	                	else
	                       					{
        	        					    	$('.gsign-error').html('');
					                	        $('.gsign-success').html('<p><img class="gsign-loading" src="' + gsignSettings.rutaGeneral + 'img/concluida.png"> Declinación concluida</p>');
            	    	        			}
$('#cerrarFirma').removeAttr('disabled');
			    	                    	respuesta = '{"' + p.o.folio + '":"' + pfxDescription + '"}' ;
						                   	respuesta = $.parseJSON(respuesta);
					    	                return respuesta;
            	          				});
                	    			}
					    	    	else
    	            				{
					            		// Mensaje de error
					            		respuesta = resultHash.data;
						                $('.gsign-success').html('');
						                $('.gsign-error').html('<p>' + respuesta + '</p>');
					    	            respuesta = '{"' + p.o.folio + '":"' + respuesta + '"}' ;
					        	        respuesta = $.parseJSON(respuesta);
$('#cerrarFirma').removeAttr('disabled');
					            	    return respuesta;
		                			}
								}// end object hash
						        else {
						        	pfxDescription = dataHash;
						            respuesta = '{"' + p.o.folio + '":"' + pfxDescription + '"}' ;
						            respuesta = $.parseJSON(respuesta);
$('#cerrarFirma').removeAttr('disabled');
				    		        return respuesta;
				        		}
		            		},
					        error: function (data, status, xmlhttp) {
					        	if (typeof fCallback == "function") {
					            	fCallback(data);
                				}
				    	    }
					    });
				        // End Obtiene el hash
    				}
				    else
					{
						$('.completado').html('');
				        if ( pfxState == -97 ) {
				        	pfxDescription = "Contraseña de acceso no válida";
				        }
				        if ( pfxState == -98 ) {
				        	pfxDescription = "No se ha especificado el certificado PFX";
				        }
				        $('.gsign-error').html('<p>' + pfxDescription + '</p>');
				        $('#cerrarFirma').removeAttr('disabled');

				    	respuesta = '{"error":"' + pfxDescription + '"}' ;
				        respuesta = $.parseJSON(respuesta);
$('#cerrarFirma').removeAttr('disabled');
				        return respuesta;
    				}

		  		}).appendTo($pCont);
			}

		$(window).resize(p.center);

		// Agrega el container al body
		$pCont.appendTo($('body')).css('opacity', 0);

	}

		var $pContent = $('.'+p.o.contentClass, $pCont);

		// Se tienen width/height personalizados
		if ( p.width ) {
			$pContent.css('width', p.width, 10);
		} else {
			$pContent.css('width', '');
		}

		if ( p.height ) {
			$pContent.css('height', p.height, 10);
		} else {
			$pContent.css('height', '');
		}

		// Coloca el título
		if ( $p.hasClass(p.o.titleClass) ) {
			$p.html(p.o.titulo);
		} else {
			$p.find('.'+p.o.titleClass).html(p.o.titulo);
		}

		// Coloca la version
		if ( $p.hasClass(p.o.versionClass) ) {
			$p.html(p.o.version);
		} else {
			$p.find('.'+p.o.versionClass).html(p.o.version);
		}

		// Coloca el contenedor
		if ( p.o.type === 'firmar' || p.o.type === 'multifirmar' ) {
			if ( $p.hasClass(p.o.contentClass) ) {
				$p.html(content);
			} else {
				$p.find('.'+p.o.contentClass).html(content);
			}
      	}

      	if ( p.o.type === 'declinar' ) {
	    	if( $p.hasClass(p.o.contentClass) ) {
		    	$p.html(p.o.declineContent);
	      	} else {
		    	$p.find('.'+p.o.contentClass).html(p.o.declineContent);
	      	}
      	}

      	$('#gs-firmar').attr('disabled', 'disabled');
      	$('#gs-pfx').attr('disabled', 'disabled');
      	$('#gsign-password').attr('disabled', 'disabled');
      	$('#gsign-recordar').attr('disabled', 'disabled');
      	$('#agregarRazon').attr('disabled', 'disabled');

		// Carga la info del certificado desde el Local storage
//		var CertInLocalStorage = localStorage.getItem( 'gsignCertInfo' );
		if ( CertInLocalStorage != null )
		{
			var CertInfoInLocalStorage = $.parseJSON(CertInLocalStorage);
			var nombre = CertInfoInLocalStorage.subjectName;
			var strSeriGsign = String(CertInfoInLocalStorage.hexSerie);
		  	var strSerie     = String(p.o.serie);

		  	strSeriGsign = strSeriGsign.toUpperCase();
		  	strSerie     = strSerie.toUpperCase();
//          if ( strSeriGsign == strSerie )
//          	{
          		if ( nombre.length > 40 )
          		{
		  			var nombre = nombre.substring(0, 43) + "...";
		  		}
				if(strSeriGsign>5)
				{
					strSeriGsign = strSeriGsign.substring(8,24);
				}
//          	$p.find('.gsign-certificado').html( nombre + " (" + strSeriGsign + ")");
//         	}

			$p.find('#gs-cert-info').html( nombre + " (" + strSeriGsign + ")").textContent;
        	$p.find('#gs-cert-info').show();
        	$p.find('#gs-pfx').hide();
        	$p.find('#gs-password-info').hide();

        	$('#gs-firmar').removeAttr('disabled');
		    $('#gs-pfx').removeAttr('disabled');
    	    $('#gsign-password').removeAttr('disabled');
        	$('#gsign-recordar').removeAttr('disabled');
	        $('#agregarRazon').removeAttr('disabled');
	        $('#gsign-password').val('');

		}
		else
		{
	      	if ( loadResult.state == 0 ) {
    	    	oFirma.decodeCertificate(false, function (e) {
					if ( e.state == 0 ) {
    	    			$('#gsign-recordar').prop('checked','checked');
			        	var nombre = e.subjectName;
	          			var serie = e.hexSerie;
    	      			var seriePartes = serie.split(".");
						
						if(seriePartes.length>2)
							var serieGsign = seriePartes[0] + seriePartes[1] + seriePartes[2] + seriePartes[3] + seriePartes[4] + seriePartes[5] + seriePartes[6] + seriePartes[7] + seriePartes[8] + seriePartes[9];
						else
	    	      			var serieGsign = seriePartes[0] + seriePartes[1];

				  		var strSeriGsign = String(serieGsign);
			  			var strSerie     = String(p.o.serie);

				  		strSeriGsign = strSeriGsign.toUpperCase();
				  		strSerie     = strSerie.toUpperCase();

        		  		if ( strSeriGsign == strSerie )
          				{

          					if ( nombre.length > 40 )
	          				{
			  					var nombre = nombre.substring(0, 43) + "...";
								
				  			}
							if(strSeriGsign>5)
							{
								strSeriGsign = strSeriGsign.substring(8,24);
							}
//    	      				$p.find('.gsign-certificado').html( nombre + " (" + strSeriGsign + ")");
							//          	$p.find('.gsign-password').html( '**********');

       	 	$('#gs-selectPfx').hide();
			$p.find('#gs-cert-info').html( nombre + " (" + strSeriGsign + ")");
        	$p.find('#gs-cert-info').show();
        	$p.find('#gs-pfx').hide();

        	$p.find('#gs-password-info').html('**********');
        	$p.find('#gs-password-info').show();
       	 	$p.find('#gsign-password').hide();

				          	$('#gs-firmar').removeAttr('disabled');
			    	      	$('#gs-pfx').removeAttr('disabled');
		    	    	  	$('#gsign-password').removeAttr('disabled');
		        	  		$('#gsign-recordar').removeAttr('disabled');
			          		$('#agregarRazon').removeAttr('disabled');
			          	}
			          	else
						{
		    	    		$('#gs-firmar').removeAttr('disabled');
					        $('#gs-pfx').removeAttr('disabled');
        					$('#gsign-password').removeAttr('disabled');
		    			    $('#gsign-recordar').removeAttr('disabled');
			    		    $('#agregarRazon').removeAttr('disabled');
			    			$('#gsign-recordar').prop('checked',false);
		        		}
    		    	}
       			 	else {
	        	    	$('.gsign-error').html('<p>Error al decodificar certificado</p>');
		        	  	$('#gs-firmar').removeAttr('disabled');
    		        	$('#gs-pfx').removeAttr('disabled');
	        		    $('#gsign-password').removeAttr('disabled');
    	        		$('#gsign-recordar').removeAttr('disabled');
			            $('#agregarRazon').removeAttr('disabled');
					}
				});
			} else {
        		$('#gs-firmar').removeAttr('disabled');
		        $('#gs-pfx').removeAttr('disabled');
    		    $('#gsign-password').removeAttr('disabled');
        		$('#gsign-recordar').removeAttr('disabled');
	        	$('#agregarRazon').removeAttr('disabled');
			}
		}

		if ( !replacing ) {
			p.o.show.call(p, $pCont, $back);
		} else {
			p.o.replaced.call(p, $pCont, $back);
		}
	}

	/**
	* Cerra la ventana
	*
	* @return {Object}
	*/
	p.close = function( e ){
		p.o.beforeClose.call(p, e);
		if ( $back !== undefined ){
			// Quita el fondo
			$back.animate({opacity : 0}, p.o.speed, function(){
				p.cleanUp( e );
			});
		}

		p.o.hide.call(p, $pCont, $back);
		return p;
	};

	/**
	* Limpia la ventana
	*
	* @return {Object}
	*/
	p.cleanUp = function(e){
		$back.add($pCont).remove();
		$pCont = $back = undefined;
		// Unbind de la ventana
		$(window).unbind('resize', p.center);
		var $popupPlaceholder = $('.'+p.o.popupPlaceholderClass);

		if ( $popupPlaceholder.length )
		{
			$popupPlaceholder.html(cachedContent).removeClass(p.o.popupPlaceholderClass);
		}
		type = null;

		p.o.afterClose.call(p,e);
		return p;
	};

	/**
	* Centra la ventana
	*
	* @return {Object}
	*/
	p.center = function(){
		$pCont.css(p.getCenter());
		// para IE6
		$back.css({ height : document.documentElement.clientHeight });
		return p;
	};

	/**
	* Obtiene coordenadas
	*
	* Regresa top/left coordenadas para
	* centrar la ventana
	*
	* @return {Object} top/left
	*/
	p.getCenter = function(){
		var pW = $pCont.children().outerWidth(true),
		pH = $pCont.children().outerHeight(true),
		wW = document.documentElement.clientWidth,
		wH = document.documentElement.clientHeight;
		return {
			top : wH * 0.5 - pH * 0.5,
			left : wW * 0.5 - pW * 0.5
		};
	};
};
}(jQuery, window));
