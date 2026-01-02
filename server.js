// ================================
// ARYAANDATA - FULL MERGED PROGRAM
// Backend + Frontend in ONE FILE
// ================================

require("dotenv").config();
const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

// ================================
// FRONTEND (HTML + CSS + JS)
// ================================
app.get("/", (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>ARYAANDATA | Buy Data</title>
  <script src="https://js.paystack.co/v1/inline.js"></script>

  <style>
    body {
      font-family: Arial, sans-serif;
      background: #f2f5f9;
    }
    .container {
      max-width: 420px;
      margin: 50px auto;
      background: #fff;
      padding: 25px;
      border-radius: 12px;
      box-shadow: 0 0 15px rgba(0,0,0,0.1);
    }
    h1 {
      text-align: center;
      color: #1a73e8;
    }
    .price {
      text-align: center;
      font-size: 18px;
      color: green;
      margin-bottom: 10px;
    }
    label {
      font-weight: bold;
      margin-top: 15px;
      display: block;
    }
    input, select {
      width: 100%;
      padding: 10px;
      margin-top: 5px;
      border-radius: 5px;
      border: 1px solid #ccc;
    }
    button {
      margin-top: 20px;
      width: 100%;
      padding: 14px;
      background: green;
      color: white;
      border: none;
      font-size: 16px;
      border-radius: 6px;
      cursor: pointer;
    }
    .logos {
      display: flex;
      justify-content: space-around;
      margin: 15px 0;
    }
    .logos img {
      width: 45px;
    }
    footer {
      text-align: center;
      font-size: 12px;
      margin-top: 15px;
      color: #666;
    }
  </style>
</head>

<body>
  <div class="container">
    <h1>ARYAANDATA</h1>
    <div class="price">1GB Data • ₦450</div>

    <div class="logos">
      <img src="https://upload.wikimedia.org/wikipedia/commons/9/93/MTN_Logo.svg">
      <img src="https://upload.wikimedia.org/wikipedia/commons/2/2d/Glo_logo.svg">
      <img src="https://upload.wikimedia.org/wikipedia/commons/3/3e/Airtel_logo.svg">
      <img src="https://upload.wikimedia.org/wikipedia/commons/4/4f/9mobile_logo.svg">
    </div>

    <label>Phone Number</label>
    <input type="tel" id="phone" placeholder="08012345678">

    <label>Network</label>
    <select id="network">
      <option value="MTN">MTN</option>
      <option value="GLO">GLO</option>
      <option value="AIRTEL">AIRTEL</option>
      <option value="9MOBILE">9MOBILE</option>
    </select>

    <button onclick="pay()">Pay ₦450</button>

    <footer>
      Secure Payment • Instant Delivery<br>
      © 2026 ARYAANDATA
    </footer>
  </div>

<script>
function pay() {
  const phone = document.getElementById("phone").value;
  const network = document.getElementById("network").value;

  if (!phone || phone.length < 11) {
    alert("Enter a valid phone number");
    return;
  }

  let handler = PaystackPop.setup({
    key: "pk_test_xxxxxxxxxxxxx", // REPLACE WITH YOUR PAYSTACK PUBLIC KEY
    email: "customer@aryaandata.com",
    amount: 45000,
    currency: "NGN",
    callback: function(response) {
      fetch("/verify-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reference: response.reference,
          phone: phone,
          network: network
        })
      })
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          alert("Data sent successfully!");
        } else {
          alert("Transaction failed");
        }
      });
    }
  });

  handler.openIframe();
}
</script>

</body>
</html>
`);
});

// ================================
// BACKEND (PAYSTACK + DATA LOGIC)
// ================================
app.post("/verify-payment", async (req, res) => {
  const { reference, phone, network } = req.body;

  if (!reference || !phone || !network) {
    return res.json({ status: "error", message: "Missing data" });
  }

  try {
    const verify = await axios.get(
      `https://api.paystack.co/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET}`
        }
      }
    );

    const payment = verify.data.data;

    if (payment.status !== "success" || payment.amount !== 45000) {
      return res.json({ status: "failed" });
    }

    // MOCK DATA DELIVERY (SAFE TEST)
    console.log("DATA DELIVERED");
    console.log("Phone:", phone);
    console.log("Network:", network);
    console.log("Plan: 1GB ₦450");

    res.json({ status: "success" });

  } catch (error) {
    console.error(error.message);
    res.json({ status: "error" });
  }
});

// ================================
// START SERVER (RENDER COMPATIBLE)
// ================================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("ARYAANDATA running on port " + PORT);
});
