# 🚀 Real-Time Order Processing System

An event-driven microservices application built with Node.js, Apache Kafka, Redis, Elasticsearch, GraphQL, Docker, and Express.js.

## 📌 Project Overview

This project demonstrates how modern e-commerce systems process orders asynchronously using an event-driven architecture.

### Workflow

1. Client sends an order request.
2. Order Service publishes an event to Kafka.
3. Inventory Service consumes the event and updates inventory.
4. Search Service consumes the same event and indexes the order into Elasticsearch.
5. GraphQL Gateway provides a single endpoint to fetch order information.
6. Redis is used for caching frequently requested data.

---

## 🏗️ Architecture

![Architecture](assets/architecture.png)



---

## 🛠️ Tech Stack

- Node.js
- Express.js
- Apache Kafka
- KafkaJS
- Redis
- Elasticsearch
- GraphQL
- Docker & Docker Compose

---

## 📂 Project Structure

![Project Structure](assets/project-structure.png)

```
real-time-order-system/
│
├── order-service/
├── inventory-service/
├── search-service/
├── gateway/
├── assets/
├── docker-compose.yml
├── README.md
└── .gitignore
```

---

## 📸 Project Screenshots

### Order Service

![Order Service](assets/order-service.png)

---

### Inventory Service

![Inventory Service](assets/inventory-service.png)

---

### Search Service

![Search Service](assets/search-service.png)

---

### Elasticsearch

![Elasticsearch](assets/elasticsearch.png)

---

### GraphQL Gateway

![GraphQL](assets/graphql.png)

---

## 🚀 Getting Started

### Clone the repository

```bash
git clone https://github.com/sharma-shrestha/real-time-order-system.git
cd real-time-order-system
```

### Start infrastructure

```bash
docker compose up -d
```

### Start services

Open four terminals and run:

```bash
cd order-service
node index.js
```

```bash
cd inventory-service
node index.js
```

```bash
cd search-service
node index.js
```

```bash
cd gateway
node index.js
```

---

## 🧪 Test Order API

```http
POST http://localhost:4001/order
```

Body

```json
{
  "userId": "101",
  "productName": "iPhone 16"
}
```

---

## 🔍 GraphQL Endpoint

```
http://localhost:4000/graphql
```

Example Query

```graphql
query {
  orders {
    orderId
    userId
    productName
    status
  }
}
```

---

## ✨ Key Features

- Event-driven microservices
- Kafka Producer & Consumers
- Redis Caching
- Elasticsearch Indexing
- GraphQL API Gateway
- Dockerized Infrastructure
- Modular Service Architecture

---

## 📚 Key Learnings

- Built an event-driven microservices architecture.
- Implemented asynchronous communication using Apache Kafka.
- Integrated Redis for high-speed caching.
- Indexed and searched data using Elasticsearch.
- Built a GraphQL API Gateway to aggregate data.
- Containerized the complete application using Docker Compose.
- Learned inter-service communication and distributed system fundamentals.

## 🚀 Future Improvements

- Implement JWT-based authentication and role-based authorization.
- Add payment integration and complete order lifecycle management.
- Deploy the application using Kubernetes with a CI/CD pipeline.
- Integrate monitoring and centralized logging using Prometheus, Grafana, and the ELK Stack.
- Improve search with advanced Elasticsearch features such as filtering, pagination, and autocomplete.

## 👨‍💻 Author

**Shrestha Sharma**
