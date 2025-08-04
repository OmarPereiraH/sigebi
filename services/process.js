let server = process.env.backendSiscom;

const urls = {
    poa: {        
        getMyRequests: `${server}api/siscom/process/poa/my-requests`,
        getMyRequestsById: (id) => `${server}api/siscom/process/poa/my-requests/${id}`,
        updatedMyRequestsById: (id) => `${server}api/siscom/process/poa/my-requests/update/${id}`,
        createMyRequest: `${server}api/siscom/process/poa/my-requests/create`,
        
        getPendingRequests: `${server}api/siscom/process/poa/pendings`,
        getPendingRequestsById: (id) => `${server}api/siscom/process/poa/pendings/${id}`,
        createValidatedById: (id) => `${server}api/siscom/process/poa/pendings/validated/${id}`,

        getDeclinedRequests: `${server}api/siscom/process/poa/declined`,
        getDeclinedRequestsById: (id) => `${server}api/siscom/process/poa/declined/${id}`,

        getAcceptedRequests: `${server}api/siscom/process/poa/accepted`,
        getAcceptedRequestsById: (id) => `${server}api/siscom/process/poa/accepted/${id}`,
        
        downloadFormat: `${server}api/siscom/process/poa/download-format`,
    },
    requisitionPriority: {
        getList: `${server}api/siscom/process/requisitionpriority`,
    },
    requisitionCategory: {
        getList: `${server}api/siscom/process/requisitioncategory`,
    },
    requisition: {
        validatedBudget: (divisionId, budgetItemId) => `${server}api/siscom/process/requisition/validated-budget/${divisionId}/${budgetItemId}`,

        getMyRequests: `${server}api/siscom/process/requisition/my-requests`,
        getMyRequestsById: (id) => `${server}api/siscom/process/requisition/my-requests/${id}`,
        getMyRequestsByIdForUpdated: (id) => `${server}api/siscom/process/requisition/my-requests/update/${id}`,
        getMyRequestsByIdForInvitation: (id) => `${server}api/siscom/process/requisition/my-requests/invitation/${id}`,
        createMyRequest: `${server}api/siscom/process/requisition/my-requests/created`,

        downloadDistributionFormat: `${server}api/siscom/process/requisition/download-format-distribution`,
        
        getPendings: `${server}api/siscom/process/requisition/pendings`,
        getPendingsById: (id) => `${server}api/siscom/process/requisition/pendings/${id}`,
        createValidatedById: (id) => `${server}api/siscom/process/requisition/pendings/validated/${id}`,

        getAccepted: `${server}api/siscom/process/requisition/accepted`,
        getAcceptedById: (id) => `${server}api/siscom/process/requisition/accepted/${id}`,
        filterAccepted: `${server}api/siscom/process/requisition/filter-accepted`,
        createAcceptedById: (id) => `${server}api/siscom/process/requisition/accepted/published/${id}`,
        
        getProcess: `${server}api/siscom/process/requisition/process`,
        getProcessById: (id) => `${server}api/siscom/process/requisition/process/${id}`,

        getDeclined: `${server}api/siscom/process/requisition/declined`,
        getDeclinedById: (id) => `${server}api/siscom/process/requisition/declined/${id}`,
        
        downloadFile: (id, password) => `${server}api/siscom/process/requisition/files/${id}/${password}`,
    },
    material: {
        createMyRequest: `${server}api/siscom/process/materialrequisition/my-requests/created`,
        getMyRequests: `${server}api/siscom/process/materialrequisition/my-requests`,
        getMyRequestsByIdForUpdated: (id) => `${server}api/siscom/process/materialrequisition/my-requests/update/${id}`,
        getMyRequestsById: (id) => `${server}api/siscom/process/materialrequisition/my-requests/${id}`,

        getPendings: `${server}api/siscom/process/materialrequisition/pendings`,
        getPendingsById: (id) => `${server}api/siscom/process/materialrequisition/pendings/${id}`,
        createValidatedById: (id) => `${server}api/siscom/process/materialrequisition/pendings/validated/${id}`,
        
        getAccepted: `${server}api/siscom/process/materialrequisition/accepted`,
        getAcceptedForGenerate: (id) => `${server}api/siscom/process/materialrequisition/accepted-for-generate/${id}`,
        acceptedGenerateDocument: `${server}api/siscom/process/materialrequisition/accepted-generate-document`,
        acceptedForUpdated: `${server}api/siscom/process/materialrequisition/accepted-for-updated`,

        getProcessForSignature: `${server}api/siscom/process/materialrequisition/process-for-signature`,
        getProcessForSignatureById: (id) => `${server}api/siscom/process/materialrequisition/process-for-signature/${id}`,
        processForSignatureCancel: (id) => `${server}api/siscom/process/materialrequisition/process-for-signature-to-cancel/${id}`,
        processForSignatureChange: (id) => `${server}api/siscom/process/materialrequisition/process-for-signature-to-change/${id}`,

        getProcessForGto: `${server}api/siscom/process/materialrequisition/process-for-gto`,
        getProcessForGtoById: (id) => `${server}api/siscom/process/materialrequisition/process-for-gto/${id}`,
        getProcessForGtoCreateValidatedById: (id) => `${server}api/siscom/process/materialrequisition/process-for-gto/validated/${id}`,
        
        getFinisheds: `${server}api/siscom/process/materialrequisition/finished`,
        getFinishedsById: (id) => `${server}api/siscom/process/materialrequisition/finished/${id}`,

        getDeclined: `${server}api/siscom/process/materialrequisition/declined`,
        getDeclinedById: (id) => `${server}api/siscom/process/materialrequisition/declined/${id}`,
        
        downloadFile: (id, password) => `${server}api/siscom/process/materialrequisition/files/${id}/${password}`,
    },
    concentrated: {
        searchGuaranteesByIds: `${server}api/siscom/process/concentrated/search-guarantees`,
        searchInfoByIds: `${server}api/siscom/process/concentrated/search-info`,
        generateDocumentsByIds: `${server}api/siscom/process/concentrated/generate-documents`,
        getMyRequests: `${server}api/siscom/process/concentrated/my-requests`,
        createMyRequest: `${server}api/siscom/process/concentrated/my-requests/created`,
        getMyRequestsById: (id) => `${server}api/siscom/process/concentrated/my-requests/${id}`,

        getPendings: `${server}api/siscom/process/concentrated/pendings`,
        getPendingsById: (id) => `${server}api/siscom/process/concentrated/pendings/${id}`,
        createValidatedById: (id) => `${server}api/siscom/process/concentrated/pendings/validated/${id}`,

        getAccepted: `${server}api/siscom/process/concentrated/accepted`,

        getDeclined: `${server}api/siscom/process/concentrated/declined`,

        getProcess: `${server}api/siscom/process/concentrated/process`,

        deleteById: (id) => `${server}api/siscom/process/concentrated/delete/${id}`,

        downloadFile: (id, password) => `${server}api/siscom/process/concentrated/files/${id}/${password}`,
    },
    invitation: {
        getNews: `${server}api/siscom/process/invitation/news`,
        getNewById: (id) => `${server}api/siscom/process/invitation/news/${id}`,
        getPendings: `${server}api/siscom/process/invitation/pendings`,
        getPendingById: (id) => `${server}api/siscom/process/invitation/pendings/${id}`,

        getFinisheds: `${server}api/siscom/process/invitation/finisheds`,
        
        create: `${server}api/siscom/process/invitation/create`,
        sendInvitation: `${server}api/siscom/process/invitation/send-invitation`,
        saveInvitation: (id) => `${server}api/siscom/process/invitation/save-invitation/${id}`,
        saveResponse: (id) => `${server}api/siscom/process/invitation/save-response/${id}`,

        filterAccepted: `${server}api/siscom/process/invitation/filter-accepted`,
    },
    marketStudy: {
        create: `${server}api/siscom/process/marketstudy/create`,
        
        getNews: `${server}api/siscom/process/marketstudy/news`,
        getPendings: `${server}api/siscom/process/marketstudy/pendings`,
        getFinisheds: `${server}api/siscom/process/marketstudy/finisheds`,
        getAvailables: `${server}api/siscom/process/marketstudy/available`,
        
        saveSap: (id) => `${server}api/siscom/process/marketstudy/save-sap/${id}`,
        saveInter: (id) => `${server}api/siscom/process/marketstudy/save-inter/${id}`,
    },
    technicalTable: {
        getNews: `${server}api/siscom/process/technicaltable/news`,
        getAvailables: `${server}api/siscom/process/technicaltable/available`,
        
        create: `${server}api/siscom/process/technicaltable/create`,
    },
    economicTable: {
        getNews: `${server}api/siscom/process/economictable/news`,
        getAvailables: `${server}api/siscom/process/economictable/available`,
        
        create: `${server}api/siscom/process/economictable/create`,
    },
    order: {
        getNews: `${server}api/siscom/process/order/news`,
        create: `${server}api/siscom/process/order/create`,

        getAvailables: `${server}api/siscom/process/order/available`,
    },
    invoice: {
        getNews: `${server}api/siscom/process/invoice/news`,
        create: `${server}api/siscom/process/invoice/create`,

        getAvailables: `${server}api/siscom/process/invoice/available`,
    },
    payment: {
        getNews: `${server}api/siscom/process/payment/news`,
        create: `${server}api/siscom/process/payment/create`,
    },
}

export default urls;