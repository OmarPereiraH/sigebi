import Vuetify from 'vuetify'
import VueRouter from 'vue-router';
import { mount, createLocalVue } from '@vue/test-utils';
import AccessComponent from '@/components/access.vue';

const localVue = createLocalVue();
localVue.use(Vuetify)
localVue.use(VueRouter)

const router = new VueRouter();

describe('AccessComponent', () => {
  let vuetify;

  beforeEach(() => {
    vuetify = new Vuetify()
  })

  test('is a Vue instance', () => {
    const wrapper = mount(AccessComponent, {
      localVue,
      vuetify,
      router
    });

    expect(wrapper.vm).toBeTruthy()
  })
})