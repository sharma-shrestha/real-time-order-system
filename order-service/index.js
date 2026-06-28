const express = require("express");
const { Kafka } = require("kafkajs");
const { createClient } = require("redis");

const app = express();

app.use(express.json());

const PORT = 4001;

// ================= Kafka =================
const kafka = new Kafka({
    clientId: "order-service",
    brokers: ["localhost:9092"]
});

const producer = kafka.producer();

// ================= Redis =================
const redisClient = createClient({
    url: "redis://localhost:6379"
});

redisClient.on("error", (err) => {
    console.log("Redis Error:", err);
});

// ================= Routes =================
app.get("/", (req, res) => {
    res.send("Order Service is running...");
});

app.post("/order", async (req, res) => {
    try {

        const order = {
            orderId: Date.now().toString(),
            userId: req.body.userId,
            productName: req.body.productName,
            status: "CREATED"
        };

        // Save latest order in Redis cache
        await redisClient.set(
            `order:${order.orderId}`,
            JSON.stringify(order)
        );

        console.log("✅ Order Cached in Redis");

        // Publish event to Kafka
        await producer.send({
            topic: "order-events",
            messages: [
                {
                    value: JSON.stringify(order)
                }
            ]
        });

        console.log("📦 Order Event Published:", order);

        res.status(201).json({
            message: "Order Created Successfully",
            order
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Something went wrong"
        });
    }
});

// Fetch order directly from Redis
app.get("/order/:id", async (req, res) => {

    const order = await redisClient.get(`order:${req.params.id}`);

    if (!order) {
        return res.status(404).json({
            message: "Order not found"
        });
    }

    res.json(JSON.parse(order));
});

// ================= Start =================
app.listen(PORT, async () => {

    try {

        await producer.connect();

        await redisClient.connect();

        console.log("✅ Kafka Producer Connected");

        console.log("✅ Redis Connected");

        console.log(`🚀 Order Service running on port ${PORT}`);

    } catch (error) {

        console.error(error);

    }

});