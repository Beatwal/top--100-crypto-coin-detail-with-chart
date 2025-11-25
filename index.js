import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.use(express.static("./public"));
app.use(bodyParser.urlencoded({ extended: false }));

app.get("/", async (req, res) => {
  try {
    const currenttime = new Date();
    const year = currenttime.getFullYear();

    const result = await axios.get(
      "https://api.coingecko.com/api/v3/coins/markets",
      {
        params: {
          vs_currency: "usd",
          order: "market_cap_desc",
          per_page: 100,
          page: 1,
          sparkline: false,
        },
      }
    );

    const sorted = result.data.sort((a, b) => b.market_cap - a.market_cap);
    res.render("index", { content: sorted, year: year });
  } catch (error) {
    console.log(error.message);
    res.status(500).send(error.message);
  }
});
app.get("/coin-detail", async (req, res) => {
  try {
  } catch (error) {}
  const coinId = req.query.coin;
  const result = await axios.get(
    `https://api.coingecko.com/api/v3/coins/${coinId}`
  );
 
  res.render("coindetail", { result: result.data });
});
app.listen(port, () => {
  console.log(`your code is runing on http://localhost:${port}`);
});
