const access = [
    {
        name: 'admin.home.title',
        icon: 'mdi-view-dashboard',
        path: '/dashboard/home',
        permission: 'home',
        views: null
    },
    {
        name: "admin.catalogs.title",
        icon: "mdi-file",
        permission: 'catalogs',
        views: [
            { name: "admin.catalogs.suppl|ier.title", path: "/dashboard/catalogs/index", permission: 'catalogs_supplier', },
            { name: "admin.catalogs.budgetitem.title", path: "/dashboard/catalogs/budget-item", permission: 'catalogs_budget_item', },
            { name: "admin.catalogs.material.title", path: "/dashboard/catalogs/material", permission: 'catalogs_material', },
            // { name: "admin.catalogs.center.title", path: "/dashboard/catalogs/center", permission: 'catalogs_center',*/ },
            // { name: "admin.catalogs.division.title", path: "/dashboard/catalogs/division", permission: 'catalogs_division', },
        ]
    },
    // VISTA DE INFRAESTRUCTURA 
    {
        name: "admin.form.title",
        icon: "mdi-file",
        permission: '',
        views: [
            { name: "admin.form.infraestructura.title", path: "/dashboard/infraestructura", permission: '', },
            //{ name: "admin.catalogs.budgetitem.title", path: "/dashboard/catalogs/budget-item", permission: 'catalogs_budget_item', },
            // { name: "admin.catalogs.material.title", path: "/dashboard/catalogs/material", permission: 'catalogs_material', },
            // { name: "admin.catalogs.center.title", path: "/dashboard/catalogs/center", permission: 'catalogs_center',*/ },
            // { name: "admin.catalogs.division.title", path: "/dashboard/catalogs/division", permission: 'catalogs_division', },
        ]
    },


    {
        name: "admin.process.title",
        icon: "mdi-briefcase",
        permission: 'process',
        views: [
            { name: "admin.process.poa.title", path: "/dashboard/process/poa", permission: 'process_poa', },
            { name: "admin.process.materialregistration.title", path: "/dashboard/process/material-registration", permission: 'process_material_registration',},
            { name: "admin.process.requisition.title", path: "/dashboard/process/requisition", permission: 'process_requisition', },
            { name: "admin.process.concentrated.title", path: "/dashboard/process/concentrated", permission: 'process_concentrated', },
            { name: "admin.process.invitation.title", path: "/dashboard/process/invitation", permission: 'process_invitation', },
            // { name: "admin.process.marketstudy.title", path: "/dashboard/process/market-study", permission: 'process_market_study', },
            // { name: "admin.process.technicaltable.title", path: "/dashboard/process/technical-table", permission: 'process_technical_table', },
            // { name: "admin.process.economictable.title", path: "/dashboard/process/economic-table", permission: 'process_economic_table', },
            // { name: "admin.process.order.title", path: "/dashboard/process/order", permission: 'process_order', },
            // { name: "admin.process.invoice.title", path: "/dashboard/process/invoice", permission: 'process_invoice', },
            // { name: "admin.process.payment.title", path: "/dashboard/process/payment", permission: 'process_payment', },
        ]
    },
    {
        name: 'admin.reports.title',
        icon: 'mdi-poll',
        permission: 'reports',
        views: [
            // { name: 'admin.reports.audit.title', path: '/dashboard/report/audit', permission: 'reports_audit', },
        ]
    },
    {
        name: 'admin.tools.title',
        icon: 'mdi-cog',
        permission: 'settings',
        views: [
            { name: 'admin.tools.mailsender.title', path: '/dashboard/tools/mail-sender', permission: 'settings_mail_sender', },
            { name: 'admin.tools.rolepermission.title', path: '/dashboard/tools/role-permission', permission: 'settings_role_permission', },
            { name: 'admin.tools.userpermission.title', path: '/dashboard/tools/user-permission', permission: 'settings_user_permission', },
            { name: 'admin.tools.signaturesettings.title', path: '/dashboard/tools/signature-settings', permission: 'settings_signature_settings', },
            { name: 'admin.tools.periodblocking.title', path: '/dashboard/tools/period-blocking', permission: 'settings_period_blocking', },
            // { name: 'admin.tools.notification.title', path: '/dashboard/tools/notification', permission: 'settings_notification', },
            // { name: 'admin.tools.contract.title', path: '/dashboard/tools/contract', permission: 'settings_contract', },
        ]
    },
    
]

export default access;