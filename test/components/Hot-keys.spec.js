import { mount, createLocalVue } from '@vue/test-utils';
import HotKeyscomponent from '@/components/hot-keys.vue';

const localVue = createLocalVue();

describe('HotKeyscomponent', () => {
  test('is a Vue instance', () => {
    const wrapper = mount(HotKeyscomponent, {
      localVue,
      propsData: {
        shortcuts: []
      }
    })
    expect(wrapper.vm).toBeTruthy()
  })
})