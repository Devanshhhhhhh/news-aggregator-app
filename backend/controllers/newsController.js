// controllers/newsController.js
import axios from 'axios';
import config from '../config/config.js';

export const getNews = async (req, res) => {
    const { category, q, page } = req.query;

    const pageNumber = parseInt(page) || 1;
    const pageSize = 9;

    // Check if API key is configured
    if (!config.gnewsApiKey) {
        console.error("GNEWS_API_KEY is not set.");
        return res.status(500).json({ error: "Server configuration error" });
    }

    let url = `https://gnews.io/api/v4/top-headlines?country=in&lang=en&max=${pageSize}&token=${config.gnewsApiKey}`;
    if (q) url += `&q=${encodeURIComponent(q)}`;
    else if (category && category !== "all") url += `&topic=${category}`;

    url += `&page=${pageNumber}`;

    try {
        const response = await axios.get(url);
        if (!response.data || !response.data.articles) {
            return res.status(500).json({ error: "Invalid response from GNews API" });
        }
        res.json(response.data);
    } catch (err) {
        console.error("Error fetching news:", err.message);
        res.status(500).json({ error: "Failed to fetch news" });
    }
};