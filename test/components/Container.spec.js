import { mount, createLocalVue } from '@vue/test-utils';
import ContainerComponent from '@/components/container.vue';

const localVue = createLocalVue();

describe('ContainerComponent', () => {
  test('is a Vue instance', () => {
    const wrapper = mount(ContainerComponent, {
      localVue
    })
    expect(wrapper.vm).toBeTruthy()
  })
})