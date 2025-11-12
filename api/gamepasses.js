export default async function handler(req, res) {
  const userId = req.query.userId;

  if (!userId) {
    return res.status(400).json({ error: "Missing userId parameter" });
  }

  const url = `https://catalog.roblox.com/v1/search/items?category=GamePass&salesTypeFilter=1&creatorTargetId=${userId}&limit=120`;

  try {
    const response = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0" },
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: "Roblox API error" });
    }

    const data = await response.json();

    // Filtra solo los datos útiles
    const simplified = data.data.map(item => ({
      id: item.id,
      name: item.name || "Sin nombre",
      price: item.price || 0,
      itemType: item.itemType,
    }));

    res.status(200).json({ success: true, items: simplified });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch data", details: err.message });
  }
}
