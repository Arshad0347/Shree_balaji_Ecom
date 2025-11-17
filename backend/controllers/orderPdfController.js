import express from "express";
import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import puppeteer from "puppeteer";

const OrderPdfController = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await orderModel.findById(orderId);
    const user = await userModel.findById(order.userId);

    if (!order) return res.status(404).json({ error: "Order not found" });

    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      margin: 0;
      padding: 20px;
      color: #333;
      background-color: #ffffff;
    }

    .invoice-container {
      max-width: 800px;
      margin: 0 auto;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      padding: 30px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }

    .header {
      text-align: center;
      margin-bottom: 30px;
      padding-bottom: 20px;
      border-bottom: 2px solid #f0f0f0;
    }

    .header h1 {
      color: #232f3e;
      margin: 0 0 10px 0;
      font-size: 28px;
    }

    .order-id {
      color: #666;
      font-size: 16px;
      font-weight: 500;
    }

    .section {
      margin-bottom: 25px;
      background: #f8f9fa;
      border-radius: 6px;
      padding: 20px;
    }

    .section-title {
      color: #232f3e;
      font-size: 18px;
      font-weight: 600;
      margin: 0 0 15px 0;
      padding-bottom: 10px;
      border-bottom: 1px solid #e0e0e0;
    }

    .customer-info p {
      margin: 8px 0;
      line-height: 1.5;
      font-size: 14px;
    }

    .customer-info b {
      color: #232f3e;
      font-weight: 600;
    }

    .info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-top: 10px;
    }

    .info-item {
      margin-bottom: 8px;
    }

    .info-label {
      font-weight: 600;
      color: #555;
      display: inline-block;
      min-width: 100px;
    }

    .footer {
      text-align: center;
      margin-top: 30px;
      padding-top: 20px;
      border-top: 2px solid #f0f0f0;
      color: #666;
      font-size: 12px;
    }

    @media print {
      body {
        padding: 0;
      }
      .invoice-container {
        box-shadow: none;
        border: none;
      }
    }
  </style>
</head>
<body>
  <div class="invoice-container">
    <div class="header">
      <h1>ORDER INVOICE</h1>
      <div class="order-id">Order ID: ${order._id}</div>
    </div>

    <div class="section">
      <h3 class="section-title">Order Information</h3>
      <div class="info-grid">
        <div class="info-item">
          <span class="info-label">Order Date:</span>
          ${new Date(order.date).toLocaleDateString()}
        </div>
        <div class="info-item">
          <span class="info-label">Order Amount:</span>
          ₹${order.amount}
        </div>
        <div class="info-item">
          <span class="info-label">Payment Status:</span>
          <span style="color: ${order.payment ? '#22c55e' : '#ef4444'}; font-weight: 600;">
            ${order.payment ? 'PAID' : 'PENDING'}
          </span>
        </div>
        <div class="info-item">
          <span class="info-label">Payment Method:</span>
          ${order.paymentMethod || 'N/A'}
        </div>
      </div>
    </div>

    <div class="section">
      <h3 class="section-title">Shipping Address</h3>
      <div class="customer-info">
        <p><b>${order.address?.firstName || user?.name || 'N/A'} ${order.address?.lastName || ''}</b></p>
        <p>${order.address?.street || 'N/A'}</p>
        <p>
          ${order.address?.city || 'N/A'}, 
          ${order.address?.state || 'N/A'} - 
          ${order.address?.zipcode || 'N/A'}
        </p>
        <p>${order.address?.country || 'N/A'}</p>
        <p><b>Phone:</b> ${order.address?.phone || user?.phone || 'N/A'}</p>
      </div>
    </div>

    <div class="section">
      <h3 class="section-title">Order Items</h3>
      <div style="margin-top: 15px;">
        ${order.items.map(item => `
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px solid #f0f0f0;">
            <div>
              <div style="font-weight: 500;">${item.name}</div>
              ${item.size ? `<div style="font-size: 12px; color: #666;">Size: ${item.size}</div>` : ''}
            </div>
            <div style="text-align: right;">
              <div>Qty: ${item.quantity}</div>
              <div style="font-weight: 600;">$${(item.price * item.quantity).toFixed(2)}</div>
            </div>
          </div>
        `).join('')}
      </div>
      <div style="text-align: right; margin-top: 15px; padding-top: 15px; border-top: 2px solid #e0e0e0;">
        <div style="font-size: 18px; font-weight: 700;">
          Total: $${order.amount}
        </div>
      </div>
    </div>

    <div class="footer">
      <p>Thank you for your order!</p>
      <p>Generated on ${new Date().toLocaleDateString()}</p>
    </div>
  </div>
</body>
</html>`;

    const browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"]
    });

    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle0" });

    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: {
        top: '20px',
        right: '20px',
        bottom: '20px',
        left: '20px'
      }
    });

    await browser.close();

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename=invoice_${orderId}.pdf`,
      "Content-Length": pdfBuffer.length,
    });

    res.send(pdfBuffer);

  } catch (error) {
    console.log('OrderPdfController Error', error.message);
    res.status(500).json({ error: "PDF generation failed" });
  }
}

export default OrderPdfController;