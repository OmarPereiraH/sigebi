import Vuetify from 'vuetify'
import Vuex from 'vuex';
import { mount, createLocalVue } from '@vue/test-utils';
import AlertComponent from '@/components/alert.vue';

const localVue = createLocalVue();
localVue.use(Vuetify)
localVue.use(Vuex)

const store = new Vuex.Store({
  state: {
  },
  getters: {
    
  },
});

describe('AlertComponent', () => {
  let vuetify;

  beforeEach(() => {
    vuetify = new Vuetify()
  })

  test('is a Vue instance', () => {
    const wrapper = mount(AlertComponent, {
      localVue,
      vuetify,
      store
    });

    expect(wrapper.vm).toBeTruthy()
  })
})