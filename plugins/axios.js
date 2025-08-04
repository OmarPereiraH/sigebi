export default function ({ $axios, $auth, store, redirect }) {
    $axios.defaults.headers.common['x-api-key'] = 'YourSecretApiKeyHere';

    $axios.onRequest(config => {
        config.headers.common["x-ip"] = store.getters.getPublicIp;
    })

    $axios.onResponseError(async (error) => {
        console.log("RESPONSE AXIOS ERROR", error?.response);
        console.log("REQUEST AXIOS ERROR", error?.request);
        
        if (error.response) {
            if (error.response.status === 401) {
                redirect('/');
            }
        }
        else if (error.request) {
            console.error('ERROR full', error)
            console.error('ERROR message', error?.message)
            console.error('Error HTTP: No se recibió respuesta', error.request);

            const expiration = localStorage.getItem("auth._token_expiration.local");

            if (expiration && Number(expiration) < Date.now()) {
                redirect('/');
            }
        } 
        else {
            console.error('Error inesperado:', error);
        }

        return Promise.reject(error);
    });
}