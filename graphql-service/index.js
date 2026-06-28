const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");
const { createClient } = require("redis");

const app = express();

const redisClient = createClient({
    url: "redis://localhost:6379"
});

redisClient.on("error", console.error);

const schema = buildSchema(`
    type Order {
        orderId: String
        userId: String
        productName: String
        status: String
    }

    type Query {
        getOrder(orderId: String!): Order
    }
`);

const root = {
    getOrder: async ({ orderId }) => {
        const order = await redisClient.get(`order:${orderId}`);

        if (!order) return null;

        return JSON.parse(order);
    }
};

(async () => {
    await redisClient.connect();

    app.use(
        "/graphql",
        graphqlHTTP({
            schema,
            rootValue: root,
            graphiql: true
        })
    );

    app.listen(4002, () => {
        console.log("🚀 GraphQL Server running at http://localhost:4002/graphql");
    });
})();