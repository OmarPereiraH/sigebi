<template>
    <div>
        <app-route :title="title" :routes="routes">
        </app-route>

        <can I="process_requisition_add" a="process_requisition_add">
            <app-container customClass="pa-0">
                <template v-slot:actions>
                    <v-spacer></v-spacer>

                    <v-btn small plain class="mr-2" @click=closeForm()>Cerrar</v-btn>
                    <v-btn v-if="requisitionData.id != null" small outlined class="mr-2" :disabled="step == 1"
                        @click="step -= 1">Anterior</v-btn>
                    <v-btn v-if="requisitionData.id != null" small outlined class="mr-2" :disabled="step == 3"
                        @click="nextStep()">Siguiente</v-btn>
                    <v-btn v-if="requisitionData.id != null" small outlined class="mr-2" :disabled="step < 3"
                        color="primary" @click="saveForm()">Guardar</v-btn>
                </template>

                <template v-slot:content>
                    <div v-if="requisitionLoading">
                        <v-skeleton-loader class="mx-auto" max-width="100%"
                            type="image, table-tbody"></v-skeleton-loader>
                    </div>

                    <div v-else>
                        <div v-if="requisitionData.id == null">
                            <v-alert type="error" border="left" prominent>No disponible</v-alert>
                        </div>

                        <div v-else>
                            <v-stepper v-model="step" flat>
                                <v-stepper-header class="elevation-1">
                                    <v-stepper-step :complete="step > 1" step="1">
                                        Historial
                                        <small>Revisa los comentarios realizados.</small>
                                    </v-stepper-step>

                                    <v-divider></v-divider>

                                    <v-stepper-step :complete="step > 2" step="2">
                                        Solicitud
                                        <small>Aplica los cambios a tu solicitud.</small>
                                    </v-stepper-step>

                                    <v-divider></v-divider>

                                    <v-stepper-step :complete="step > 3" step="3">
                                        Comentarios
                                        <small>Coloca un mensaje en la solicitud.</small>
                                    </v-stepper-step>
                                </v-stepper-header>

                                <v-stepper-items>
                                    <v-stepper-content step="1">
                                        <v-timeline align-top :dense="$vuetify.breakpoint.smAndDown">
                                            <v-timeline-item v-for="(item, i) in requisitionData.statusLogs" :key="i"
                                                :color="item.statusColor" fill-dot>
                                                <v-card :color="item.statusColor" dark>
                                                    <v-card-title>
                                                        {{ item.user }}
                                                    </v-card-title>

                                                    <v-card-subtitle>
                                                        {{ item.createdAt }}
                                                    </v-card-subtitle>

                                                    <v-card-text>
                                                        {{ item.comment }}
                                                    </v-card-text>
                                                </v-card>
                                            </v-timeline-item>
                                        </v-timeline>
                                    </v-stepper-content>

                                    <v-stepper-content step="2">
                                        <v-card outlined>
                                            <v-card-text>
                                                <v-row dense class="pt-2">
                                                    <v-col cols="12" md="6">
                                                        <v-autocomplete :items="departmentsData"
                                                            :loading="departmentsLoading"
                                                            v-model="requisitionData.departmentId" item-value="id"
                                                            item-text="name" label="Dirección" persistent-hint
                                                            hint="Selecciona la dirección desde el cual se originará tu requisición."
                                                            :error-messages="requisitionDataDepartmentIdErrors"
                                                            @input="$v.requisitionData.departmentId.$touch()"
                                                            @blur="$v.requisitionData.departmentId.$touch()" clearable
                                                            outlined dense :menu-props="{ bottom: true, offsetY: true }"
                                                            disabled>
                                                        </v-autocomplete>
                                                    </v-col>
                                                </v-row>

                                                <v-row dense>
                                                    <v-col cols="12" md="6">
                                                        <v-autocomplete :items="budgetItemsData"
                                                            :loading="budgetItemsLoading"
                                                            v-model="requisitionData.budgetItemId" item-value="id"
                                                            item-text="name" label="Partida presupuestal"
                                                            persistent-hint clearable outlined dense
                                                            :error-messages="requisitionDataBudgetItemIdErrors"
                                                            @input="$v.requisitionData.budgetItemId.$touch()"
                                                            @blur="$v.requisitionData.budgetItemId.$touch()"
                                                            :menu-props="{ bottom: true, offsetY: true }" disabled>

                                                            <template v-slot:item="{ item }">
                                                                <v-list-item-content>
                                                                    <v-list-item-title>{{ item.code
                                                                        }}</v-list-item-title>
                                                                    <v-list-item-subtitle>{{ item.name
                                                                        }}</v-list-item-subtitle>
                                                                </v-list-item-content>
                                                            </template>

                                                            <template v-slot:selection="data">
                                                                {{ `${data.item.name} (${data.item.code})` }}
                                                            </template>
                                                        </v-autocomplete>
                                                    </v-col>

                                                    <v-col cols="12" md="6">
                                                        <v-text-field v-model="formattedBudget"
                                                            label="Presupuesto disponible" outlined dense disabled
                                                            hide-details>

                                                        </v-text-field>
                                                    </v-col>

                                                    <v-col cols="12" md="6">
                                                        <div v-if="requisitionData.fileQuote" class="pb-5">
                                                            <button @click="downloadFile(requisitionData.fileQuote)"
                                                                style="color: blue">Descargar cotización</button>
                                                        </div>

                                                        <v-file-input v-model="fileQuote" :rules="rulesFile"
                                                            truncate-length="15" small-chips label="Cotización"
                                                            persistent-hint hint="Selecciona el archivo." outlined dense
                                                            accept=".doc,.docx,.xls,.xlsx,.pdf">
                                                        </v-file-input>
                                                    </v-col>

                                                    <v-col cols="12" md="6">
                                                        <div v-if="requisitionData.fileEmail" class="pb-5">
                                                            <button @click="downloadFile(requisitionData.fileEmail)"
                                                                style="color: blue">Descargar confirmación</button>
                                                        </div>

                                                        <v-file-input v-model="fileEmail" :rules="rulesFile"
                                                            truncate-length="15" small-chips
                                                            label="Confirmación del correo" persistent-hint
                                                            hint="Selecciona el archivo." outlined dense accept=".pdf">
                                                        </v-file-input>
                                                    </v-col>

                                                    <v-col cols="12" md="6">
                                                        <v-checkbox v-model="requisitionData.hasFileAnnex2"
                                                            label="¿Es marca y/o proveedor determinado?">
                                                        </v-checkbox>

                                                        <div v-if="requisitionData.fileAnnex2" class="pb-5">
                                                            <button @click="downloadFile(requisitionData.fileAnnex2)"
                                                                style="color: blue">Descargar anexo 2</button>
                                                        </div>

                                                        <v-file-input v-model="fileAnnex2" :rules="rulesFile"
                                                            truncate-length="15" small-chips label="Anexo 2"
                                                            persistent-hint hint="Selecciona el archivo." outlined dense
                                                            accept=".doc,.docx,.xls,.xlsx,.pdf"
                                                            :error-messages="requisitionDatafileAnnex2Errors"
                                                            @input="$v.fileAnnex2.$touch()"
                                                            @blur="$v.fileAnnex2.$touch()">
                                                        </v-file-input>
                                                    </v-col>

                                                    <v-col cols="12" md="6">
                                                        <v-checkbox v-model="requisitionData.hasFileValidation"
                                                            label="¿Ocupa instalación?">
                                                        </v-checkbox>

                                                        <div v-if="requisitionData.fileValidation" class="pb-5">
                                                            <button
                                                                @click="downloadFile(requisitionData.fileValidation)"
                                                                style="color: blue">Descargar validación</button>
                                                        </div>

                                                        <v-file-input v-model="fileValidation" :rules="rulesFile"
                                                            truncate-length="15" small-chips
                                                            label="Validación de infraestructura" persistent-hint
                                                            hint="Selecciona el archivo." outlined dense
                                                            accept=".doc,.docx,.xls,.xlsx,.pdf"
                                                            :error-messages="requisitionDatafileValidationErrors"
                                                            @input="$v.fileValidation.$touch()"
                                                            @blur="$v.fileValidation.$touch()">
                                                        </v-file-input>
                                                    </v-col>
                                                </v-row>
                                            </v-card-text>
                                        </v-card>

                                        <br>

                                        <v-card outlined>
                                            <v-simple-table dense>
                                                <template v-slot:default>
                                                    <thead>
                                                        <tr>
                                                            <th>Material</th>
                                                            <th>Cantidad</th>
                                                            <th>Acciones</th>
                                                        </tr>
                                                    </thead>

                                                    <tbody>
                                                        <tr v-for="(item, index) in requisitionData.items" :key="index">
                                                            <td>
                                                                {{ item.itemName }}
                                                            </td>
                                                            <td>
                                                                {{ item.amount }}
                                                            </td>
                                                            <td>
                                                                <v-btn small icon color="secondary"
                                                                    @click="editItem(item)">
                                                                    <v-icon>mdi-pencil</v-icon>
                                                                </v-btn>
                                                                <v-btn v-if="index > 0" small icon color="error"
                                                                    @click="deleteItem()">
                                                                    <v-icon>mdi-delete</v-icon>
                                                                </v-btn>
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </template>
                                            </v-simple-table>
                                        </v-card>

                                        <br>

                                        <v-card outlined>
                                            <v-card-title>
                                                Registros completados: {{ completedRecords.text }}
                                                <v-spacer></v-spacer>

                                                <v-dialog v-model="distributionDialog" max-width="1000px" scrollable>
                                                    <template v-slot:activator="{ on, attrs }">
                                                        <v-btn small outlined color="primary" dark class="mb-2"
                                                            v-bind="attrs" v-on="on">
                                                            Agregar Distribución
                                                        </v-btn>
                                                    </template>

                                                    <v-card>
                                                        <v-card-title>
                                                            <span class="text-h5">
                                                                {{ distributionTitle }}
                                                            </span>
                                                        </v-card-title>

                                                        <v-card-text>
                                                            <v-container>
                                                                <v-row dense>
                                                                    <v-col cols="12">
                                                                        <v-text-field
                                                                            v-model="distributionItem.departure"
                                                                            label="Partida" dense outlined
                                                                            :error-messages="distributionItemDepartureErrors"
                                                                            @input="$v.distributionItem.departure.$touch();"
                                                                            @blur="$v.distributionItem.departure.$touch();"></v-text-field>
                                                                    </v-col>
                                                                    <v-col cols="12" sm="6">
                                                                        <v-autocomplete
                                                                            v-model="distributionItem.itemName"
                                                                            :items="filteredItemsData"
                                                                            :search-input.sync="itemSearch" dense
                                                                            clearable outlined label="Material"
                                                                            item-text="itemName" item-value="itemName"
                                                                            :error-messages="distributionItemItemNameErrors"
                                                                            @input="$v.distributionItem.itemName.$touch();"
                                                                            @blur="$v.distributionItem.itemName.$touch();">

                                                                            <template v-slot:no-data>
                                                                                <v-list-item>
                                                                                    <v-list-item-title>
                                                                                        No se ha encontrado {{
                                                                                            itemSearch
                                                                                        }},

                                                                                        <strong>¿Quieres
                                                                                            agregarlo?</strong>
                                                                                    </v-list-item-title>
                                                                                </v-list-item>
                                                                            </template>

                                                                            <template v-slot:item="{ item }">
                                                                                <v-list-item-content>
                                                                                    <v-list-item-subtitle>
                                                                                        {{ item.itemName }}
                                                                                    </v-list-item-subtitle>
                                                                                </v-list-item-content>
                                                                            </template>
                                                                        </v-autocomplete>
                                                                    </v-col>
                                                                    <v-col cols="12" sm="6">
                                                                        <v-select v-model="distributionItem.place"
                                                                            :items="placesData" label="Lugar de entrega"
                                                                            dense outlined
                                                                            :error-messages="distributionItemPlaceErrors"
                                                                            @input="$v.distributionItem.place.$touch();"
                                                                            @blur="$v.distributionItem.place.$touch();"></v-select>
                                                                    </v-col>
                                                                    <v-col cols="12" sm="6">
                                                                        <v-text-field
                                                                            v-model="distributionItem.contactName"
                                                                            label="Nombre del Contacto" dense outlined
                                                                            :disabled="distributionItem.place === 'ALMACÉN DE OFICINAS CENTRALES'"
                                                                            :error-messages="distributionItemContactNameErrors"
                                                                            @input="$v.distributionItem.contactName.$touch();"
                                                                            @blur="$v.distributionItem.contactName.$touch();"></v-text-field>
                                                                    </v-col>
                                                                    <v-col cols="12" sm="6">
                                                                        <v-text-field
                                                                            v-model="distributionItem.contactAddress"
                                                                            label="Domicilio del Contacto" dense
                                                                            outlined
                                                                            :disabled="distributionItem.place === 'ALMACÉN DE OFICINAS CENTRALES'"
                                                                            :error-messages="distributionItemContactAddressErrors"
                                                                            @input="$v.distributionItem.contactAddress.$touch();"
                                                                            @blur="$v.distributionItem.contactAddress.$touch();">
                                                                        </v-text-field>
                                                                    </v-col>
                                                                    <v-col cols="12" sm="6">
                                                                        <v-text-field
                                                                            v-model="distributionItem.contactPhone"
                                                                            label="Teléfono del Contacto" dense outlined
                                                                            :disabled="distributionItem.place === 'ALMACÉN DE OFICINAS CENTRALES'"
                                                                            :error-messages="distributionItemContactPhoneErrors"
                                                                            @input="$v.distributionItem.contactPhone.$touch();"
                                                                            @blur="$v.distributionItem.contactPhone.$touch();"></v-text-field>
                                                                    </v-col>
                                                                    <v-col cols="12" sm="6">
                                                                        <v-autocomplete
                                                                            v-model="distributionItem.municipality"
                                                                            :items="municipalityData" label="Municipio"
                                                                            dense outlined item-text="name"
                                                                            item-value="name"
                                                                            :disabled="distributionItem.place === 'ALMACÉN DE OFICINAS CENTRALES'"
                                                                            :error-messages="distributionItemMunicipalityErrors"
                                                                            @input="$v.distributionItem.municipality.$touch();"
                                                                            @blur="$v.distributionItem.municipality.$touch();">

                                                                        </v-autocomplete>
                                                                    </v-col>
                                                                    <v-col cols="12" sm="6">
                                                                        <v-autocomplete
                                                                            v-model="distributionItem.administrativeUnit"
                                                                            :items="filteredAdministrativeUnits"
                                                                            label="Unidad Administrativa" dense outlined
                                                                            item-text="name" item-value="name"
                                                                            :disabled="!distributionItem.municipality"
                                                                            :error-messages="distributionItemAdministrativeUnitErrors"
                                                                            @input="$v.distributionItem.administrativeUnit.$touch();"
                                                                            @blur="$v.distributionItem.administrativeUnit.$touch();">
                                                                        </v-autocomplete>
                                                                    </v-col>
                                                                    <v-col cols="12" sm="6">
                                                                        <v-text-field
                                                                            v-model="distributionItem.amountForAdministrativeUnit"
                                                                            label="Monto para Unidad Administrativa"
                                                                            dense outlined @keypress="$intFormat()"
                                                                            :disabled="!distributionItem.municipality"
                                                                            :error-messages="distributionItemAmountForAdministrativeUnitErrors"
                                                                            @input="$v.distributionItem.amountForAdministrativeUnit.$touch();"
                                                                            @blur="$v.distributionItem.amountForAdministrativeUnit.$touch();">
                                                                        </v-text-field>
                                                                    </v-col>
                                                                    <v-col cols="12" sm="6">
                                                                        <v-autocomplete
                                                                            v-model="distributionItem.center"
                                                                            :items="filteredCenters" label="Centro"
                                                                            dense outlined item-text="name"
                                                                            item-value="name"
                                                                            :disabled="!distributionItem.municipality || distributionItem.place === 'ALMACÉN DE OFICINAS CENTRALES'"
                                                                            :error-messages="distributionItemCenterErrors"
                                                                            @input="$v.distributionItem.center.$touch();"
                                                                            @blur="$v.distributionItem.center.$touch();">
                                                                        </v-autocomplete>
                                                                    </v-col>
                                                                    <v-col cols="12" sm="6">
                                                                        <v-autocomplete
                                                                            v-model="distributionItem.workshop"
                                                                            :items="workshopData" label="Taller" dense
                                                                            outlined item-text="name" item-value="name"
                                                                            :disabled="!distributionItem.municipality"
                                                                            :error-messages="distributionItemWorkshopErrors"
                                                                            @input="$v.distributionItem.workshop.$touch();"
                                                                            @blur="$v.distributionItem.workshop.$touch();">

                                                                        </v-autocomplete>
                                                                    </v-col>
                                                                    <v-col cols="12">
                                                                        <v-text-field
                                                                            v-model="distributionItem.responsible"
                                                                            label="Responsable" dense outlined
                                                                            :error-messages="distributionItemResponsibleErrors"
                                                                            @input="$v.distributionItem.responsible.$touch();"
                                                                            @blur="$v.distributionItem.responsible.$touch();">
                                                                        </v-text-field>
                                                                    </v-col>
                                                                </v-row>
                                                            </v-container>
                                                        </v-card-text>

                                                        <v-card-actions>
                                                            <v-spacer></v-spacer>
                                                            <v-btn color="red darken-1" text
                                                                @click="closeDistribution">Cancelar</v-btn>
                                                            <v-btn color="blue darken-1" text
                                                                @click="saveDistribution">Guardar</v-btn>
                                                        </v-card-actions>
                                                    </v-card>
                                                </v-dialog>
                                            </v-card-title>

                                            <v-simple-table dense>
                                                <template v-slot:default>
                                                    <thead>
                                                        <tr>
                                                            <th>Partida</th>
                                                            <th>Material</th>
                                                            <th>Lugar</th>
                                                            <th>Nombre de contacto</th>
                                                            <th>Domicilio</th>
                                                            <th>Telefono</th>
                                                            <th>Municipio</th>
                                                            <th>Unidad administrativa</th>
                                                            <th>Cantidad por unidad administrativa</th>
                                                            <th>Plantel o centro educativo</th>
                                                            <th>Taller de capacitación</th>
                                                            <th>Nombre del responsable del bien</th>
                                                            <th>Acciones</th>
                                                        </tr>
                                                    </thead>

                                                    <tbody>
                                                        <tr v-for="(item, index) in requisitionData.distribution"
                                                            :key="index">
                                                            <td>{{ item.departure }}</td>
                                                            <td>{{ item.itemName }}</td>
                                                            <td>{{ item.place }}</td>
                                                            <td>{{ item.contactName }}</td>
                                                            <td>{{ item.contactAddress }}</td>
                                                            <td>{{ item.contactPhone }}</td>
                                                            <td>{{ item.municipality }}</td>
                                                            <td>{{ item.administrativeUnit }}</td>
                                                            <td>{{ item.amountForAdministrativeUnit }}</td>

                                                            <td>{{ item.center }}</td>
                                                            <td>{{ item.workshop }}</td>
                                                            <td>{{ item.responsible }}</td>

                                                            <td>
                                                                <v-btn icon color="primary"
                                                                    @click="editDistribution(item)">
                                                                    <v-icon>mdi-pencil</v-icon>
                                                                </v-btn>
                                                                <v-btn icon color="error"
                                                                    @click="deleteDistribution(item)">
                                                                    <v-icon>mdi-delete</v-icon>
                                                                </v-btn>
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </template>
                                            </v-simple-table>
                                        </v-card>
                                    </v-stepper-content>

                                    <v-stepper-content step="3">
                                        <v-textarea v-model="comment" dense outlined no-resize label="Mensaje"
                                            :error-messages="CommentErrors" @input="$v.comment.$touch()"
                                            @blur="$v.comment.$touch()"></v-textarea>
                                    </v-stepper-content>
                                </v-stepper-items>
                            </v-stepper>
                        </div>
                    </div>
                </template>
            </app-container>

            <!-- DIALOGS -->
            <v-dialog v-model="itemDialog" width="800" scrollable>
                <v-card>
                    <v-card-title class="headline">
                        {{ formTitle }}
                    </v-card-title>

                    <v-card-subtitle class="subtitle-1">
                        Selecciona el material con su respectiva cantidad.
                    </v-card-subtitle>

                    <v-card-text>
                        <v-row dense class="pt-2">
                            <v-col cols="12" md="8">
                                <v-text-field v-model="itemDataCurrent.itemName" outlined dense label="Material"
                                    disabled>

                                </v-text-field>
                            </v-col>

                            <v-col cols="12" md="4">
                                <v-text-field v-model="itemDataCurrent.amount" @keypress="$intFormat()" outlined dense
                                    label="Cantidad" :error-messages="itemDataCurrentAmountErrors"
                                    @input="$v.itemDataCurrent.amount.$touch();"
                                    @blur="$v.itemDataCurrent.amount.$touch()">

                                </v-text-field>
                            </v-col>

                            <v-col cols="12">
                                <v-textarea v-model="itemDataCurrent.additionalDocumentation" outlined dense
                                    label="Documentación Adicional" no-resize>

                                </v-textarea>
                            </v-col>
                        </v-row>

                        <v-tabs v-model="activeTab">
                            <v-tab to="#characteristics">Caracteristicas</v-tab>
                        </v-tabs>

                        <v-tabs-items v-model="activeTab">

                            <v-tab-item value="characteristics">
                                <v-data-table :headers="groupHeaders" :items="itemDataCurrent.characteristics"
                                    item-value="id" :items-per-page="-1" hide-default-footer>

                                    <template v-slot:top>
                                        <v-row>
                                            <v-col align="right">
                                                <v-btn small outlined color="primary"
                                                    @click="groupDialog = !groupDialog">
                                                    Agregar grupo
                                                </v-btn>
                                            </v-col>
                                        </v-row>
                                    </template>

                                    <template v-slot:[`item.actions`]="{ item, index }">
                                        <v-btn icon @click="moveGroupToUp(index)" :disabled="index === 0">
                                            <v-icon>mdi-arrow-up</v-icon>
                                        </v-btn>
                                        <v-btn icon @click="moveGroupToDown(index)"
                                            :disabled="index === itemDataCurrent.characteristics.length - 1">
                                            <v-icon>mdi-arrow-down</v-icon>
                                        </v-btn>
                                        <v-btn icon @click="editGroupItem(item)">
                                            <v-icon>mdi-pencil</v-icon>
                                        </v-btn>
                                        <v-btn icon @click="deleteGroupItem(item)">
                                            <v-icon>mdi-delete</v-icon>
                                        </v-btn>
                                    </template>
                                </v-data-table>
                            </v-tab-item>
                        </v-tabs-items>
                    </v-card-text>

                    <v-card-actions>
                        <v-spacer></v-spacer>

                        <v-btn small plain color="error" @click="closeItem()">
                            Cerrar
                        </v-btn>

                        <v-btn small color="primary" @click="addItem()">
                            Guardar
                        </v-btn>
                    </v-card-actions>
                </v-card>
            </v-dialog>

            <v-dialog v-model="groupDialog" max-width="750px" scrollable>
                <v-card>
                    <v-card-title>
                        <span class="text-h5">{{ formGroupTitle }}</span>
                    </v-card-title>

                    <v-card-text class="pt-2">
                        <v-text-field v-model="groupEditedItem.name" label="Nombre" hide-details outlined
                            dense></v-text-field>

                        <br>

                        <v-data-table :headers="textHeaders" :items="groupEditedItem.details" :items-per-page="-1"
                            hide-default-footer>
                            <template v-slot:top>
                                <v-row>
                                    <v-col align="right">
                                        <v-dialog v-model="textDialog" max-width="500px">
                                            <template v-slot:activator="{ on, attrs }">
                                                <v-btn small outlined color="primary" dark class="mb-2" v-bind="attrs"
                                                    v-on="on">
                                                    Agregar descripción
                                                </v-btn>
                                            </template>

                                            <v-card>
                                                <v-card-title>
                                                    <span class="text-h5">{{ formTextTitle }}</span>
                                                </v-card-title>

                                                <v-card-text>
                                                    <v-textarea v-model="textEditedItem.name" label="Descripción"
                                                        hide-details outlined dense no-resize>
                                                    </v-textarea>
                                                </v-card-text>

                                                <v-card-actions>
                                                    <v-spacer></v-spacer>

                                                    <v-btn text @click="closeText">
                                                        Cancelar
                                                    </v-btn>
                                                    <v-btn color="primary" text @click="saveText">
                                                        Guardar
                                                    </v-btn>
                                                </v-card-actions>
                                            </v-card>
                                        </v-dialog>
                                    </v-col>
                                </v-row>
                            </template>

                            <template v-slot:[`item.actions`]="{ item, index }">
                                <v-btn icon @click="moveTextToUp(index)" :disabled="index === 0">
                                    <v-icon>mdi-arrow-up</v-icon>
                                </v-btn>
                                <v-btn icon @click="moveTextToDown(index)"
                                    :disabled="index === groupEditedItem.details.length - 1">
                                    <v-icon>mdi-arrow-down</v-icon>
                                </v-btn>
                                <v-btn icon @click="editTextItem(item)">
                                    <v-icon>mdi-pencil</v-icon>
                                </v-btn>
                                <v-btn icon @click="deleteTextItem(item)">
                                    <v-icon>mdi-delete</v-icon>
                                </v-btn>
                            </template>
                        </v-data-table>
                    </v-card-text>

                    <v-card-actions>
                        <v-spacer></v-spacer>
                        <v-btn text @click="closeGroup">
                            Cancelar
                        </v-btn>
                        <v-btn color="primary" text @click="saveGroup">
                            Guardar
                        </v-btn>
                    </v-card-actions>
                </v-card>
            </v-dialog>
        </can>

        <can not I="process_requisition_add" a="process_requisition_add">
            <app-without-permission></app-without-permission>
        </can>
    </div>
