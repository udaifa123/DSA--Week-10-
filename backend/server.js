const express = require("express");
const app = express();

const PORT = 3000;


let cache = {};


app.get("/data", (req, res) => {
  const key = "reportData";


  if (cache[key]) {
    console.log("From Cache ✅");
    return res.json(cache[key]);
  }

  console.log("Calculating... ⏳");


  let result = [];
  for (let i = 0; i < 1000000; i++) {
    result.push(i * 2);
  }

  
  cache[key] = result;

  res.json(result);
});


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});