import { mount, createLocalVue } from '@vue/test-utils';
import AccountComponent from '@/components/account.vue';

const localVue = createLocalVue();

describe('AccountComponent', () => {
  test('is a Vue instance', () => {
    const wrapper = mount(AccountComponent, {
      localVue
    })
    expect(wrapper.vm).toBeTruthy()
  })
})