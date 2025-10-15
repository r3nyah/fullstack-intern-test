// src/pages/Home.jsx 
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTransactions } from '../context/TransactionContext';
import { groupByMonthAndYear } from '../utils/dataUtils';
import { statusMap } from '../data/initialData';

function Home() {
    const { transactions, getAllTransactions, loading } = useTransactions();

    useEffect(() => {
        getAllTransactions(); 
    }, [getAllTransactions]);

    if (!Array.isArray(transactions)) {
        return <div className="container" style={{textAlign: 'center', color: 'red'}}>Error: Data transaksi tidak valid.</div>;
    }

    // Single loading check based on context loading state OR empty data
    if (loading || transactions.length === 0) {
        return <div className="container" style={{textAlign: 'center'}}>
            {loading ? 'Loading data...' : 'No transactions found.'}
        </div>;
    }

    const groupedData = groupByMonthAndYear(transactions);
    const sortedGroups = Object.keys(groupedData).sort().reverse();

    return (
        <div className="container">
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
                <h2>Transaction Records</h2>
                <Link to="/add" className="button button-primary">
                    + Add Data
                </Link>
            </div>

            {sortedGroups.map(groupKey => {
                const [year, month] = groupKey.split('-');
                const groupTitle = new Date(year, month - 1).toLocaleString('en-US', { year: 'numeric', month: 'long' });
                const groupTransactions = groupedData[groupKey];
                
                return (
                    <div key={groupKey} style={{marginBottom: '30px', border: '1px solid #ddd', borderRadius: '5px', overflow: 'hidden'}}>
                        <h3 style={{backgroundColor: '#e9e9e9', padding: '10px', margin: 0, borderBottom: '1px solid #ddd'}}>
                            {groupTitle} ({groupTransactions.length} Transactions)
                        </h3>
                        <table className="transaction-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Product</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                    <th>Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {groupTransactions.map(transaction => {
                                    const statusInfo = statusMap[transaction.status] || { name: 'UNKNOWN', color: 'gray' };
                                    
                                    return (
                                        <tr key={transaction.id}>                                          
                                            <td>{String(transaction.id).slice(-6)}</td> 
                                            <td>{transaction.productName}</td>
                                            <td>Rp {Number(transaction.amount).toLocaleString('id-ID')}</td>
                                            <td>
                                                <span style={{color: statusInfo.color, fontWeight: 'bold'}}>
                                                    {statusInfo.name}
                                                </span>
                                            </td>
                                            <td>{new Date(transaction.transactionDate).toLocaleDateString('id-ID')}</td>
                                            <td>
                                                <Link to={`/view/${transaction.id}`} style={{marginRight: '10px', color: '#007bff'}}>View</Link>
                                                <Link to={`/edit/${transaction.id}`} style={{color: '#28a745'}}>Edit</Link>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                );
            })}
        </div>
    );
}

export default Home;