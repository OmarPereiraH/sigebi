import Vuetify from 'vuetify'
import { mount, createLocalVue } from '@vue/test-utils';
import SearchComponent from '@/components/search.vue';
import AppHotKeys from '@/components/hot-keys.vue';

const localVue = createLocalVue();
localVue.use(Vuetify)

describe('SearchComponent', () => {
  let vuetify;

  beforeEach(() => {
    vuetify = new Vuetify()
  })

  test('is a Vue instance', () => {
    const wrapper = mount(SearchComponent, {
      localVue,
      vuetify,
      components: {
        'app-hot-keys': AppHotKeys
      }
    })

    expect(wrapper.vm).toBeTruthy()
  })
})