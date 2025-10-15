# Transaction Fullstack App

## Features

### Backend
- Java Spring Boot with Spring Web and Spring Data JPA

### Frontend
- React.js with Vite

### Data Fetching
- Axios and HTTP client

### Database
- PostgreSQL 18

## Usage and API Endpoints

**GET** `/api/transaction`  
Get all transactions  
Response: 200 OK  

**GET** `/api/transaction/{id}`  
Get transaction by ID  
Response: 200 OK, 404 Not Found  

**POST** `/api/transaction`  
Create a new transaction  
Response: 201 Created  

**PUT** `/api/transaction/{id}`  
Update an existing transaction  
Response: 200 OK, 404 Not Found  

**DELETE** `/api/transaction/{id}`  
Delete a transaction by ID  
Response: 204 No Content  
