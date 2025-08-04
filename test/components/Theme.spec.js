import Vuetify from 'vuetify'
import { mount, createLocalVue } from '@vue/test-utils';
import ThemeComponent from '@/components/theme.vue';

const localVue = createLocalVue();
localVue.use(Vuetify)

describe('ThemeComponent', () => {
  let vuetify;

  beforeEach(() => {
    vuetify = new Vuetify()
  })

  test('is a Vue instance', () => {
    const wrapper = mount(ThemeComponent, {
      localVue,
      vuetify,
    })

    expect(wrapper.vm).toBeTruthy()
  })
})