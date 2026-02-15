module.exports = ({ name, receiptId, price1, price2 }) => {
  const today = new Date().toLocaleDateString("ro-RO");
  const total = Number(price1) + Number(price2);

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8" />
        <title>Receipt</title>
        <style>
          body {
            color: #555;
            font-family: Arial, sans-serif;
          }

          table {
            border-collapse: collapse;
            width: 100%;
          }

          td {
            padding: 8px 0;
          }
          
          .receipt {
            border: 1px solid #eee;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            margin: auto;
            max-width: 700px;
            padding: 30px;
          }

          .heading {
            border-bottom: 1px solid #ddd;
            font-weight: bold;
          }

          .total {
            font-size: 20px;
            font-weight: bold;
            margin-top: 30px;
            text-align: center;
          }

          .right {
            text-align: right;
          }
        </style>
      </head>
      <body>
        <div class="receipt">
          <h2>Receipt</h2>
          <p>Date: ${today}</p>
          <p>Customer: ${name}</p>
          <p>Receipt ID: ${receiptId}</p>
          <table>
            <tr class="heading">
              <td>Item</td>
              <td class="right">Price</td>
            </tr>
            <tr>
              <td>First Item</td>
              <td class="right">${price1}</td>
            </tr>
            <tr>
              <td>Second Item</td>
              <td class="right">${price2}</td>
            </tr>
          </table>
          <div class="total">Total: ${total}</div>
        </div>
      </body>
    </html>
  `;
};
