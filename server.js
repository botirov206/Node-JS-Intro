import express from "express";
import cors from "cors";

import random from "./Routes/random.js";

const app = express();
app.use(cors());

const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/api", random);

app.listen(PORT, () => {
  console.log(
    "Girgittonimiz xizmatingizga muntazir. Hamda Girgittonimiz shu yerda: https://localhost:" +
      PORT,
  );
});
