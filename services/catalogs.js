let server = process.env.backendSiscom;

const urls = {
    municipality: {
        getList: `${server}api/siscom/catalogs/municipality`,
    },
    administrativeunit: {
        getList: `${server}api/siscom/catalogs/administrativeunit`,
    },
    workshop: {
        getList: `${server}api/siscom/catalogs/workshop`,
    },
    itemType: {
        getList: `${server}api/siscom/catalogs/itemtype`,
    },
    itemCategory: {
        getList: `${server}api/siscom/catalogs/budgetitem`,
    },
    itemUnit: {
        getList: `${server}api/siscom/catalogs/itemunit`,
    },
    item: {
        getList: `${server}api/siscom/catalogs/item`,
        getItem: (id) => `${server}api/siscom/catalogs/item/${id}`,
        createItem: `${server}api/siscom/catalogs/item`,
        updatedItem: (id) => `${server}api/siscom/catalogs/item/${id}`,
        changeBudgetItem: `${server}api/siscom/catalogs/item/change-budget-item`,
        download: `${server}api/siscom/catalogs/item/download`,
        getAvailables: `${server}api/siscom/catalogs/item/available`,
        filterByBudgetItem: (id) => `${server}api/siscom/catalogs/item/filter-by-budget-item/${id}`,
    },
    supplier: {
        getList: `${server}api/siscom/catalogs/supplier`,
        getItem: (id) => `${server}api/siscom/catalogs/supplier/${id}`,
        createItem: `${server}api/siscom/catalogs/supplier`,
        updatedItem: (id) => `${server}api/siscom/catalogs/supplier/${id}`,
        download: `${server}api/siscom/catalogs/supplier/download`,
        getAvailables: `${server}api/siscom/catalogs/supplier/available`,
    },
    user: {
        getList: `${server}api/siscom/catalogs/users`,
        getItem: (email) => `${server}api/siscom/catalogs/users/${email}`,
    },
    budgetItem: {
        getList: `${server}api/siscom/catalogs/budgetitem`,
        download: `${server}api/siscom/catalogs/budgetitem/download`,
    },
    center: {
        getList: `${server}api/siscom/catalogs/center`,
        download: `${server}api/siscom/catalogs/center/download`,
        getAvailables: `${server}api/siscom/catalogs/center/available`,
    },
    division: {
        getList: `${server}api/siscom/catalogs/division`,
        download: `${server}api/siscom/catalogs/division/download`,
        getAvailables: `${server}api/siscom/catalogs/division/available`,
    },
}

export default urls;