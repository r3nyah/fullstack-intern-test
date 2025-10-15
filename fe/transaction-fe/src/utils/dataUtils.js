// src/utils/dataUtils.js
export const groupByMonthAndYear = (transactions) => {
    return transactions.reduce((acc, transaction) => {
        const date = new Date(transaction.transactionDate);
        const groupKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        
        if (!acc[groupKey]) {
            acc[groupKey] = [];
        }
        acc[groupKey].push(transaction);
        return acc;
    }, {});
};