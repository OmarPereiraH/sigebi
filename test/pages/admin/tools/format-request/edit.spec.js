import Vuetify from 'vuetify';
import VueRouter from 'vue-router';
import axios from 'axios';
import { mount, createLocalVue } from '@vue/test-utils';
import i18nMock from '@/test/__mocks__/i18n-mock';
import AdminToolsFormatRequestEditPage from '@/pages/dashboard/tools/format-request/edit/_id.vue';
import RouteComponent from '@/components/route.vue';
import ContainerComponent from '@/components/container.vue';

jest.mock('axios', () => ({
  get: jest.fn(() => Promise.resolve({
    data: {
      id: null,
      name: null,
      isEnabled: null,
      inputs: [],
    }
  })),
}))

const localVue = createLocalVue();
localVue.use(Vuetify);
localVue.use(VueRouter);

const router = new VueRouter();

describe('AdminToolsFormatRequestEditPage', () => {
  let vuetify;

  beforeEach(() => {
    vuetify = new Vuetify();
  });

  test('is a Vue instance', () => {
    const wrapper = mount(AdminToolsFormatRequestEditPage, {
      localVue,
      vuetify,
      router,
      components: {
        'app-route': RouteComponent,
        'app-container': ContainerComponent,
      },
      propsData: {
        items: []
      },
      mocks: {
        $axios: axios,
        $t: i18nMock.t,
        route: {
          params: {
            id: 1
          }
        }
      },
      stubs: {
        id: true
      }
    });

    expect(wrapper.vm).toBeTruthy();
  });
});
