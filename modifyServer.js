const express = require('express');
const cors = require('cors');
const axios = require('axios');
const app = express();
const PORT_B = process.env.PORT || 3002;
const MCP_A_URL = 'http://localhost:3001';

app.use(cors());
app.use(express.json());

let orderLogs = []; // Log Sederhana

// Endpoint: POST /api/v1/new-order
app.post('/api/v1/new-order', async (req, res) => {
    const newOrder = req.body;

    if (!newOrder.product) {
        return res.status(400).json({ message: "Nama produk diperlukan." });
    }

    try {
        // Update stock in MCP A first
        const stockUpdate = await axios.post(`${MCP_A_URL}/api/v1/update-stock`, {
            item: newOrder.product,
            quantity: newOrder.quantity || 1
        });

        if (stockUpdate.data.status !== 'success') {
            return res.status(400).json({
                message: `Gagal update stok: ${stockUpdate.data.message}`
            });
        }

        // Create order record
        const orderRecord = {
            id: orderLogs.length + 1,
            ...newOrder,
            status: "Processing",
            receivedAt: new Date().toISOString()
        };

        orderLogs.push(orderRecord);

        console.log(`Order created: ${orderRecord.product}, quantity: ${orderRecord.quantity}`);
        console.log(`Stock reduced to: ${stockUpdate.data.newStock}`);

        res.status(201).json({
            message: `Pesanan ${orderRecord.product} berhasil dicatat.`,
            orderId: orderRecord.id,
            status: orderRecord.status,
            stockUpdated: stockUpdate.data.newStock
        });
    } catch (error) {
        console.error('Error creating order:', error.message);
        res.status(500).json({
            message: `Gagal membuat pesanan: ${error.response?.data?.message || error.message}`
        });
    }
});

app.listen(PORT_B, () => {
    console.log(`MCP B Modify Server berjalan di port ${PORT_B}`);
});
