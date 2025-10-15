// src/pages/Add.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTransactions } from '../context/TransactionContext';

// Utility function to format date for Java LocalDateTime (ISO 8601)
const formatDateTime = (date) => {
    return date.toISOString().slice(0, 19); 
};


function Add() {
    const navigate = useNavigate();
    const { createTransaction, loading } = useTransactions();

    const [formData, setFormData] = useState({
        productID: '', 
        productName: '',
        amount: '',
        customerName: '',
        status: 0,
        createBy: 'Cashier', 
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // 1. Data Validation for Amount
        const amountValue = Number(formData.amount);
        if (isNaN(amountValue) || amountValue <= 0) {
             alert('Please enter a valid amount greater than zero.');
             return; 
        }

        // 2. Generate necessary Date/Time fields
        const now = new Date();
        const formattedDateTime = formatDateTime(now);

        // 3. Construct the API Payload
        const payload = {
            productId: formData.productID, 
            productName: formData.productName,

            amount: amountValue, 
            customerName: formData.customerName,

            status: Number(formData.status),
            
  
            transactionDate: formattedDateTime,
            createBy: formData.createBy,
            createOn: formattedDateTime,
        };

        try {
            await createTransaction(payload);
            alert('Transaction created successfully (Simulated 201 Created)!');
            navigate('/'); 
        } catch (error) {
            console.error("Creation failed:", error.response?.data || error); 
            alert('Failed to create transaction. Check console for details.');
        }
    };

    return (
        <div className="container" style={{ maxWidth: '600px', padding: '20px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', marginTop: '20px' }}>
            <h2 style={{ borderBottom: '2px solid #ddd', paddingBottom: '10px', marginBottom: '20px' }}>Add New Transaction</h2>
            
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
                    <button type="submit" className="button button-primary" disabled={loading}>
                        {loading ? 'Saving...' : 'Create Record'}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default Add;