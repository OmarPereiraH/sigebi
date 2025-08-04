<template>
  <div>
    <app-route :title="title"></app-route>

    <v-row>
      <can I="home_bills_view" a="home_bills_view">
        <v-col cols="12" md="9">
          <v-card outlined class="custom-card">
            <v-card-title>
              {{ $t('admin.home.bills.title') }}
              <v-spacer></v-spacer>

              <v-btn small plain color="secondary">
                {{ $t('viewmore') }}
              </v-btn>
            </v-card-title>

            <v-card-text>
              <BarChart :chart-data="barChartData" :options="chartOptions" :height="250" />
            </v-card-text>
          </v-card>
        </v-col>
      </can>

      <can I="home_budget_view" a="home_budget_view">
        <v-col cols="12" md="3">
          <v-card outlined class="custom-card">
            <v-card-title>
              {{ $t('admin.home.budget.title') }}
              <v-spacer></v-spacer>

              <v-btn small plain color="secondary">
                {{ $t('viewmore') }}
              </v-btn>
            </v-card-title>

            <v-card-text>
              <DoughnutChart :chart-data="doughnutChartData" :options="chartOptions" />

              <br>

              <ul>
                <li v-for="(label, index) in doughnutChartData.labels" :key="index" style="margin-bottom: 8px;">
                  <span :style="{
                    display: 'inline-block',
                    width: '12px',
                    height: '12px',
                    backgroundColor: doughnutChartData.datasets[0].backgroundColor[index],
                    marginRight: '8px',
                    borderRadius: '50%',
                  }">
                  </span>
                  <strong>{{ label }}</strong>: {{ doughnutChartData.datasets[0].data[index] | currency }}
                </li>
              </ul>
            </v-card-text>
          </v-card>
        </v-col>
      </can>
    </v-row>
  </div>
</template>

<script>
import dashboardServices from "@/services/dashboard";

export default {
  name: 'HomePage',
  layout: 'admin',
  data() {
    return {
      title: this.$t('admin.home.property.welcome', { name: this.$auth?.user?.fullname }),

      barChartData: {
        labels: ['Septiembre', 'Octubre', 'Noviembre',],
        datasets: [
          {
            label: 'DG',
            data: [10, 15, 12,],
            backgroundColor: '#006DAE',
            tension: 0.4
          },
          {
            label: 'DAF',
            data: [8, 12, 10,],
            backgroundColor: '#FF8B00',
            tension: 0.4
          },
          {
            label: 'DU',
            data: [5, 8, 7,],
            backgroundColor: '#28B463',
            tension: 0.4
          },
          {
            label: 'DB',
            data: [7, 10, 9,],
            backgroundColor: '#C0392B',
            tension: 0.4
          },
          {
            label: 'DA',
            data: [6, 9, 8,],
            backgroundColor: '#9B59B6',
            tension: 0.4
          },
          {
            label: 'DHO',
            data: [4, 6, 5,],
            backgroundColor: '#F39C12',
            tension: 0.4
          },
          {
            label: 'DP',
            data: [9, 14, 11,],
            backgroundColor: '#3498DB',
            tension: 0.4
          },
          {
            label: 'DV',
            data: [3, 5, 4,],
            backgroundColor: '#E74C3C',
            tension: 0.4
          }
        ]
      },

      doughnutChartData: {
        labels: [],
        datasets: [],
      },

      chartOptions: {
        responsive: false,
        maintainAspectRatio: false,
      }
    }
  },
  mounted() {
    //this.getCurrentAnual();
  },
  methods: {
    async getCurrentAnual() {
      let url = dashboardServices.budgetAnalysis.getCurrentAnual;

      this.$axios.get(url)
        .then((response) => {
          this.doughnutChartData = response.data;
        })
        .catch((error) => {
          this.$awn.alert(error)
        })
    }
  },
  head() {
    return {
      title: this.title
    }
  }
}
</script>

<style scoped>
.chart-container {
  height: 300px;
  position: relative;
}

.custom-card {
  height: 100%;
}
</style>