</template>


<script>
import processServices from "@/services/process";
import catalogServices from "@/services/catalogs";
import { validationMixin } from "vuelidate";
import { required, requiredIf } from "vuelidate/lib/validators";
import * as XLSX from "xlsx";

export default {
    name: 'ProcessRequisitionNewPage',
    layout: 'admin',
    mixins: [validationMixin],
    validations: {
        requisitionData: {
            budgetItemId: { required },
            departmentId: { required },
        },

        comment: { required },
        fileQuote: {},
        fileAnnex2: {},
        fileValidation: {},
        fileEmail: {},

        itemDataCurrent: {
            itemId: { required },
            amount: { required },
            place: { required },
        },

        distributionItem: {
            departure: { required },
            itemName: { required },
            place: { required },
            contactName: { required },
            contactAddress: { required },
            contactPhone: { required },
            municipality: { required },
            administrativeUnit: { required },
            amountForAdministrativeUnit: { required },
            center: {
                required: requiredIf(function () {
                    return this.distributionItem.place === "SE ADJUNTA DOMICILIOS";
                })
            },
            workshop: {
                required: requiredIf(function () {
                    return [30].includes(this.requisitionData.budgetItemId) && this.distributionItem.place === "SE ADJUNTA DOMICILIOS";
                })
            },
            responsible: { required },
        },
    },
    data() {
        return {
            title: this.$t('admin.process.requisition.my.edit.title'),
            routes: [
                {
                    text: this.$t('admin.home.title'),
                    disabled: false,
                    href: this.localePath("/dashboard/process/requisition"),
                },
                {
                    text: this.$t('admin.process.requisition.my.edit.title'),
                    disabled: true,
                    href: this.localePath("/dashboard/process/requisition/new"),
                },
            ],

            budgetItemsData: [],
            budgetItemsLoading: false,

            departmentsData: [],
            departmentsLoading: false,

            itemsHeaders: [
                {
                    text: 'Material',
                    align: 'start',
                    sortable: true,
                    value: 'item',
                },
                {
                    text: 'Cantidad',
                    align: 'center',
                    sortable: true,
                    value: 'amount',
                },
                {
                    text: 'Valor unitario',
                    align: 'center',
                    sortable: true,
                    value: 'unitValue',
                },
                {
                    text: 'Total',
                    align: 'center',
                    sortable: true,
                    value: 'total',
                },
            ],

            requisitionId: this.$route.params.id || null,
            requisitionLoading: false,
            requisitionData: {
                id: null,
                budgetItemId: null,
                departmentId: null,
                hasFileAnnex2: false,
                hasFileValidation: false,
                fileQuote: null,
                fileAnnex2: null,
                fileValidation: null,
                fileEmail: null,
                items: [],
                distribution: []
            },

            step: 1,

            validationErrors: [],
            newRow: [],
            addingRow: false,
            addingCurrent: null,
            editingRowIndex: null,
            editingCurrent: null,
            isEditing: false,

            comment: null,

            distributionDialog: false,
            distributionIndex: -1,

            rulesFile: [
                value => !value || value.size < 5000000 || 'Avatar size should be less than 5 MB!',
            ],

            fileQuote: null,
            fileAnnex2: null,
            fileValidation: null,
            fileEmail: null,

            budget: null,

            // Characteristics
            groupHeaders: [
                { text: 'Orden', value: 'order', sortable: false },
                { text: 'Grupo', value: 'name', sortable: false },
                { text: 'Acciones', value: 'actions', sortable: false },
            ],
            groupEditedIndex: -1,
            groupEditedItem: {
                name: null,
                order: null,
                details: [],
            },
            groupDefaultItem: {
                name: null,
                order: null,
                details: [],
            },
            groupDialog: false,
            groupDialogDelete: false,

            textHeaders: [
                { text: 'Orden', value: 'order', sortable: false },
                { text: 'Descripción', value: 'name', sortable: false },
                { text: 'Acciones', value: 'actions', sortable: false },
            ],
            textEditedIndex: -1,
            textEditedItem: {
                name: null,
                order: null,
            },
            textDefaultItem: {
                name: null,
                order: null,
            },
            textDialog: false,
            textDialogDelete: false,

            itemDialog: false,
            itemSearch: null,
            itemsLoading: false,
            itemDataCurrent: {
                itemId: null,
                itemName: null,
                amount: null,
                additionalDocumentation: null,
                characteristics: [],
            },
            itemDataDefault: {
                itemId: null,
                itemName: null,
                amount: null,
                additionalDocumentation: null,
                characteristics: [],
            },
            itemIndex: -1,

            activeTab: null,

            distributionDialog: false,
            distributionIndex: -1,
            distributionItem: {
                departure: null,
                itemName: null,
                place: null,
                contactName: null,
                contactAddress: null,
                contactPhone: null,
                municipality: null,
                administrativeUnit: null,
                amountForAdministrativeUnit: null,

                center: null,
                workshop: null,
                responsible: null,
            },
            distributionDefaultItem: {
                departure: null,
                itemName: null,
                place: null,
                contactName: null,
                contactAddress: null,
                contactPhone: null,
                municipality: null,
                administrativeUnit: null,
                amountForAdministrativeUnit: null,

                center: null,
                workshop: null,
                responsible: null,
            },

            placesData: [
                "SE ADJUNTA DOMICILIOS",
                "ALMACÉN DE OFICINAS CENTRALES",
            ],

            municipalityLoading: false,
            municipalityData: [],

            centerLoading: false,
            centerData: [],

            workshopLoading: false,
            workshopData: [],

            administrativeUnitLoading: false,
            administrativeUnitData: [],
        };
    },
    mounted() {
        this.getAvaiblesBudgetItems();
        this.getAvaiblesDepartments();
        this.getMyRequest();

        this.getMunicipalities();
        this.getCenters();
        this.getWorkshops();
        this.getAdministrativeUnits();
    },
    methods: {
        async getAdministrativeUnits() {
            this.administrativeUnitLoading = true;
            let url = catalogServices.administrativeunit.getList;

            this.$axios.get(url)
                .then((response) => {
                    this.administrativeUnitData = response.data;
                })
                .catch((error) => {
                    this.$awn.alert(error)
                })
                .finally(() => this.administrativeUnitLoading = false)
        },
        async getWorkshops() {
            this.workshopLoading = true;
            let url = catalogServices.workshop.getList;

            this.$axios.get(url)
                .then((response) => {
                    this.workshopData = response.data;
                })
                .catch((error) => {
                    this.$awn.alert(error)
                })
                .finally(() => this.workshopLoading = false)
        },
        async getCenters() {
            this.centerLoading = true;
            let url = catalogServices.center.getList;

            this.$axios.get(url)
                .then((response) => {
                    this.centerData = response.data;
                })
                .catch((error) => {
                    this.$awn.alert(error)
                })
                .finally(() => this.centerLoading = false)
        },
        async getMunicipalities() {
            this.municipalityLoading = true;
            let url = catalogServices.municipality.getList;

            this.$axios.get(url)
                .then((response) => {
                    this.municipalityData = response.data;
                })
                .catch((error) => {
                    this.$awn.alert(error)
                })
                .finally(() => this.municipalityLoading = false)
        },
        async getAvaiblesDepartments() {
            this.departmentsLoading = true;

            this.$axios.get(catalogServices.division.getList)
                .then((response) => {
                    this.departmentsData = response.data;
                })
                .catch((error) => {
                    this.$awn.alert(error)
                })
                .finally(() => this.departmentsLoading = false)
        },
        async getAvaiblesBudgetItems() {
            this.budgetItemsLoading = true;

            this.$axios.get(catalogServices.budgetItem.getList)
                .then((response) => {
                    this.budgetItemsData = response.data;
                })
                .catch((error) => {
                    this.$awn.alert(error)
                })
                .finally(() => this.budgetItemsLoading = false)

        },
        async getMyRequest() {
            this.requisitionLoading = true;
            let url = processServices.requisition.getMyRequestsByIdForUpdated(this.requisitionId);

            this.$axios.get(url)
                .then((response) => {
                    this.requisitionData = response.data;
                })
                .catch((error) => {
                    this.$awn.alert(error)
                })
                .finally(() => this.requisitionLoading = false)
        },
        async validatedBudget(budgetItemId) {
            let url = processServices.requisition.validatedBudget(this.requisitionData.departmentId, budgetItemId);

            this.$axios.get(url)
                .then(response => {
                    let { data } = response;

                    this.budget = data;
                })
                .catch(error => {
                    this.$awn.alert(error);
                });
        },
        //
        nextStep() {
            switch (this.step) {
                case 1:
                    this.step += 1;
                    break;
                case 2:
                    this.validateRequest();
                    break;
                default:
                    break;
            }
        },
        validateRequest() {
            var isValid = true;

            // request
            this.$v.requisitionData.$touch();
            // if (this.requisitionData.hasFileAnnex2 && !this.requisitionData.fileAnnex2) return;
            // if (this.requisitionData.hasFileValidation && !this.requisitionData.fileValidation) return;

            // material
            if (this.requisitionData.items.length == 0) {
                this.$awn.alert("Se necesita minimo un material");
                isValid = false;
            }

            // distribution
            if (!this.completedRecords.isValid) {
                this.$awn.alert("La distribución no coincide con los materiales solicitados");
                isValid = false;
            }

            if (isValid) {
                this.step += 1;
            }
        },
        // 
        saveForm() {
            this.$v.comment.$touch();

            if (!this.$v.comment.$invalid) {
                let url = processServices.requisition.getMyRequestsByIdForUpdated(this.requisitionId);

                let formData = new FormData();
                formData.append('id', this.requisitionData.id);
                formData.append('budgetItemId', this.requisitionData.budgetItemId);
                formData.append('departmentId', this.requisitionData.departmentId);
                formData.append('hasFileAnnex2', this.requisitionData.hasFileAnnex2);
                formData.append('hasFileValidation', this.requisitionData.hasFileValidation);
                formData.append('comment', this.comment);
                formData.append('fileIdQuote', this.requisitionData.fileQuote);
                formData.append('fileIdAnnex2', this.requisitionData.fileAnnex2);
                formData.append('fileIdValidation', this.requisitionData.fileValidation);
                formData.append('fileIdEmail', this.requisitionData.fileEmail);

                if (this.fileAnnex2) formData.append('fileAnnex2', this.fileAnnex2);
                if (this.fileValidation) formData.append('fileValidation', this.fileValidation);
                if (this.fileQuote) formData.append('fileQuote', this.fileQuote);
                if (this.fileEmail) formData.append('fileEmail', this.fileEmail);

                formData.append('itemsJson', JSON.stringify(this.requisitionData.items));
                formData.append('distributionJson', JSON.stringify(this.requisitionData.distribution));

                this.$awn.asyncBlock(
                    this.$axios.post(url, formData),
                    res => {
                        this.$awn.success("cool")

                        this.closeForm();
                    },
                    error => this.$awn.alert(error)
                )
            }
        },
        closeForm() {
            this.$router.push(this.localePath("/dashboard/process/requisition"));
        },
        // For any
        downloadFile(fileId) {
            // Aquí asumo que la contraseña está en `files`, ajusta según tu lógica
            let file = this.requisitionData.files.find(f => f.id === fileId);
            let url = processServices.requisition.downloadFile(file.id, file.password);

            this.$awn.asyncBlock(
                this.$axios({ method: 'post', url: url, responseType: 'blob' }),
                res => {
                    this.$awn.success("cool")
                    let contentType = res.headers['content-type'] || 'application/octet-stream';
                    let name = `requisition_${this.requisitionId}_${Math.floor(Date.now() / 1000)}`;

                    this.$downloadFile(res.data, name, contentType);
                },
                error => this.$awn.alert(error)
            );

            return file ? processServices.requisition.downloadFile(file.id, file.password) : '#';
        },
        // For item table
        addItem() {
            this.$v.itemDataCurrent.$touch();

            if (!this.$v.itemDataCurrent.itemId.$invalid && !this.$v.itemDataCurrent.amount.$invalid) {
                if (this.itemIndex > -1) {
                    Object.assign(this.requisitionData.items[this.itemIndex], this.itemDataCurrent)
                }
                else {
                    this.requisitionData.items.push(this.itemDataCurrent);
                }

                this.closeItem();
            }
        },
        editItem(item) {
            this.itemIndex = this.requisitionData.items.indexOf(item)
            this.itemDataCurrent = Object.assign({}, item)
            this.itemDialog = true
        },
        deleteItem(index) {
            this.requisitionData.items.splice(index, 1);
        },
        closeItem() {
            this.itemDialog = false
            this.$nextTick(() => {
                this.itemDataCurrent = Object.assign({}, this.itemDataDefault)
                this.itemIndex = -1
                this.$v.itemDataCurrent.$reset();
            })
        },
        // Group
        editGroupItem(item) {
            this.groupEditedIndex = this.itemDataCurrent.characteristics.indexOf(item)
            this.groupEditedItem = Object.assign({}, item)
            this.groupDialog = true
        },
        saveGroup() {
            if (this.groupEditedIndex > -1) {
                Object.assign(this.itemDataCurrent.characteristics[this.groupEditedIndex], this.groupEditedItem)
            } else {
                let order = this.itemDataCurrent.characteristics.length + 1;
                this.groupEditedItem.order = order;

                this.itemDataCurrent.characteristics.push(this.groupEditedItem)
            }
            this.closeGroup()
        },
        deleteGroupItem(item) {
            this.$awn.confirm(
                "¿Estás seguro de que deseas eliminar esta caracteristica?", // Mensaje de confirmación
                () => {
                    // Si el usuario confirma
                    this.groupEditedIndex = this.itemDataCurrent.characteristics.indexOf(item)
                    this.groupEditedItem = Object.assign({}, item)

                    // Aquí puedes ejecutar la lógica para eliminarlo
                    this.itemDataCurrent.characteristics.splice(this.groupEditedIndex, 1)

                    this.$awn.success("Caracteristica eliminada exitosamente.");
                },
                () => {
                    // Si el usuario cancela
                    this.$awn.info("Eliminación cancelada.");
                }
            );
        },
        closeGroup() {
            this.groupDialog = false
            this.$nextTick(() => {
                this.groupEditedItem = Object.assign({}, this.groupDefaultItem)
                this.groupEditedIndex = -1
            })
        },
        moveGroupToUp(index) {
            if (index > 0) {
                let temp = this.itemDataCurrent.characteristics[index - 1];
                this.$set(this.itemDataCurrent.characteristics, index - 1, this.itemDataCurrent.characteristics[index]);
                this.$set(this.itemDataCurrent.characteristics, index, temp);
            }
        },
        moveGroupToDown(index) {
            if (index < this.itemDataCurrent.characteristics.length - 1) {

                let temp = this.itemDataCurrent.characteristics[index + 1];
                this.$set(this.itemDataCurrent.characteristics, index + 1, this.itemDataCurrent.characteristics[index]);
                this.$set(this.itemDataCurrent.characteristics, index, temp);
            }
        },
        reorderGroups() {
            this.itemDataCurrent.characteristics.forEach((group, index) => {
                group.order = index + 1;
            });
        },
        // Text
        editTextItem(item) {
            this.textEditedIndex = this.groupEditedItem.details.indexOf(item)
            this.textEditedItem = Object.assign({}, item)
            this.textDialog = true
        },
        saveText() {
            if (this.textEditedIndex > -1) {
                Object.assign(this.groupEditedItem.details[this.textEditedIndex], this.textEditedItem)
            } else {
                let order = this.groupEditedItem.details.length + 1;
                this.textEditedItem.order = order;

                this.groupEditedItem.details.push(this.textEditedItem);
            }
            this.closeText()
        },
        deleteTextItem(item) {
            this.$awn.confirm(
                "¿Estás seguro de que deseas eliminar este texto?", // Mensaje de confirmación
                () => {
                    // Si el usuario confirma
                    this.textEditedIndex = this.groupEditedItem.details.indexOf(item)
                    this.textEditedItem = Object.assign({}, item)

                    // Aquí puedes ejecutar la lógica para eliminarlo
                    this.groupEditedItem.details.splice(this.textEditedIndex, 1)

                    this.$awn.success("Texto eliminada exitosamente.");
                },
                () => {
                    // Si el usuario cancela
                    this.$awn.info("Eliminación cancelada.");
                }
            );
        },
        closeText() {
            this.textDialog = false
            this.$nextTick(() => {
                this.textEditedItem = Object.assign({}, this.textDefaultItem)
                this.textEditedIndex = -1
            })
        },
        moveTextToUp(index) {
            if (index > 0) {

                let temp = this.groupEditedItem.details[index - 1];
                this.$set(this.groupEditedItem.details, index - 1, this.groupEditedItem.details[index]);
                this.$set(this.groupEditedItem.details, index, temp);
            }
        },
        moveTextToDown(index) {
            if (index < this.groupEditedItem.details.length - 1) {

                let temp = this.groupEditedItem.details[index + 1];
                this.$set(this.groupEditedItem.details, index + 1, this.groupEditedItem.details[index]);
                this.$set(this.groupEditedItem.details, index, temp);
            }
        },
        reorderTexts() {
            this.groupEditedItem.details.forEach((text, index) => {
                text.order = index + 1;
            });
        },

        // Distribution
        editDistribution(item) {
            this.distributionIndex = this.requisitionData.distribution.indexOf(item);
            this.distributionItem = Object.assign({}, item);
            this.distributionDialog = true;
        },
        closeDistribution() {
            this.distributionDialog = false;
            this.$nextTick(() => {
                this.distributionItem = Object.assign({}, this.distributionDefaultItem);
                this.distributionIndex = -1;
            });

            this.$v.distributionItem.$reset();
        },
        saveDistribution() {
            this.$v.distributionItem.$touch();

            if (!this.$v.distributionItem.$invalid) {
                let currentItemName = this.distributionItem.itemName;

                // Buscar el item en itemsData para obtener el itemId
                let itemData = this.requisitionData.items.find(item => item.itemName === currentItemName);

                if (!itemData) {
                    this.$awn.warning("El material seleccionado no es válido.");
                    return;
                }

                let requestedAmount = Number(itemData.amount) || 0;
                let currentDistributionAmount = Number(this.distributionItem.amountForAdministrativeUnit) || 0;

                // Calcular el total distribuido de este material en requisitionData.distribution
                let totalDistributed = this.requisitionData.distribution
                    .filter(dist => dist.itemName === currentItemName)
                    .reduce((sum, dist) => sum + Number(dist.amountForAdministrativeUnit) || 0, 0);

                if (this.distributionIndex > -1) {
                    let previousAmount = Number(this.requisitionData.distribution[this.distributionIndex].amountForAdministrativeUnit) || 0;
                    totalDistributed -= previousAmount;
                }

                if (totalDistributed + currentDistributionAmount > requestedAmount) {
                    this.$awn.warning(`No se puede agregar "${currentItemName}" porque supera la cantidad solicitada (${requestedAmount}).`);
                    return;
                }

                if (this.distributionIndex > -1) {
                    Object.assign(this.requisitionData.distribution[this.distributionIndex], this.distributionItem);
                } else {
                    this.requisitionData.distribution.push(Object.assign({}, this.distributionItem));
                }

                this.closeDistribution();
            }
        },
        deleteDistribution(item) {
            this.$awn.confirm(
                "¿Estás seguro de que deseas eliminar esta distribución?",
                () => {
                    const index = this.requisitionData.distribution.indexOf(item);
                    if (index > -1) {
                        this.requisitionData.distribution.splice(index, 1);
                        this.$awn.success("Distribución eliminada exitosamente.");
                    }
                },
                () => {
                    this.$awn.info("Eliminación cancelada.");
                }
            );
        }
    },
    computed: {
        requisitionDataBudgetItemIdErrors() {
            const errors = [];
            if (!this.$v.requisitionData.budgetItemId.$dirty) return errors;

            !this.$v.requisitionData.budgetItemId.required && errors.push("La descripción es requerida");

            return errors;
        },
        requisitionDataDepartmentIdErrors() {
            const errors = [];
            if (!this.$v.requisitionData.departmentId.$dirty) return errors;

            !this.$v.requisitionData.departmentId.required && errors.push("La descripción es requerida");

            return errors;
        },

        // 
        requisitionDatafileQuoteErrors() {
            const errors = [];
            if (!this.$v.requisitionData.fileQuote.$dirty) return errors;

            !this.$v.requisitionData.fileQuote.required && errors.push("La cotización es requerida");

            return errors;
        },

        requisitionDatafileEmailErrors() {
            const errors = [];
            if (!this.$v.requisitionData.fileEmail.$dirty) return errors;

            !this.$v.requisitionData.fileEmail.required && errors.push("La confirmación del correo es requerida");

            return errors;
        },

        requisitionDatafileAnnex2Errors() {
            const errors = [];
            if (!this.$v.fileAnnex2.$dirty) return errors;

            if (this.hasFileAnnex2 && !this.$v.fileAnnex2.required) {
                errors.push("El anexo 2 es requerido.");
            }

            return errors;
        },

        requisitionDatafileValidationErrors() {
            const errors = [];
            if (!this.$v.fileValidation.$dirty) return errors;

            if (this.hasFileValidation && !this.$v.fileValidation.required) {
                errors.push("El validación de infraestructura es requerido.");
            }

            return errors;
        },

        formattedBudget: {
            get() {
                return this.$options.filters.currency(this.budget);
            },
            set(value) {
                this.budget = parseFloat(value.replace(/[^\d.-]/g, ''));
            }
        },


        CommentErrors() {
            const errors = [];
            if (!this.$v.comment.$dirty) return errors;

            !this.$v.comment.required && errors.push("La descripción es requerida");

            return errors;
        },

        completedRecords() {
            let totalItems = this.requisitionData.items.length;
            let completedItems = 0;
            let isValid = true;

            console.clear();
            console.log("totalItems", totalItems);

            // Sumar las cantidades en distribution por itemName
            let distributionSums = this.requisitionData.distribution.reduce((acc, dist) => {
                if (dist.itemName && dist.amountForAdministrativeUnit) {
                    let amount = Number(dist.amountForAdministrativeUnit) || 0; // Convertir a número
                    acc[dist.itemName] = (acc[dist.itemName] || 0) + amount;
                }
                return acc;
            }, {});

            console.log("distributionSums", distributionSums);

            this.requisitionData.items.forEach(item => {
                let distributedAmount = Number(distributionSums[item.itemName]) || 0;
                let requestedAmount = Number(item.amount) || 0;

                console.log(`Item: ${item.itemName}, Distribuido: ${distributedAmount}, Solicitado: ${requestedAmount}`);

                let isAmountValid = distributedAmount === requestedAmount;

                if (isAmountValid) {
                    completedItems++;
                } else {
                    isValid = false; // Si al menos un item no coincide, invalidamos el resultado
                }
            });

            return {
                text: `${completedItems} de ${totalItems}`,
                isValid
            };
        },

        formGroupTitle() {
            return this.groupEditedIndex === -1 ? 'Nuevo grupo' : 'Editar grupo'
        },
        formTextTitle() {
            return this.textEditedIndex === -1 ? 'Nueva descripción' : 'Editar descripción'
        },
        itemDataCurrentAmountErrors() {
            const errors = [];
            if (!this.$v.itemDataCurrent.amount.$dirty) return errors;

            !this.$v.itemDataCurrent.amount.required && errors.push("La descripción es requerida");

            return errors;
        },
        formTitle() {
            return this.itemIndex === -1 ? 'Agregar material ' : 'Editar material '
        },

        // 
        distributionTitle() {
            return this.distributionIndex === -1 ? 'Nueva Distribución ' : 'Editar Distribución '
        },
        distributionItemDepartureErrors() {
            const errors = [];
            if (!this.$v.distributionItem.departure.$dirty) return errors;
            !this.$v.distributionItem.departure.required && errors.push("La salida es obligatoria");
            return errors;
        },
        distributionItemItemNameErrors() {
            const errors = [];
            if (!this.$v.distributionItem.itemName.$dirty) return errors;
            !this.$v.distributionItem.itemName.required && errors.push("El nombre del artículo es obligatorio");
            return errors;
        },
        distributionItemPlaceErrors() {
            const errors = [];
            if (!this.$v.distributionItem.place.$dirty) return errors;
            !this.$v.distributionItem.place.required && errors.push("El lugar de entrega es obligatorio");
            return errors;
        },
        distributionItemContactNameErrors() {
            const errors = [];
            if (!this.$v.distributionItem.contactName.$dirty) return errors;
            !this.$v.distributionItem.contactName.required && errors.push("El nombre de contacto es obligatorio");
            return errors;
        },
        distributionItemContactAddressErrors() {
            const errors = [];
            if (!this.$v.distributionItem.contactAddress.$dirty) return errors;
            !this.$v.distributionItem.contactAddress.required && errors.push("La domicilio de contacto es obligatoria");
            return errors;
        },
        distributionItemContactPhoneErrors() {
            const errors = [];
            if (!this.$v.distributionItem.contactPhone.$dirty) return errors;
            !this.$v.distributionItem.contactPhone.required && errors.push("El teléfono de contacto es obligatorio");
            return errors;
        },
        distributionItemMunicipalityErrors() {
            const errors = [];
            if (!this.$v.distributionItem.municipality.$dirty) return errors;
            !this.$v.distributionItem.municipality.required && errors.push("El municipio es obligatorio");
            return errors;
        },
        distributionItemAdministrativeUnitErrors() {
            const errors = [];
            if (!this.$v.distributionItem.administrativeUnit.$dirty) return errors;
            !this.$v.distributionItem.administrativeUnit.required && errors.push("La unidad administrativa es obligatoria");
            return errors;
        },
        distributionItemAmountForAdministrativeUnitErrors() {
            const errors = [];
            if (!this.$v.distributionItem.amountForAdministrativeUnit.$dirty) return errors;
            !this.$v.distributionItem.amountForAdministrativeUnit.required && errors.push("La cantidad es obligatoria");
            return errors;
        },
        distributionItemCenterErrors() {
            const errors = [];
            if (!this.$v.distributionItem.center.$dirty) return errors;
            !this.$v.distributionItem.center.required && errors.push("El centro es obligatorio");
            return errors;
        },
        distributionItemWorkshopErrors() {
            const errors = [];
            if (!this.$v.distributionItem.workshop.$dirty) return errors;
            !this.$v.distributionItem.workshop.required && errors.push("El taller es obligatorio");
            return errors;
        },
        distributionItemResponsibleErrors() {
            const errors = [];
            if (!this.$v.distributionItem.responsible.$dirty) return errors;
            !this.$v.distributionItem.responsible.required && errors.push("El responsable es obligatorio");
            return errors;
        },
        filteredItemsData() {
            return this.requisitionData.items;
        },

        filteredAdministrativeUnits() {
            if (!this.distributionItem.municipality) return [];
            return this.administrativeUnitData.filter(unit => unit.municipality === this.distributionItem.municipality);
        },
        filteredCenters() {
            if (!this.distributionItem.municipality) return [];
            return this.centerData.filter(center => center.municipality === this.distributionItem.municipality);
        },
    },
    watch: {
        "requisitionData.budgetItemId"(value) {
            if (value != null) {
                this.validatedBudget(value);
            }
            else {
                this.budget = null
            }
        },
        'distributionItem.place'(newVal) {
            if (newVal === "ALMACÉN DE OFICINAS CENTRALES") {
                this.distributionItem.contactName = "LIC. SONIA ISABEL TORRES JUAREZ";
                this.distributionItem.contactAddress = "BLVD. GUANAJUATO NO. 1615, FRACC. REAL PROVIDENCIA, LEON GTO";
                this.distributionItem.contactPhone = "(477) 788 55 00 EXT. 9207";
                this.distributionItem.municipality = "LEON";
            }
        },
        distributionDialog(val) {
            val || this.closeDistribution()
        },
    },
    head() {
        return {
            title: this.title
        }
    }
}
</script>