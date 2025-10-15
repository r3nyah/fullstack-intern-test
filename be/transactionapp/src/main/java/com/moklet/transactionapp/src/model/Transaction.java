package com.moklet.transactionapp.src.model;

import jakarta.persistence.*;
import java.math.BigDecimal; // Import for correct handling of NUMERIC(12, 2)
import java.time.LocalDateTime;

@Entity
@Table(name = "transactions") // The table name in the database
public class Transaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Use @Column for explicit mapping to snake_case DB columns
    @Column(name = "product_id", nullable = false)
    private String productId; 

    @Column(name = "product_name", nullable = false)
    private String productName;

    // CRITICAL FIX: Use BigDecimal to map to the DB's NUMERIC(12, 2)
    @Column(name = "amount", nullable = false)
    private BigDecimal amount; 

    @Column(name = "customer_name")
    private String customerName;

    // Mapped as a simple integer, referencing the status(id)
    @Column(name = "status") 
    private int status;

    @Column(name = "transaction_date")
    private LocalDateTime transactionDate;

    @Column(name = "create_by")
    private String createBy;

    @Column(name = "create_on")
    private LocalDateTime createOn;

    public Transaction() {}

    // --- Getter & Setter (Updated for BigDecimal) ---

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getProductId() { return productId; }
    public void setProductId(String productId) { this.productId = productId; }

    public String getProductName() { return productName; }
    public void setProductName(String productName) { this.productName = productName; }

    // Use BigDecimal for Amount
    public BigDecimal getAmount() { return amount; }
    public void setAmount(BigDecimal amount) { this.amount = amount; }

    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }

    public int getStatus() { return status; }
    public void setStatus(int status) { this.status = status; }

    public LocalDateTime getTransactionDate() { return transactionDate; }
    public void setTransactionDate(LocalDateTime transactionDate) { this.transactionDate = transactionDate; }

    public String getCreateBy() { return createBy; }
    public void setCreateBy(String createBy) { this.createBy = createBy; }

    public LocalDateTime getCreateOn() { return createOn; }
    public void setCreateOn(LocalDateTime createOn) { this.createOn = createOn; }
}