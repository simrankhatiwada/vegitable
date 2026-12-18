const express = require("express");
const { connectDB } = require("./config/database");
const authRouter = require("./routes/auth.routes");

const app = express();

connectDB();
const PORT = 9000 

app.use(express.json());

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
});

app.use("/auth", authRouter)