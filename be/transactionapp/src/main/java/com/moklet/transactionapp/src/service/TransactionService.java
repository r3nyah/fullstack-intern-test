package com.moklet.transactionapp.src.service;

import com.moklet.transactionapp.src.model.Transaction;
import com.moklet.transactionapp.src.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class TransactionService {

    @Autowired
    private TransactionRepository transactionRepository;

    // Get All
    public List<Transaction> getAllTransactions() {
        return transactionRepository.findAll();
    }

    // Get by Id
    public Optional<Transaction> getTransactionById(Long id) {
        return transactionRepository.findById(id);
    }

    // Add
    public Transaction createTransaction(Transaction transaction) {
        // You might want to automatically set createOn/transactionDate here
        // transaction.setCreateOn(LocalDateTime.now());
        return transactionRepository.save(transaction);
    }

    // Update data
    public Transaction updateTransaction(Long id, Transaction updated) {
        return transactionRepository.findById(id).map(existing -> {
            existing.setProductId(updated.getProductId());
            existing.setProductName(updated.getProductName());
            existing.setAmount(updated.getAmount());
            existing.setCustomerName(updated.getCustomerName());
            existing.setStatus(updated.getStatus());
            existing.setTransactionDate(updated.getTransactionDate());
            existing.setCreateBy(updated.getCreateBy());
            existing.setCreateOn(updated.getCreateOn());
            return transactionRepository.save(existing);
        }).orElse(null); // Returns null if not found, let controller handle 404
    }

    // hapus data
    public void deleteTransaction(Long id) {
        transactionRepository.deleteById(id);
    }
}