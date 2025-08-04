<template>
  <div>
    <v-row>
      <v-col cols="12" md="3">
        asd
      </v-col>
    </v-row>
  </div>
</template>

<script>
export default {
  data() {
    return {
      model: null,
      modules: [
        {
          name: "Catálogos",
          icon: "mdi-file",
          views: [
            { name: "Agentes", path: "/dashboard/catalogs/agent" },
            { name: "Almacenes", path: "/dashboard/catalogs/expense" },
            { name: "Modalidad de pago", path: "/dashboard/catalogs/paymentmethod" },
            { name: "Productos", path: "/dashboard/catalogs/product" },
            { name: "Proveedores", path: "/dashboard/catalogs/supplier" },
            { name: "Proyectos", path: "/dashboard/catalogs/proyect" },
            { name: "Servicios", path: "/dashboard/catalogs/service" },
            { name: "Sucursales", path: "/dashboard/catalogs/branch" },
          ]
        },
        {
          name: "Procesos",
          icon: "mdi-briefcase",
          views: [
            {
              name: "Gestión de Requisiciones",
              path: "/dashboard/process/requisitions"
            },
            {
              name: "Gestión de Cotizaciones",
              path: "/dashboard/process/quotations"
            },
            {
              name: "Formalización de Solicitudes de Compra",
              path: "/dashboard/process/purchase-requests"
            },
            {
              name: "Autorización de la Compra",
              path: "/dashboard/process/purchase-authorization"
            },
            {
              name: "Publicación en Portales",
              path: "/dashboard/process/portals-publication"
            },
            {
              name: "Asignación de Partidas",
              path: "/dashboard/process/allocation"
            },
            {
              name: "Gestión de Pedidos y Recepción",
              path: "/dashboard/process/orders-reception"
            },
            {
              name: "Gestión de Facturación y Activos Fijos",
              path: "/dashboard/process/billing-assets"
            }
          ]
        },
        {
          name: 'Reportes',
          icon: 'mdi-poll',
          views: [
            { name: 'Reporte 1', path: '/dashboard/reports/1' },
            { name: 'Reporte 2', path: '/dashboard/reports/2' },
            { name: 'Reporte 3', path: '/dashboard/reports/3' },
            { name: 'Reporte 4', path: '/dashboard/reports/4' },
          ]
        },
        {
          name: 'Herramientas',
          icon: 'mdi-cog',
          views: [
            { name: 'Solicitud de formato', path: '/dashboard/tools/format-request' },
            { name: 'Configuraciones', path: '/dashboard/tools/setting' },
            { name: 'Receptor de correo', path: '/dashboard/tools/mail-receiver' },
            { name: 'Grupo', path: '/dashboard/tools/group' },
            { name: 'Usuario', path: '/dashboard/tools/user' },
          ]
        },
      ]
    };
  },
};
</script>
