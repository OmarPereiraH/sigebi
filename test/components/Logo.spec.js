import { mount, createLocalVue } from '@vue/test-utils'
import LogoComponent from '@/components/logo.vue'

const localVue = createLocalVue();

describe('LogoComponent', () => {
  test('is a Vue instance', () => {
    const wrapper = mount(LogoComponent, {
      localVue
    })
    expect(wrapper.vm).toBeTruthy()
  })
})