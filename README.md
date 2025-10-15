# Transaction Fullstack App
## Features
### Backene
* Java springboot with spring web and spring data JPA
### Frontend
* React.js with vite
### Data Fetching
* Axios and HTTP client
### Database
* Postgresql18

## Usage and API Endpoints
**GET** | `/api/transaction` | Get all transactions | 200 OK
**GET** | `api/transaction/{id}` | Get transaction by ID | 200 OK, 404 Not Found

**POST** | `api/transaction` | Create a new transaction | 201 Created

**PUT** | `api/transaction/{id}` | Update an existing transaction | 200 OK, 404 Not Found

**DELETE** | `api/transaction/{id}` | Delete a transaction by ID | 204 No Content