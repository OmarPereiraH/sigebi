import toolServices from "@/services/tools";

// Logueo del usuario.
// **MANDAR LLAMAR AL MENÚ SIN LOS PERMISOS. 
// **MODIFICAR EL INDEX PARA QUE LLAME DIRECTAMENTE EL MENÚ, DEBE RETORNARLO DIRECTAMENTE. 

export default async function ({ $auth, $axios, redirect, store }) {
    if (!$auth.loggedIn) {
        return redirect('/');
    }

    if (!store.state.permissionsLoaded) {
        console.log('authenticated middleware');
        let url = toolServices.permission.getMyPermissions;

        await $axios.get(url)
            .then((response) => {
                store.commit('setPermissions', response.data);
                store.commit('setPermissionsLoaded', true);
            })
            .catch((error) => {
                console.log(error);
            });
    }

}