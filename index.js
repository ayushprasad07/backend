const dbConnect = require("./dbConnect");
const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());

dbConnect();

app.use(express.json());

app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

app.use("/api/patients", require("./routes/patients"));

app.listen(8000, () => {
    console.log("Server is running on port http://localhost:8000");
});