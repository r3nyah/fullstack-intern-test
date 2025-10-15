// src/pages/View.jsx 
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useTransactions } from '../context/TransactionContext';
import { statusMap } from '../data/initialData';

function View() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getTransactionById, deleteTransaction, loading } = useTransactions(); 
    const [transaction, setTransaction] = useState(null);
    const [isNotFound, setIsNotFound] = useState(false);

    useEffect(() => {
        const fetchTransaction = async () => {
            const data = await getTransactionById(Number(id)); 
            if (data) {
                setTransaction(data);
            } else {
                setIsNotFound(true);
            }
        };
        fetchTransaction();
    }, [id, getTransactionById]);

    const handleDelete = async () => {
        if (window.confirm(`Are you sure you want to delete transaction ID ${id}? (Simulated 204 No Content)`)) {
            try {
                await deleteTransaction(Number(id));
                alert('Transaction deleted successfully!');
                navigate('/');
            } catch (error) {
                console.error("Deletion failed:", error);
                alert('Failed to delete transaction.');
            }
        }
    };

    if (loading || transaction === null) return <div className="container" style={{textAlign: 'center', marginTop: '20px'}}>Loading transaction data...</div>;
    if (isNotFound) return <div className="container" style={{textAlign: 'center', marginTop: '20px', color: 'red'}}>Error 404: Transaction ID {id} Not Found.</div>;

    const statusInfo = statusMap[transaction.status];

    return (
        <div className="container" style={{ maxWidth: '600px', padding: '20px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', marginTop: '20px' }}>
            <h2 style={{ borderBottom: '2px solid #007bff', paddingBottom: '10px', marginBottom: '30px', color: '#007bff' }}>Detail Transaction ID: {id}</h2>
            
            <div style={{ lineHeight: '1.8' }}>
                <p><strong>Product ID:</strong> {transaction.productID}</p>
                <p><strong>Product Name:</strong> {transaction.productName}</p>
                <p><strong>Amount:</strong> <span style={{fontWeight: 'bold'}}>Rp {Number(transaction.amount).toLocaleString('id-ID')}</span></p>
                <p><strong>Customer:</strong> {transaction.customerName}</p>
                <p><strong>Status:</strong> 
                    <span style={{fontWeight: 'bold', color: statusInfo.color, marginLeft: '5px'}}>
                        {statusInfo.name}
                    </span>
                </p>
                <p><strong>Transaction Date:</strong> {new Date(transaction.transactionDate).toLocaleString()}</p>
                <p><strong>Created By:</strong> {transaction.createBy}</p>
                <p><strong>Created On:</strong> {new Date(transaction.createOn).toLocaleString()}</p>
            </div>

            <div style={{display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '30px'}}>
                <Link to={`/edit/${id}`} className="button button-primary" style={{backgroundColor: '#ffc107', color: 'black', textDecoration: 'none'}}>Edit</Link>
                <button 
                    onClick={handleDelete} 
                    className="button" 
                    style={{backgroundColor: '#dc3545', color: 'white'}}
                    disabled={loading}
                >
                    {loading ? 'Deleting...' : 'Delete'}
                </button>
                <Link to="/" className="button" style={{backgroundColor: '#ccc', color: '#333', textDecoration: 'none'}}>Back to List</Link>
            </div>
        </div>
    );
}

export default View;