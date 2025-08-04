import Vuetify from 'vuetify'
import { mount, createLocalVue } from '@vue/test-utils';
import DefaultLayout from '@/layouts/default.vue';

const localVue = createLocalVue();
localVue.use(Vuetify)

describe('DefaultLayout', () => {
  let vuetify;

  beforeEach(() => {
    vuetify = new Vuetify()
  })

  test('is a Vue instance', () => {
    const wrapper = mount(DefaultLayout, {
      localVue,
      vuetify,
      propsData: {
        error: {
          statusCode: 400,
          message: "error"
        }
      },
      stubs: {
        Nuxt: true,
      }
    });

    expect(wrapper.vm).toBeTruthy()
  })
})