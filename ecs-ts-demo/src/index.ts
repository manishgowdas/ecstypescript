import express from "express";

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (_, res) => {
  res.send("Hello from ECS TypeScript Demo Application");
});

app.get("/health", (_, res) => {
  res.status(200).json({
    status: "ok"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
