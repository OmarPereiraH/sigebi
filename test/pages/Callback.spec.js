import Vuetify from 'vuetify'
import VueRouter from 'vue-router';
import { mount, createLocalVue } from '@vue/test-utils';
import CallbackPage from '@/pages/callback.vue';

const localVue = createLocalVue();
localVue.use(Vuetify)
localVue.use(VueRouter)

const router = new VueRouter();

describe('CallbackPage', () => {
  let vuetify;

  beforeEach(() => {
    vuetify = new Vuetify()
  })

  test('is a Vue instance', () => {
    const wrapper = mount(CallbackPage, {
      localVue,
      vuetify,
      router
    });

    expect(wrapper.vm).toBeTruthy()
  })
})