import Vue from "vue"
import VueAWN from "vue-awesome-notifications"
import 'vue-awesome-notifications/dist/styles/style.css';

export default ({ app, store, i18n }) => {
    Vue.use(VueAWN, {
        position: "bottom-right",
        maxNotifications: 10,
        durations: {
            global: 5000,
            tip: 5000,
            info: 5000,
            success: 5000,
            warning: 5000,
            alert: 5000,
        },
        labels: {
            tip: i18n.t('labels.tip'),
            info: i18n.t('labels.info'),
            success: i18n.t('labels.success'),
            warning: i18n.t('labels.warning'),
            alert: i18n.t('labels.alert'),
            async: i18n.t('labels.async'),
            confirm: i18n.t('labels.confirm'),
            confirmOk: i18n.t('labels.confirmOk'),
            confirmCancel: i18n.t('labels.confirmCancel'),
        },
        icons: {
            enabled: true,
            prefix: "<i class='mdi mdi-",
            suffix: "'></i>",
            tip: i18n.t('icons.tip'),
            info: i18n.t('icons.info'),
            success: i18n.t('icons.success'),
            warning: i18n.t('icons.warning'),
            alert: i18n.t('icons.alert'),
            async: i18n.t('icons.async'),
            confirm: i18n.t('icons.confirm'),
        },
        messages: {
            async: i18n.t('messages.async'),
            "async-block": i18n.t('messages.asyncblock'),
        }
    });
};
