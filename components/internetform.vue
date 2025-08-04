<template>
  <v-card class="pa-6" elevation="3">
    <v-form @submit.prevent="handleSubmit" ref="formRef">
      <!-- Región y Centro -->
      <v-row dense>
        <v-col cols="12" md="6">
          <v-text-field label="Región" v-model="form.region" readonly></v-text-field>
        </v-col>
        <v-col cols="12" md="6">
          <v-text-field label="Centro" v-model="form.center" readonly></v-text-field>
        </v-col>
      </v-row>

      <!-- ¿Cuenta con Internet? -->
      <v-row dense>
        <v-col cols="12">
          <v-radio-group v-model="form.hasInternet" label="¿Cuenta con Internet en el centro de trabajo?" row>
            <v-radio label="Sí" value="Sí"></v-radio>
            <v-radio label="No" value="No"></v-radio> 
          </v-radio-group>
        </v-col>
      </v-row>

      <!-- Fecha, tipo conexión, banda, equipos -->
      <v-row dense>
        <v-col cols="12" md="3">
          <v-text-field label="Fecha Contratación" type="date" v-model="form.contractDate"></v-text-field>
        </v-col>
        <v-col cols="12" md="3">
          <v-select
            label="Tipo de Conexión"
            :items="['Fibra óptica', 'Satelital', 'ADSL']"
            v-model="form.connectionType"
            required
          ></v-select>
        </v-col>
        <v-col cols="12" md="3">
          <v-select
            label="Ancho de Banda Contratado"
            :items="['10 Mbps', '20 Mbps', '50 Mbps']"
            v-model="form.bandwidth"
            required
          ></v-select>
        </v-col>
        <v-col cols="12" md="3">
          <v-text-field
            label="Equipos con Internet"
            type="number"
            v-model="form.devicesWithInternet"
            min="0"
          ></v-text-field>
        </v-col>
      </v-row>

      <!-- Financiado por, proveedor, estatus -->
      <v-row dense>
        <v-col cols="12" md="4">
          <v-select
            label="Financiado por"
            :items="['Gobierno', 'Escuela', 'Otro']"
            v-model="form.fundedBy"
            required
          ></v-select>
        </v-col>
        <v-col cols="12" md="4">
          <v-select
            label="Proveedor"
            :items="['Telmex', 'Megacable', 'Izzi']"
            v-model="form.provider"
            required
          ></v-select>
        </v-col>
        <v-col cols="12" md="4">
          <v-select
            label="Estatus Servicio"
            :items="['Activo', 'Inactivo']"
            v-model="form.serviceStatus"
            required
          ></v-select>
        </v-col>
      </v-row>

      <!-- Observaciones -->
      <v-row dense>
        <v-col cols="12">
          <v-textarea
            label="Observaciones"
            v-model="form.notes"
            auto-grow
            rows="2"
            placeholder="Documenta alguna observación..."
          ></v-textarea>
        </v-col>
      </v-row>

      <!-- Botones -->
      <v-row justify="end" dense>
        <v-btn type="submit" color="green" md="4" style="margin-left: 10px;" dark>BUSCAR</v-btn>
        <v-btn type="submit" color="green" md="4" dark>GUARDAR</v-btn>
      </v-row>
  

      <v-alert v-if="alert" type="success" class="mt-4">
        {{ alert }}
      </v-alert>
    </v-form>
  </v-card>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({
  region: 'REGIÓN 07',
  center: '21 DE MARZO MATUTINO',
  hasInternet: '',
  contractDate: '',
  connectionType: '',
  bandwidth: '',
  devicesWithInternet: '',
  fundedBy: '',
  provider: '',
  serviceStatus: '',
  notes: ''
})

const alert = ref('')
const formRef = ref(null)

function handleSubmit() {
  if (formRef.value?.validate()) {
    console.log('Formulario enviado:', form.value)
    alert.value = 'Formulario guardado correctamente.'
  }
}
</script>