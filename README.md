# 🍕 Full-Stack Food Delivery Application

A comprehensive food delivery application built with Spring Boot backend and React frontend, featuring user authentication, restaurant management, order tracking, and delivery person coordination.

## 🚀 Features

### 👥 User Module
- **User Registration & Login**: Secure JWT-based authentication
- **Restaurant Browsing**: Search restaurants by location and name
- **Menu Viewing**: Browse food items from different restaurants
- **Shopping Cart**: Add/remove items, update quantities
- **Order Placement**: Checkout with delivery address
- **Order Tracking**: Real-time order status and ETA tracking

### 🏪 Restaurant Module
- **Restaurant Registration & Login**: Restaurant owner authentication
- **Menu Management**: Add, update, delete food items
- **Order Management**: View and manage incoming orders
- **Delivery Assignment**: Assign delivery persons to orders

### 🚚 Delivery Module
- **Delivery Person Registration**: Driver signup and authentication
- **Location Updates**: Real-time location tracking
- **Order Assignment**: View assigned orders
- **Delivery Confirmation**: Mark orders as delivered

## 🛠️ Tech Stack

### Backend
- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Security** with JWT authentication
- **Spring Data JPA** with Hibernate
- **MySQL 8.0** database
- **Maven** build tool

### Frontend
- **React 18.2.0**
- **React Router DOM** for navigation
- **Axios** for API calls
- **CSS3** for styling

## 📋 Prerequisites

- Java 17 or higher
- Maven 3.6 or higher
- Node.js 16 or higher
- MySQL 8.0 or higher
- Git

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd food-delivery
```

### 2. Database Setup
1. Create a MySQL database named `food_delivery_db`
2. Update database credentials in `backend/src/main/resources/application.properties`:
```properties
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### 3. Backend Setup
```bash
cd backend
mvn clean install
mvn spring-boot:run
```
The backend will start on `http://localhost:8080`

### 4. Frontend Setup
```bash
cd frontend
npm install
npm start
```
The frontend will start on `http://localhost:3000`

## 📚 API Documentation

### Authentication Endpoints

#### User Registration
```http
POST /api/users/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "address": "123 Main St, City"
}
```

#### User Login
```http
POST /api/users/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Restaurant Registration
```http
POST /api/restaurants/register
Content-Type: application/json

{
  "name": "Pizza Palace",
  "email": "pizza@example.com",
  "password": "password123",
  "address": "456 Food St, City",
  "phone": "123-456-7890",
  "description": "Best pizza in town"
}
```

#### Delivery Person Registration
```http
POST /api/delivery/register
Content-Type: application/json

