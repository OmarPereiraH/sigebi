let server = process.env.backendSiscom;

const urls = {
    permission: {
        getList: `${server}api/siscom/tools/permission`,
        getMyPermissions: `${server}api/siscom/tools/permission/my-permissions`,
    },
    role: {
        getList: `${server}api/siscom/tools/role`,
        getAvailable: `${server}api/siscom/tools/role/get-available`,
        createItem: `${server}api/siscom/tools/role`,
        getItem: (id) => `${server}api/siscom/tools/role/${id}`,
        updatedItem: (id) => `${server}api/siscom/  tools/role/${id}`,
    },
    user: {
        getItem: (email) => `${server}api/siscom/tools/userpermission/${email}`,
        updatedItem: (email) => `${server}api/siscom/tools/userpermission/${email}`,
    },
    uploadMaterial: {
        downloadFormat: `${server}api/siscom/tools/uploadmaterial/download-format`,
        validatedFormat: `${server}api/siscom/tools/uploadmaterial/validated-format`,
        insertedFormat: `${server}api/siscom/tools/uploadmaterial/insert-format`,
    },
    mailSender: {
        searchByUserId: (id) => `${server}api/siscom/tools/mailsender/search-by-userid/${id}`,
        getList: `${server}api/siscom/tools/mailsender`,
        createItem: `${server}api/siscom/tools/mailsender`,
        getItem: (id) => `${server}api/siscom/tools/mailsender/${id}`,
        updatedItem: (id) => `${server}api/siscom/tools/mailsender/${id}`,
        testMail: `${server}api/siscom/tools/mailsender/test-mail`,
    },
    periodBlocking: {
        getList: `${server}api/siscom/tools/periodblocking`,
        createItem: `${server}api/siscom/tools/periodblocking`,
        getItem: (id) => `${server}api/siscom/tools/periodblocking/${id}`,
        updatedItem: (id) => `${server}api/siscom/tools/periodblocking/${id}`,
        deleteItem: (id) => `${server}api/siscom/tools/periodblocking/remove/${id}`,
        checkAvailabilityById: (id) => `${server}api/siscom/tools/periodblocking/check-availability/${id}`,
    },
    signatureSettings: {
        getList: `${server}api/siscom/tools/signaturesetting`,
        getItem: (id) => `${server}api/siscom/tools/signaturesetting/${id}`,
        createItem: `${server}api/siscom/tools/signaturesetting`,
        updatedItem: (id) => `${server}api/siscom/tools/signaturesetting/${id}`,
        deleteItem: (id) => `${server}api/siscom/tools/signaturesetting/${id}`,
    },
    notification: {
        getList: `${server}api/siscom/tools/notificationsetting`,
        getItem: (id) => `${server}api/siscom/tools/notificationsetting/${id}`,
        updatedItem: (id) => `${server}api/siscom/tools/notificationsetting/${id}`,
    },
    contract: {
        getList: `${server}api/siscom/tools/contract`,
        getItem: (id) => `${server}api/siscom/tools/contract/${id}`,
        updatedItem: (id) => `${server}api/siscom/tools/contract/${id}`,
        createItem: `${server}api/siscom/tools/contract`,

        downloadPreview: (id) => `${server}api/siscom/tools/contract/preview/${id}`,
    },
}

export default urls;