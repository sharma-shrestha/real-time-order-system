const { Kafka } = require("kafkajs");

const kafka = new Kafka({
    clientId: "inventory-service",
    brokers: ["localhost:9092"]
});

const consumer = kafka.consumer({
    groupId: "inventory-group"
});

async function startConsumer() {
    await consumer.connect();

    console.log("✅ Inventory Service Connected to Kafka");

    await consumer.subscribe({
    topic: "order-events",
    fromBeginning: false
});

    console.log("📥 Waiting for order events...");

    await consumer.run({
        eachMessage: async ({ topic, partition, message }) => {

            const order = JSON.parse(message.value.toString());

            console.log("=================================");
            console.log("📦 New Order Received");
            console.log(order);

            console.log(`Inventory Updated for ${order.productName}`);
            console.log("=================================");
        }
    });
}

startConsumer().catch(console.error);