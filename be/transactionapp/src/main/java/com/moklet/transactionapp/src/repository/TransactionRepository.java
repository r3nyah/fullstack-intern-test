package com.moklet.transactionapp.src.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.moklet.transactionapp.src.model.Transaction;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    
}