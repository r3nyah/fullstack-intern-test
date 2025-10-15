// src/context/TransactionContext.jsx
import React, { createContext, useState, useContext, useCallback } from 'react';
import axios from 'axios';
import { initialData } from '../data/initialData';

const TransactionContext = createContext();
const API_URL = 'http://localhost:8080/api/transaction';
const MIN_LOAD_TIME = 300;

export const useTransactions = () => useContext(TransactionContext);

// Utility to ensure minimum load time for smoother transitions
const applyMinLoadDelay = async (startTime) => {
    const elapsedTime = Date.now() - startTime;
    const delay = MIN_LOAD_TIME - elapsedTime;
    if (delay > 0) {
        await new Promise(resolve => setTimeout(resolve, delay));
    }
};

export const TransactionProvider = ({ children }) => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(false);

    // Fetch all transactions
    const getAllTransactions = useCallback(async () => {
        setLoading(true);
        const startTime = Date.now();

        try {
            const response = await axios.get(API_URL);
            const sortedData = response.data.sort(
                (a, b) => new Date(b.transactionDate) - new Date(a.transactionDate)
            );

            await applyMinLoadDelay(startTime);
            setTransactions(sortedData);
            return sortedData;
        } catch (error) {
            console.error('Error fetching transactions:', error);
            setTransactions(initialData); 
        } finally {
            setLoading(false);
        }
    }, []);

    // Fetch transaction by ID
    const getTransactionById = useCallback(async (id) => {
        setLoading(true);
        const startTime = Date.now();

        try {
            const response = await axios.get(`${API_URL}/${id}`);
            await applyMinLoadDelay(startTime);
            return response.data;
        } catch (error) {
            if (error.response?.status === 404) return null;
            console.error(`Error fetching transaction ${id}:`, error);
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    // Create a new transaction
    const createTransaction = useCallback(async (newTransaction) => {
        setLoading(true);
        try {
            const response = await axios.post(API_URL, newTransaction);
            const createdTransaction = response.data;

            setTransactions(prev => {
                const updatedList = [
                    createdTransaction, 
                    ...prev.filter(t => t.id !== createdTransaction.id) // Filter out old instance if any
                ];
                // Since data is sorted by date in Home, we should re-sort here too
                return updatedList.sort(
                    (a, b) => new Date(b.transactionDate) - new Date(a.transactionDate)
                );
            });
            return createdTransaction;
        } catch (error) {
            console.error('Error creating transaction:', error.response?.data || error);
            throw error;
        } finally {
            setLoading(false);
        }
    }, []);

    // Update an existing transaction
    const updateTransaction = useCallback(async (id, updatedFields) => {
        setLoading(true);
        try {
            const response = await axios.put(`${API_URL}/${id}`, updatedFields);
            const updatedTransaction = response.data;
            setTransactions(prev => prev.map(t => t.id === id ? updatedTransaction : t));
            return updatedTransaction;
        } catch (error) {
            console.error(`Error updating transaction ${id}:`, error.response?.data || error);
            throw error;
        } finally {
            setLoading(false);
        }
    }, []);

    // Delete a transaction
    const deleteTransaction = useCallback(async (id) => {
        setLoading(true);
        try {
            await axios.delete(`${API_URL}/${id}`);
            setTransactions(prev => prev.filter(t => t.id !== id));
            return true;
        } catch (error) {
            console.error(`Error deleting transaction ${id}:`, error.response?.data || error);
            throw error;
        } finally {
            setLoading(false);
        }
    }, []);

    return (
        <TransactionContext.Provider value={{
            transactions,
            loading,
            getAllTransactions,
            getTransactionById,
            createTransaction,
            updateTransaction,
            deleteTransaction
        }}>
            {children}
        </TransactionContext.Provider>
    );
};