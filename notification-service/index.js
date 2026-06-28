const { Kafka } = require("kafkajs");

const kafka = new Kafka({
    clientId: "notification-service",
    brokers: ["localhost:9092"]
});

const consumer = kafka.consumer({
    groupId: "notification-group"
});

async function startConsumer() {

    await consumer.connect();

    console.log("✅ Notification Service Connected");

    await consumer.subscribe({
        topic: "order-events",
        fromBeginning: false
    });

    console.log("📩 Waiting for order events...");

    await consumer.run({
        eachMessage: async ({ message }) => {

            const order = JSON.parse(message.value.toString());

            console.log("==================================");
            console.log(`📧 Email sent to User ${order.userId}`);
            console.log(`Product: ${order.productName}`);
            console.log("==================================");
        }
    });

}

startConsumer().catch(console.error);