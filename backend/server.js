const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const produtosRoute = require("./routes/produtos");
app.use("/produtos", produtosRoute);

const PORT = 3000;
app.listen(PORT, () => {
  console.log("Backend rodando na porta " + PORT);
});
