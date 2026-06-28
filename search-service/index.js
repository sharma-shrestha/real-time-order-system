const { Kafka } = require("kafkajs");
const { Client } = require("@elastic/elasticsearch");

const kafka = new Kafka({
    clientId: "search-service",
    brokers: ["localhost:9092"]
});

const consumer = kafka.consumer({
    groupId: "search-group"
});

const elasticClient = new Client({
    node: "http://localhost:9200"
});

async function startSearchService() {

    await consumer.connect();

    console.log("✅ Search Service Connected to Kafka");

    await consumer.subscribe({
        topic: "order-events",
        fromBeginning: false
    });

    console.log("🔍 Waiting for order events...");

    await consumer.run({
        eachMessage: async ({ message }) => {

            const order = JSON.parse(message.value.toString());

            await elasticClient.index({
                index: "orders",
                document: order
            });

            console.log("✅ Order Indexed in Elasticsearch");
            console.log(order);
        }
    });

}

startSearchService().catch(console.error);