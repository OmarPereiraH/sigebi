import Vue from 'vue'
import { Can } from '@casl/vue';
import { abilitiesPlugin } from '@casl/vue';
import ability from '@/services/ability';

Vue.component('can', Can);
Vue.use(abilitiesPlugin, ability);