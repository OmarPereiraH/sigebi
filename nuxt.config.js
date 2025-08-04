import colors from 'vuetify/es5/util/colors'
import es from "./locales/es.json";
import en from "./locales/en.json";

const { execSync } = require('child_process');
const path = require('path');
const PATH_BASE = process.env.PATH_BASE;

export default {
  dev: process.env.NODE_ENV !== "production",
  ssr: false,

  loadingIndicator: {
    name: 'circle',
    color: '#FFF',
    background: '#0073A5'
  },

  hooks: {
    'build:before': () => {
      execSync('node plugins/generateGsignConfig.js', { stdio: 'inherit' });
    },
    'generate:before': () => {
      execSync('node plugins/generateGsignConfig.js', { stdio: 'inherit' });
    },
  },

  // Global page headers: https://go.nuxtjs.dev/config-head
  // Maneja un templeate base de los ceos, maneja metadatos. 
  head: {
    titleTemplate: '%s - SGPC',
    title: 'SGPC',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: '' },
      { name: 'format-detection', content: 'telephone=no' }
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: `${PATH_BASE}favicon.ico` },
      { rel: 'stylesheet', href: `${PATH_BASE}signature/css/gsign.api.css?ver=2` },
    ],
    script: [
      { src: `${PATH_BASE}js/jquery-3.1.1.min.js`, body: true },
      { src: `${PATH_BASE}signature/gsign.config.js?ver=2`, body: true },
      { src: `${PATH_BASE}signature/gsign.firma.js?ver=6`, body: true },
      { src: `${PATH_BASE}signature/gsign.api.js?ver=22`, body: true },
    ],
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  // Configura entornos de access globales. 
  css: [
    "@/assets/global.css",
  ],

  // Empatar variables locales con públicas. 
  env: {
    packageVersion: require('./package.json').version,
    backendAuth: process.env.BACKEND_AUTH,
    backendSignature: process.env.BACKEND_SIGNATURE,
    backendSiscom: process.env.BACKEND_SISCOM,
    webSocketSiscom: process.env.WEB_SOCKET_SISCOM,

    pathBase: PATH_BASE,
  },

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
    { src: "~/plugins/global.js", ssr: false },
    { src: "~/plugins/moment.js", ssr: false },
    { src: "~/plugins/casl", ssr: false },
    { src: "~/plugins/currency.js", ssr: false },
    { src: "~/plugins/axios.js", ssr: false },
    { src: "~/plugins/debounce.js", ssr: false },
    { src: "~/plugins/awesome-notifications.js", ssr: false },
    { src: "~/plugins/chart.js", mode: "client" },
  ],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: [{ path: "~/components", prefix: "app" }],

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    // https://go.nuxtjs.dev/vuetify
    '@nuxtjs/vuetify',
    "nuxt-client-init-module",
  ],

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    '@nuxtjs/axios',
    '@nuxtjs/pwa',
    '@nuxtjs/i18n',
    '@nuxtjs/auth-next',
    "vue2-editor/nuxt",
  ],

  auth: {
    strategies: {
      aad: {
        scheme: 'oauth2',
        endpoints: {
          authorization: process.env.MICROSOFT_AUTHORIZATION,
          token: `${process.env.BACKEND_AUTH}api/auth/microsoft-login`,
          userInfo:`${process.env.BACKEND_AUTH}api/auth/my-info`,
        },
        token: {
          property: "accessToken",
          data: "accessToken",
          // maxAge: 60 * 60 * 24 * 1, // un dia
          maxAge: 60 * 60 * 12, // 2 horas
        },
        refreshToken: {
          property: "refreshToken",
          data: "refreshToken",
          maxAge: 60 * 60 * 24 * 1,
        },
        user: {
          property: "",
          autoFetch: false,
        },
        responseType: 'code',
        grantType: 'authorization_code',
        accessType: 'offline',
        clientId: process.env.MICROSOFT_CLIENT_ID,
        codeChallengeMethod: 'S256',
        scope: ['openid', 'profile', 'email', 'User.Read'],
        autoLogout: true,
        user: {
          property: "",
          autoFetch: true,
        },
      },
    },
    redirect: {
      login: "/login", // login: "/login",
      logout: "/login", // logout: "/login",
      callback: '/callback', // callback: '/callback',
      home: true,
    },
    cookie: {
      prefix: "auth.",
      options: {
        maxAge: 60 * 60 * 2, // 2 horas
        // maxAge: 60 * 60 * 24,
      },
    },
    // watchLoggedIn: false
  },
  

  // Axios module configuration: https://go.nuxtjs.dev/config-axios
  // Nuxt ya tiene configurado este módulo 
  // librería que consume peticiones HTTP. Consume las APIS, consume el back
  // Consume URL de cualquier origen
  axios: {
    baseURL: process.env.PATH_BASE
  },

  // PWA module configuration: https://go.nuxtjs.dev/pwa
  // Aplicaciones web progresivas. 
  // Nuxt ya las tiene configuradas.

  pwa: {
    icon: {
      fileName: 'icon.png'
    },
    meta: {
      title: 'Mi SABES Virtual'
    },
    manifest: {
      name: ' Sistema para la Gestión del Proceso de Compras',
      short_name: 'SGPC',
      description: ' Sistema para la Gestión del Proceso de Compras',
      lang: 'es',
      background_color: "#0073A5",
      theme_color: "#0073A5",
      start_url: `${PATH_BASE}`,
      scope: `${PATH_BASE}`
    },
    icons: [
      {
        src: `${PATH_BASE}icons/android-chrome-192x192.png`,
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: `${PATH_BASE}icons/android-chrome-512x512.png`,
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: `${PATH_BASE}icons/android-chrome-maskable-192x192.png`,
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: `${PATH_BASE}icons/android-chrome-maskable-512x512.png`,
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: `${PATH_BASE}icons/apple-touch-icon-60x60.png`,
        sizes: "60x60",
        type: "image/png",
      },
      {
        src: `${PATH_BASE}icons/apple-touch-icon-76x76.png`,
        sizes: "76x76",
        type: "image/png",
      },
      {
        src: `${PATH_BASE}icons/apple-touch-icon-120x120.png`,
        sizes: "120x120",
        type: "image/png",
      },
      {
        src: `${PATH_BASE}icons/apple-touch-icon-152x152.png`,
        sizes: "152x152",
        type: "image/png",
      },
      {
        src: `${PATH_BASE}icons/apple-touch-icon-180x180.png`,
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: `${PATH_BASE}icons/apple-touch-icon.png`,
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: `${PATH_BASE}icons/favicon-16x16.png`,
        sizes: "16x16",
        type: "image/png",
      },
      {
        src: `${PATH_BASE}icons/favicon-32x32.png`,
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: `${PATH_BASE}icons/msapplication-icon-144x144.png`,
        sizes: "144x144",
        type: "image/png",
      },
      {
        src: `${PATH_BASE}icons/mstile-150x150.png`,
        sizes: "150x150",
        type: "image/png",
      },
    ],
  },

  // Vuetify module configuration: https://go.nuxtjs.dev/config-vuetify
  // librerías
  vuetify: {
    customVariables: ['~/assets/variables.scss'],
    defaultAssets: {
      font: false,
      icons: 'mdi'
    },
    treeShake: true,
    lang: {
      locales: { es, en },
      current: "es",
    },

    theme: {
      dark: false,
      themes: {
        light: {
          primary: "#006DAE",
          accent: colors.grey.darken3,
          secondary: colors.amber.darken3,
          info: colors.teal.lighten1,
          warning: colors.amber.base,
          error: colors.deepOrange.accent4,
          success: colors.green.accent3,
          background: '#f2f5f8',

          public_primary: "#00109E",
          public_accent: "#E3ECFA",
          public_background: "#E3ECFA",
        },
        dark: {
          primary: "#006DAE",
          accent: colors.grey.darken3,
          secondary: colors.amber.darken3,
          info: colors.teal.lighten1,
          warning: colors.amber.base,
          error: colors.deepOrange.accent4,
          success: colors.green.accent3,
          background: '#000000',

          public_primary: "#00109E",
          public_accent: "#E3ECFA",
          public_background: "#E3ECFA",
        }
      }
    }
  },
  // Multilenguajes en páginas. 
  // En los json en la carpeta de locales se pueden configurar
  // estas variables
  i18n: {
    locales: ["es", 'en'],
    defaultLocale: "es",
    vueI18n: {
      fallbackLocale: "es",
      messages: {
        es,
        en,
      },
      numberFormats: {
        es: {
          currency: {
            style: "currency",
            currency: "MXN",
            notation: "standard",
            useGrouping: true,
            currencyDisplay: "code",
          },
          decimal: {
            style: "decimal",
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          },
          percent: {
            style: "percent",
            useGrouping: false,
          },
        },
      },
    },
  },

  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {
    postcss: null,
  },

  router: {
   base: PATH_BASE,
  },

  server: {
    host: process.env.HOST,
    port: process.env.PORT,
  },
}