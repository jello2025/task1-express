import { log } from "console";
import express from "express";

const app = express();

const PORT = 8000;

app.get("/", (req, res) => {
  res.json({
    name: "shaikha :)",
  });
});

app.listen(PORT, () => {
  console.log("it works YIPPPEEE");
});
