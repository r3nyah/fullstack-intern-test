// src/pages/Edit.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useTransactions } from '../context/TransactionContext';

function Edit() {
    const { id } = useParams(); 
    const navigate = useNavigate();
    const { getTransactionById, updateTransaction, loading } = useTransactions();
    const [formData, setFormData] = useState(null);
    const [isNotFound, setIsNotFound] = useState(false);

    useEffect(() => {
        const fetchTransaction = async () => {
            const data = await getTransactionById(Number(id)); 
            if (data) {
                
                setFormData({
                    ...data,
                    amount: data.amount.toString(),
                    status: data.status.toString() 
                });
            } else {
                setIsNotFound(true); 
            }
        };
        fetchTransaction();
    }, [id, getTransactionById]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const updatedData = {
                ...formData,
                amount: Number(formData.amount),
                status: Number(formData.status),
            };
            
            await updateTransaction(Number(id), updatedData);
            alert('Transaction updated successfully (Simulated 200 OK)!');
            navigate('/'); // Redirect kembali ke halaman utama
        } catch (error) {
            console.error("Update failed:", error);
            alert('Failed to update transaction.');
        }
    };

    if (loading || formData === null) return <div className="container" style={{textAlign: 'center', marginTop: '20px'}}>Loading transaction data...</div>;
    if (isNotFound) return <div className="container" style={{textAlign: 'center', marginTop: '20px', color: 'red'}}>Error 404: Transaction ID {id} Not Found (Implied).</div>;

    return (
        <div className="container" style={{ maxWidth: '600px', padding: '20px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', marginTop: '20px' }}>
            <h2 style={{ borderBottom: '2px solid #ddd', paddingBottom: '10px', marginBottom: '20px' }}>Edit Transaction ID: {id}</h2>
            
            <form onSubmit={handleSubmit}>
                <label>Product ID:</label>
                <input type="text" name="productID" required onChange={handleChange} value={formData.productID} />

                <label>Product Name:</label>
                <input type="text" name="productName" required onChange={handleChange} value={formData.productName} />

                <label>Amount (Rp):</label>
                <input type="number" name="amount" required onChange={handleChange} value={formData.amount} />

                <label>Customer Name:</label>
                <input type="text" name="customerName" required onChange={handleChange} value={formData.customerName} />

                <label>Status:</label>
                <select name="status" onChange={handleChange} value={formData.status} style={{marginBottom: '20px'}}>
                    <option value={0}>SUCCESS</option>
                    <option value={1}>FAILED</option>
                </select>

                <div style={{display: 'flex', justifyContent: 'flex-end', gap: '10px'}}>
                    <Link to="/" className="button" style={{backgroundColor: '#ccc', color: '#333', textDecoration: 'none'}}>Cancel</Link>
                    <button type="submit" className="button button-primary" style={{backgroundColor: '#28a745'}} disabled={loading}>
                        {loading ? 'Updating...' : 'Save Changes'}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default Edit;