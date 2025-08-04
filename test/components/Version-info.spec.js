import Vuetify from 'vuetify'
import { mount, createLocalVue } from '@vue/test-utils';
import VersionInfoComponent from '@/components/version-info.vue';

const localVue = createLocalVue();
localVue.use(Vuetify)

describe('VersionInfoComponent', () => {
  let vuetify;

  beforeEach(() => {
    vuetify = new Vuetify()
  })

  test('is a Vue instance', () => {
    const wrapper = mount(VersionInfoComponent, {
      localVue,
      vuetify,
    })

    expect(wrapper.vm).toBeTruthy()
  })
})