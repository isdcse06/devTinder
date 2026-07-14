const express = require("express");
const app = express();
app.use("/test", (req, res) => {
  res.send("response from server");
});
app.use("/api", (req, res) => {
  res.send("response from test");
});
app.listen(3000, () => {
  console.log("server running on port 3000");
});
