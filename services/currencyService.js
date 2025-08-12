const axios = require('axios');
require('dotenv').config();

const getExchangeRate = async (fromCurrency, toCurrency = 'USD') => {
    try {
        const apiKey = process.env.EXCHANGE_RATE_API_KEY; // Store API Key in .env
        const response = await axios.get(`https://v6.exchangerate-api.com/v6/${apiKey}/latest/${fromCurrency}`);
        
        const exchangeRate = response.data.conversion_rates[toCurrency];
        return exchangeRate || 1; // Default to 1 if no exchange rate found
    } catch (error) {
        console.error("Exchange rate fetch error:", error);
        return 1; // Default to 1 if API fails
    }
};

module.exports = { getExchangeRate };
