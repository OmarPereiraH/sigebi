let server = process.env.backendSignature;

const urls = {
    catalogs: {
        getListSequences: `${server}api/electronicsignature/catalog/list-sequences`,
        getListTypes: `${server}api/electronicsignature/catalog/list-types`,
        getListRoles: `${server}api/electronicsignature/catalog/list-roles`,
    },
    process: {
        GeneratePam: `${server}api/electronicsignature/process/generate-pam`,
        GetPamInfo: `${server}api/electronicsignature/process/get-pam-info`,
        GetPamEvidence: `${server}api/electronicsignature/process/get-pam-evidence`,
        GetUserInfo: `${server}api/electronicsignature/process/get-user-info`,
        GenerateSignature: `${server}api/electronicsignature/process/generate-signature`,
    },
}

export default urls;