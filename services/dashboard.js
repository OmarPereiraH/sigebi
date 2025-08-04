let server = process.env.backendSiscom;

const urls = {
    budgetAnalysis: {
        getCurrentAnual: `${server}api/siscom/dashboard/BudgetAnalysis/current-anual`,
        
    },
}

export default urls;