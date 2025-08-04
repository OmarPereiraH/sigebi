export const strict = false;
import axios from 'axios';
import menuAccess from "~/data/menu";

export const state = () => ({
  _darkMode: false,
  _sidebarLayout: "vertical",
  _fluid: true,
  _access: [],
  _publicIp: null,

  permissions: [],
  permissionsLoaded: false,
});

export const getters = {
  getDarkMode(state) {
    if (typeof window !== "undefined") {
      let darkMode = localStorage.getItem("dark_mode");

      if (darkMode != null) {
        state._darkMode = JSON.parse(darkMode);
      }

      return state._darkMode;
    } else {
      return state._darkMode;
    }
  },
  getSidebarLayout(state) {
    if (typeof window !== "undefined") {
      let sidebarLayout = localStorage.getItem("sidebar_layout");

      if (sidebarLayout != null) {
        state._sidebarLayout = sidebarLayout;
      }

      return state._sidebarLayout;
    } else {
      return state._sidebarLayout;
    }
  },
  getFluid(state) {
    if (typeof window !== "undefined") {
      let fluid = localStorage.getItem("fluid");

      if (fluid != null) {
        state._fluid = JSON.parse(fluid);
      }

      return state._fluid;
    } else {
      return state._fluid;
    }
  },
  getAccess(state) {

    return menuAccess; 
    
    const filterMenu = (menu) => {
      return menu.reduce((filtered, item) => {
        if (Array.isArray(item.views)) {
          const filteredViews = item.views.filter(subItem => window.$nuxt.$can(subItem.permission, subItem.permission));
          if (filteredViews.length > 0 && window.$nuxt.$can(item.permission, item.permission)) {
            filtered.push({ ...item, views: filteredViews });
          }
        } else if (window.$nuxt.$can(item.permission, item.permission)) {
          filtered.push(item);
        }
        return filtered;
      }, []);
    };

    return filterMenu(state._access);
    
  },
  getPublicIp(state) {
    if (typeof window !== "undefined") {
      let publicip = localStorage.getItem("public-ip");

      if (publicip != null) {
        state._publicIp = publicip;
      }

      return state._publicIp;
    } else {
      return state._publicIp;
    }
  },
};

export const actions = {
  async nuxtClientInit({ dispatch, commit, state, getters }, context) {
    // dispatch("loadPublicIp");
    dispatch("saveAccess", menuAccess);

    context.app.vuetify.framework.theme.isDark = getters.getDarkMode;
  },
  saveTheme({ commit }, payload) {
    commit("setDarkMode", payload);
    localStorage.setItem("dark_mode", payload);
  },
  saveFluid({ commit }, payload) {
    commit("setFluid", payload);
    localStorage.setItem("fluid", payload);
  },
  saveSidebarLayout({ commit }, payload) {
    commit("setSidebarLayout", payload);
    localStorage.setItem("sidebar_layout", payload);
  },
  saveAccess({ commit }, payload) {
    commit("setAccess", payload);
  },
  loadPublicIp({ commit }) {
    const customAxios = axios.create({});

    customAxios.get(`https://ipinfo.io/ip`).then(response => {
      commit("setPublicIp", response.data);

      localStorage.setItem("public-ip", response.data);
    }).catch(error => {
      console.error('Error al obtener la IP:', error);
    });
  },
};

export const mutations = {
  setDarkMode(state, darkMode) {
    state._darkMode = darkMode;
  },
  setFluid(state, fluid) {
    state._fluid = fluid;
  },
  setSidebarLayout(state, sidebarLayout) {
    state._sidebarLayout = sidebarLayout;
  },
  setAccess(state, access) {
    state._access = access;
  },
  setPublicIp(state, payload) {
    state._publicIp = payload;
  },
  setPermissions(state, permissions) {
    state.permissions = permissions;
  },
  setPermissionsLoaded(state, loaded) {
    state.permissionsLoaded = loaded;
  }
}; 
