const express = require("express");
const app = express();

const userRoutes = require("./routes/user.routes");
const questionRoutes = require("./routes/question.routes");
const analyticsRoutes = require("./routes/analytics.routes");

app.use(express.json());

app.use("/api/user", userRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api/analytics", analyticsRoutes);

module.exports = app;