package com.moklet.transactionapp.src.controller;

import com.moklet.transactionapp.src.model.Transaction;
import com.moklet.transactionapp.src.service.TransactionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus; // Import for status codes
import org.springframework.http.ResponseEntity; // Import for wrapping response
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/transaction") // semua endpoint diawali dengan /api/transaction
@CrossOrigin(origins = "*") // supaya bisa diakses dari FE (misal React.js)
public class TransactionController {

    @Autowired
    private TransactionService transactionService;

    // GET all
    @GetMapping
    public List<Transaction> getAllTransactions() {
        return transactionService.getAllTransactions();
    }

    // GET by ID 
    @GetMapping("/{id}")
    public ResponseEntity<Transaction> getTransactionById(@PathVariable Long id) {
        return transactionService.getTransactionById(id)
                .map(ResponseEntity::ok) // If found, return 200 OK
                .orElse(ResponseEntity.notFound().build()); // If not found, return 404 NOT FOUND
    }

    // POST (Add)
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Transaction createTransaction(@RequestBody Transaction transaction) {
        return transactionService.createTransaction(transaction);
    }

    // PUT (Update)
    @PutMapping("/{id}")
    public ResponseEntity<Transaction> updateTransaction(@PathVariable Long id, @RequestBody Transaction transaction) {
        Transaction updated = transactionService.updateTransaction(id, transaction);
        if (updated != null) {
            return ResponseEntity.ok(updated); // 200 OK
        }
        return ResponseEntity.notFound().build(); // 404 NOT FOUND
    }

    // DELETE
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteTransaction(@PathVariable Long id) {
        transactionService.deleteTransaction(id);
    }
}