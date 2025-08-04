import Vuetify from 'vuetify';
import VueRouter from 'vue-router';
import axios from 'axios';
import { mount, createLocalVue } from '@vue/test-utils';
import i18nMock from '@/test/__mocks__/i18n-mock';
import AdminCatalogsSupplierIndexPage from '@/pages/dashboard/catalogs/supplier/index.vue';
import RouteComponent from '@/components/route.vue';
import ContainerComponent from '@/components/container.vue';

jest.mock('axios', () => ({
  get: jest.fn(() => Promise.resolve('value')),
}))

const localVue = createLocalVue();
localVue.use(Vuetify);
localVue.use(VueRouter);

const router = new VueRouter();

describe('AdminCatalogsSupplierIndexPage', () => {
  let vuetify;

  beforeEach(() => {
    vuetify = new Vuetify();
  });

  test('is a Vue instance', () => {
    const wrapper = mount(AdminCatalogsSupplierIndexPage, {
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
      }
    });

    expect(wrapper.vm).toBeTruthy();
  });
});
