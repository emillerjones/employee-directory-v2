import express from "express";
const app = express();
app.use(express.json());

export default app;

import router from "./api/employees";


app.get("/", (req, res) => {
  res.send("Hello employees!");
});

app.use("/employees", router);

//EMJ Additions - q1
app.use((err, req, res, next) => {
  res.status(500).send("Sorry! Something went wrong :(");
});
