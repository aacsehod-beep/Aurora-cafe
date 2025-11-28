# Aurora Cafe - API Endpoints Summary

## Authentication Endpoints

### 1. Login
- **Endpoint:** `POST /api/mock/auth/login`
- **Description:** User login (customer or admin)
- **Request Body:**
  ```json
  {
    "email": "demo@example.com",
    "password": "demo123",
    "userType": "customer" // or "admin"
  }
  ```
- **Response:** `{ success: true, token, user }`
- **Demo Credentials:**
  - Customer: `demo@example.com` / `demo123`
  - Admin: `admin@example.com` / `admin123`

### 2. Register
- **Endpoint:** `POST /api/mock/auth/register`
- **Description:** User registration (customer)
- **Request Body:**
  ```json
  {
    "email": "newuser@example.com",
    "password": "password123",
    "name": "Full Name",
    "userType": "customer"
  }
  ```
- **Response:** `{ success: true, token, user }`

---

## Menu Endpoints

### 3. Get All Menu Items
- **Endpoint:** `GET /api/mock/menu`
- **Description:** Retrieve all available menu items
- **Response:** 
  ```json
  {
    "status": "success",
    "data": [
      {
        "id": 1,
        "name": "Espresso",
        "category": "Coffee",
        "price": 3.5,
        "description": "Classic double shot espresso",
        "image": "/menu/espresso.jpg",
        "available": true
      }
    ],
    "count": 8
  }
  ```

### 4. Add Menu Item
- **Endpoint:** `POST /api/mock/menu`
- **Description:** Create new menu item (admin only)
- **Request Body:**
  ```json
  {
    "name": "New Drink",
    "category": "Coffee",
    "price": 5.0,
    "description": "Description here",
    "image": "/menu/image.jpg"
  }
  ```
- **Response:** `{ status: "success", data: newItem }`

---

## Orders Endpoints

### 5. Get All Orders
- **Endpoint:** `GET /api/mock/orders`
- **Description:** Get orders (with optional userId filter)
- **Query Params:** `?userId=user-1`
- **Response:** 
  ```json
  {
    "status": "success",
    "data": [
      {
        "id": "ORD-001",
        "userId": "user-1",
        "items": [...],
        "total": 9.5,
        "status": "completed",
        "createdAt": "2025-11-24T...",
        "deliveryAddress": "123 Main St"
      }
    ]
  }
  ```

### 6. Get Single Order
- **Endpoint:** `GET /api/mock/order/[id]`
- **Description:** Get specific order details
- **Path Params:** `id` - Order ID (e.g., "ORD-001")
- **Response:** 
  ```json
  {
    "status": "success",
    "data": { order details with timeline }
  }
  ```

### 7. Create Order
- **Endpoint:** `POST /api/mock/orders`
- **Description:** Place new order
- **Request Body:**
  ```json
  {
    "userId": "user-1",
    "items": [
      { "id": 1, "quantity": 2 },
      { "id": 3, "quantity": 1 }
    ],
    "deliveryAddress": "123 Main St, Downtown"
  }
  ```
- **Response:** `{ status: "success", data: newOrder }`

### 8. Update Order Status
- **Endpoint:** `PATCH /api/mock/orders/[id]`
- **Description:** Update order status (admin)
- **Request Body:**
  ```json
  {
    "status": "in-progress" // or "completed", "pending", "cancelled"
  }
  ```

---

## Offers Endpoints

### 9. Get All Offers
- **Endpoint:** `GET /api/mock/offers`
- **Description:** Retrieve all active offers/promotions
- **Response:** 
  ```json
  {
    "status": "success",
    "data": [
      {
        "id": 1,
        "title": "Summer Special",
        "description": "20% off all cold drinks",
        "discount": 20,
        "validUntil": "2025-12-31"
      }
    ]
  }
  ```

### 10. Add Offer
- **Endpoint:** `POST /api/mock/offers`
- **Description:** Create new offer (admin only)

### 11. Update Offer
- **Endpoint:** `PUT /api/mock/offers/[id]`
- **Description:** Update offer (admin only)

### 12. Delete Offer
- **Endpoint:** `DELETE /api/mock/offers/[id]`
- **Description:** Remove offer (admin only)

---

## Payment Endpoint

### 13. Process Payment
- **Endpoint:** `POST /api/mock/payment`
- **Description:** Process order payment
- **Request Body:**
  ```json
  {
    "orderId": "ORD-001",
    "amount": 9.5,
    "paymentMethod": "card" // or "cash", "upi"
  }
  ```
- **Response:** `{ status: "success", transactionId, ... }`

---

## Status Codes

- **200** - OK / Success
- **201** - Created
- **400** - Bad Request
- **401** - Unauthorized
- **404** - Not Found
- **500** - Server Error

---

## Order Statuses

- **pending** - Order placed, awaiting confirmation
- **accepted** - Order confirmed by cafe
- **preparing** - Order being prepared
- **ready** - Order ready for pickup/delivery
- **completed** - Order delivered/completed
- **cancelled** - Order cancelled

---

## Notes

- All endpoints include 500-800ms artificial delay to simulate real API
- Authentication via localStorage token (`authToken`)
- User type stored in localStorage (`userType`: "customer" or "admin")
- Demo data is in-memory and resets on server restart
