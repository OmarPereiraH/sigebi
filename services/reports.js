let server = process.env.backendSiscom;

const urls = {
  audit: {
    entityNames: `${server}api/siscom/reports/audit/entityNames`,
    entityIds: (entityNames) => `${server}api/siscom/reports/audit/entityIds?entityNames=${entityNames.join(',')}`,
    entityActions: (entityNames) => `${server}api/siscom/reports/audit/entityActions?entityNames=${entityNames.join(',')}`,
    search: `${server}api/siscom/reports/audit/searchAuditLogs`,
    download: `${server}api/siscom/reports/audit/downloadAuditLogs`,
  },
};

export default urls;
