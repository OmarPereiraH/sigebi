import Vuetify from 'vuetify'
import VueRouter from 'vue-router';
import Vuex from 'vuex';
import { mount, createLocalVue, RouterLinkStub } from '@vue/test-utils';
import AdminLayout from '@/layouts/admin.vue';
import AppLogoComponent from '@/components/logo.vue';
import AccessLogoComponent from '@/components/access.vue';
import VersionInfoComponent from '@/components/version-info.vue';
import SearchComponent from '@/components/search.vue';
import ThemeComponent from '@/components/theme.vue';
import AccountComponent from '@/components/account.vue';
import AlertComponent from '@/components/alert.vue';

const localVue = createLocalVue();
localVue.use(Vuetify)
localVue.use(VueRouter)
localVue.use(Vuex)

const store = new Vuex.Store({
  state: {
  },
  getters: {
    
  },
});

const router = new VueRouter();

describe('AdminLayout', () => {
  let vuetify;

  beforeEach(() => {
    vuetify = new Vuetify()
  })

  test('is a Vue instance', () => {
    const wrapper = mount(AdminLayout, {
      localVue,
      vuetify,
      router,
      store,
      components: {
        'app-logo': AppLogoComponent,
        'app-access': AccessLogoComponent,
        'app-version-info': VersionInfoComponent,
        'app-search': SearchComponent,
        'app-theme': ThemeComponent,
        'app-account': AccountComponent,
        'app-alert': AlertComponent
      },
      stubs: {
        Nuxt: true,
        'app-hot-keys': true,
        NuxtLink: RouterLinkStub
      }
    });

    expect(wrapper.vm).toBeTruthy()
  })
})