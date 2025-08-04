<template>
    <v-footer padless color="public_accent">
        <v-container fluid>
            <v-row dense>
                <v-col cols="12" md="5">
                    <div id="logosFoot" class="">
                        <img id="logoGTOsabes" class="img-fluid" src="https://sabes.edu.mx/media/logo-gto-sabes.png"
                            alt="logo-GTO-SABES.png">
                            
                        <a href="https://www.guanajuato.gob.mx/igualdad-laboral.php" target="_blank">
                            <img id="logoNRMX" class="img-fluid"
                                src="https://portal.sabes.edu.mx/Requisiciones/img/NRMX-igualdadLaboral-NoDiscriminacion.png"
                                alt="NRMX-igualdadLaboral-NoDiscriminacion.png">
                        </a>
                    </div>

                    <v-row>
                        <v-col cols="6">
                            <p class="btnFoot">
                                <b>ATENCIÓN CIUDADANA</b>
                            </p>

                            <p>
                                <a target="_blank" class="btnFoot" href="tel:4777885500">
                                    <v-icon>mdi-phone</v-icon>
                                    4777885500
                                </a>
                            </p>

                            <p>
                                <a target="_blank" class="btnFoot"
                                    href="https://portal.sabes.edu.mx/mesa_ayuda/cliente/SABES/dho30.php">
                                    <v-icon>mdi-mail</v-icon>
                                    Escríbenos
                                </a>
                            </p>
                        </v-col>

                        <v-col cols="6">
                            <p class="btnFoot"><b>NUESTRA SEDE</b></p>

                            <p class="btnFoot">
                                <v-icon>mdi-map-marker</v-icon>
                                Blvd. Guanajuato 1615, Real Providencia, C.P. 37234, León, Gto.
                            </p>
                        </v-col>


                    </v-row>
                </v-col>
                <v-col cols="12" md="4">
                    <p class="btnFoot">
                        <b>
                            UNIDAD DE TRANSPARENCIA Y ARCHIVOS DEL PODER EJECUTIVO
                        </b>
                    </p>

                    <ul>
                        <li>
                            <a class="btnTransp" target="_blank"
                                href="https://transparencia.guanajuato.gob.mx/transparencia/informacion_publica_directorio.php">
                                Directorio GTO
                            </a>
                        </li>
                        <li>
                            <a class="btnTransp" target="_blank"
                                href="https://transparencia.guanajuato.gob.mx/transparencia/informacion_publica_estructura.php">
                                Estructura orgánica
                            </a>
                        </li>
                        <li>
                            <a class="btnTransp" target="_blank"
                                href="https://transparencia.guanajuato.gob.mx/transparencia/informacion_publica_tabulador.php">
                                Tabulador de sueldos
                            </a>
                        </li>
                        <li>
                            <a class="btnTransp" target="_blank"
                                href="https://transparencia.guanajuato.gob.mx/transparencia/informacion_publica_metas.php">
                                Indicadores y metas
                            </a>
                        </li>
                        <li>
                            <a class="btnTransp" target="_blank"
                                href="https://strc.guanajuato.gob.mx/auditoriaspracticadas">Auditorías
                            </a>
                        </li>
                        <li>
                            <a class="btnTransp" target="_blank"
                                href="https://transparencia.guanajuato.gob.mx//acceso_informacion/solicitudes.php">
                                Solicitudes respondidas
                            </a>
                        </li>
                        <li>
                            <a class="btnTransp" target="_blank"
                                href="http://portaldgi.guanajuato.gob.mx/CuentaPublica/public/main">
                                Cuenta pública
                            </a>
                        </li>
                    </ul>

                    <p class="btnTransp">
                        <a target="_blank" href="https://guanajuato.gob.mx/aviso-legal">
                            Aviso legal
                        </a>
                        <v-icon>mdi-copyright</v-icon>
                        2022 Sistema Avanzado de Bachillerato y Educación Superior en el Estado de
                        Guanajuato. Derechos Reservados
                    </p>
                </v-col>
                <v-col cols="12" md="3">
                    <p class="btnFoot">
                        <b>
                            SÍGUENOS EN
                            <br>
                            NUESTRAS REDES
                        </b>
                    </p>

                    <p>
                        <a target="_blank" class="btnFoot" href="https://twitter.com/sabes.guanajuato">
                            <v-icon>mdi-twitter</v-icon>
                            sabes_gto
                        </a>
                    </p>

                    <p>
                        <a target="_blank" class="btnFoot" href="https://www.facebook.com/sabes.guanajuato">
                            <v-icon>mdi-facebook</v-icon>
                            sabes.guanajuato
                        </a>
                    </p>

                    <p>
                        <a target="_blank" class="btnFoot" href="https://www.youtube.com/user/PortalSABES">
                            <v-icon>mdi-youtube</v-icon>
                            PortalSABES
                        </a>
                    </p>

                    <p>
                        <a target="_blank" class="btnFoot" href="https://www.instagram.com/sabes.gto">
                            <v-icon>mdi-instagram</v-icon>
                            sabes.gto
                        </a>
                    </p>
                </v-col>
            </v-row>
        </v-container>
    </v-footer>
</template>

<style scoped>
.btnFoot {
    color: #000F9F;
    text-decoration: none;
}

.btnTransp {
    color: #000F9F;
    text-decoration: none;
}

p {
    margin-top: 0;
    margin-bottom: 1rem;
}

p {
    display: block;
    margin-block-start: 1em;
    margin-block-end: 1em;
    margin-inline-start: 0px;
    margin-inline-end: 0px;
    unicode-bidi: isolate;
}

#logosFoot {
    margin-bottom: 20px;
}

img {
    overflow-clip-margin: content-box;
    overflow: clip;
}

.img-fluid {
    max-width: 100%;
    height: auto;
}

#logoGTO,
#logoGTOsabes {
    width: 155px;
}

@media (min-width: 768px) {

    #logoGTO,
    #logoGTOsabes {
        width: 316px;
    }
}

@media (min-width: 992px) {

    #logoGTO,
    #logoGTOsabes {
        width: 230px;
    }
}

#logoNRMX {
    width: 50px;
}

@media (min-width: 992px) {
    #logoNRMX {
        width: 55px;
    }
}

@media (min-width: 768px) {
    #logoNRMX {
        width: 75px;
    }
}

@media (min-width: 992px) {
    #logoNRMX {
        width: 55px;
    }
}
</style>