const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const bodyParser = require("body-parser");

const chatRoutes = require("./routes/chatRoutes");

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/api", chatRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
