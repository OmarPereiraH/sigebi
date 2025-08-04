import Vuetify from 'vuetify'
import VueRouter from 'vue-router';
import { mount, createLocalVue, RouterLinkStub } from '@vue/test-utils';
import ErrorLayout from '@/layouts/error.vue';
import AppLogoComponent from '@/components/logo.vue';

const localVue = createLocalVue();
localVue.use(Vuetify)
localVue.use(VueRouter)

const router = new VueRouter();

describe('ErrorLayout', () => {
  let vuetify;

  beforeEach(() => {
    vuetify = new Vuetify()
  })

  test('is a Vue instance', () => {
    const wrapper = mount(ErrorLayout, {
      localVue,
      vuetify,
      router,
      components: {
        'app-logo': AppLogoComponent,
      },
      propsData: {
        error: {
          statusCode: 400,
          message: "error"
        }
      },
      stubs: {
        NuxtLink: RouterLinkStub
      }
    });

    expect(wrapper.vm).toBeTruthy()
  })
})