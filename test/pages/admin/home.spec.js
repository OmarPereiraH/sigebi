import Vuetify from 'vuetify'
import VueRouter from 'vue-router';
import { mount, createLocalVue } from '@vue/test-utils';
import AdminHomePage from '@/pages/dashboard/home.vue';
import RouteComponent from '@/components/route.vue';

const localVue = createLocalVue();
localVue.use(Vuetify)
localVue.use(VueRouter)

const router = new VueRouter();

describe('AdminHomePage', () => {
  let vuetify;

  beforeEach(() => {
    vuetify = new Vuetify()
  })

  test('is a Vue instance', () => {
    const wrapper = mount(AdminHomePage, {
      localVue,
      vuetify,
      router,
      components: {
        'app-route': RouteComponent,
      }
    });

    expect(wrapper.vm).toBeTruthy()
  })
})