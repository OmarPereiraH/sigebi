import { mount, createLocalVue } from '@vue/test-utils';
import RouteComponent from '@/components/route.vue';

const localVue = createLocalVue();

describe('RouteComponent', () => {
  test('is a Vue instance', () => {
    const wrapper = mount(RouteComponent, {
      localVue,
      propsData: {
        title: 'My Title'
      }
    })
    expect(wrapper.vm).toBeTruthy()
  })
})