{
  "name": "Mike Driver",
  "email": "mike@example.com",
  "password": "password123",
  "phone": "987-654-3210"
}
```

### Restaurant Endpoints

#### Get All Restaurants
```http
GET /api/restaurants
GET /api/restaurants?location=pune&keyword=pizza
```

#### Get Restaurant Menu
```http
GET /api/restaurants/{id}/menu
```

#### Add Menu Item (Restaurant only)
```http
POST /api/restaurants/{id}/menu?name=Pizza&description=Delicious pizza&price=12.99&category=Main&imageUrl=https://example.com/pizza.jpg
```

### Cart Endpoints

#### Add to Cart (User only)
```http
POST /api/cart/add/{foodItemId}
Authorization: Bearer <jwt_token>
```

#### Get Cart Items (User only)
```http
GET /api/cart
Authorization: Bearer <jwt_token>
```

#### Update Cart Quantity (User only)
```http
PUT /api/cart/update/{foodItemId}?quantity=2
Authorization: Bearer <jwt_token>
```

### Order Endpoints

#### Checkout (User only)
```http
POST /api/orders/checkout?deliveryAddress=123 Main St
Authorization: Bearer <jwt_token>
```

#### Get User Orders (User only)
```http
GET /api/orders/user
Authorization: Bearer <jwt_token>
```

#### Track Order
```http
GET /api/orders/{orderId}
```

#### Assign Delivery Person (Restaurant only)
```http
PUT /api/orders/{orderId}/assign/{deliveryPersonId}
Authorization: Bearer <jwt_token>
```

### Delivery Endpoints

#### Update Location (Delivery only)
```http
PUT /api/delivery/{id}/location?latitude=18.5204&longitude=73.8567
Authorization: Bearer <jwt_token>
```

#### Get Assigned Orders (Delivery only)
```http
GET /api/delivery/{id}/orders
Authorization: Bearer <jwt_token>
```

#### Mark as Delivered
```http
PUT /api/orders/{orderId}/delivered
Authorization: Bearer <jwt_token>
```

## 🗄️ Database Schema

### Users Table
- `id` (Primary Key)
- `name`
- `email` (Unique)
- `password` (Encrypted)
- `address`
- `role`

### Restaurants Table
- `id` (Primary Key)
- `name`
- `email` (Unique)
- `password` (Encrypted)
- `address`
- `phone`
- `description`
- `is_active`

### Food Items Table
- `id` (Primary Key)
- `name`
- `description`
- `price`
- `category`
- `is_available`
- `image_url`
- `restaurant_id` (Foreign Key)

### Orders Table
- `id` (Primary Key)
- `order_number` (Unique)
- `user_id` (Foreign Key)
- `restaurant_id` (Foreign Key)
- `delivery_person_id` (Foreign Key)
- `total_amount`
- `status`
- `delivery_address`
- `order_date`
- `estimated_delivery_time`
- `delivery_latitude`
- `delivery_longitude`

### Cart Table
- `id` (Primary Key)
- `user_id` (Foreign Key)
- `food_item_id` (Foreign Key)
- `quantity`

### Delivery Persons Table
- `id` (Primary Key)
- `name`
- `email` (Unique)
- `password` (Encrypted)
- `phone`
- `current_latitude`
- `current_longitude`
- `is_available`

## 🔐 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Encryption**: BCrypt password hashing
- **CORS Configuration**: Cross-origin resource sharing setup
- **Role-based Access**: Different access levels for users, restaurants, and delivery persons
- **Input Validation**: Server-side validation for all inputs

## 🎨 Frontend Features

### Responsive Design
- Mobile-friendly interface
- Grid-based layout system
- Modern CSS styling

### User Experience
- Intuitive navigation
- Real-time order tracking
- Shopping cart management
- Order history

### Role-based Dashboards
- **Customer Dashboard**: Browse restaurants, manage cart, track orders
- **Restaurant Dashboard**: Manage menu, view orders, assign delivery
- **Delivery Dashboard**: Update location, view assigned orders

## 🧪 Testing

### Backend Testing
```bash
cd backend
mvn test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 📱 Usage Examples

### 1. Customer Journey
1. Register as a customer
2. Browse restaurants
3. View menu and add items to cart
4. Checkout with delivery address
5. Track order status

### 2. Restaurant Journey
1. Register as a restaurant
2. Add menu items
3. View incoming orders
4. Assign delivery persons

### 3. Delivery Journey
1. Register as delivery person
2. Update current location
3. View assigned orders
4. Mark orders as delivered

## 🚀 Deployment

### Backend Deployment
1. Build the JAR file:
```bash
cd backend
mvn clean package
```

2. Run the JAR:
```bash
java -jar target/food-delivery-backend-0.0.1-SNAPSHOT.jar
```

### Frontend Deployment
1. Build the production version:
```bash
cd frontend
npm run build
```

2. Serve the build folder with a web server (nginx, Apache, etc.)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the API documentation above
- Review the code comments

## 🔄 Future Enhancements

- Real-time notifications
- Payment gateway integration
- Advanced search and filtering
- Restaurant ratings and reviews
- Push notifications
- Mobile app development
- Admin dashboard
- Analytics and reporting

---

**Happy Coding! 🎉**


