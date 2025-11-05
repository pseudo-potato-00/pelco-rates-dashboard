import express from "express";
import fetch from "node-fetch";
import * as cheerio from "cheerio";

const app = express();
const PORT = process.env.PORT || 3000;
const URL = "https://www.pelco1.org.ph/rates";

// Root test route
app.get("/", (req, res) => {
  res.send("✅ Pelco I Rates API is live!");
});

// Main API endpoint
app.get("/api/rates", async (req, res) => {
  try {
    const html = await fetch(URL).then(r => r.text());
    const $ = cheerio.load(html);

    const rates = {};
    $("table tbody tr").each((_, row) => {
      const cells = $(row).find("td");
      const category = $(cells[0]).text().trim();
      const rate = parseFloat($(cells[1]).text());
      if (category && !isNaN(rate)) {
        rates[category] = rate;
      }
    });

    res.json({
      updated: new Date().toISOString(),
      source: URL,
      rates
    });
  } catch (error) {
    console.error("❌ Error fetching Pelco I rates:", error);
    res.status(500).json({ error: "Failed to fetch Pelco I rates" });
  }
});

app.listen(PORT, () => console.log(`🚀 Pelco I API running on port ${PORT}`));
