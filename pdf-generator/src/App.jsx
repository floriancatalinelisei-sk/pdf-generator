import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [receiptId, setReceiptId] = useState(0);
  const [price1, setPrice1] = useState(0);
  const [price2, setPrice2] = useState(0);

  const handleChange = (event) => {
    const { name, value } = event.target;

    switch (name) {
      case "name":
        setName(value);
        break;
      case "receiptId":
        setReceiptId(value);
        break;
      case "price1":
        setPrice1(value);
        break;
      case "price2":
        setPrice2(value);
        break;
      default:
        break;
    }
  };

  const downloadPdf = async () => {
    const { data } = await axios.post("http://localhost:3000", {
      name,
      receiptId,
      price1,
      price2,
    });

    return data;
  };

  return (
    <>
      <input
        type="text"
        name="name"
        placeholder="Name"
        onChange={handleChange}
      />
      <input
        type="number"
        name="receiptId"
        placeholder="Receipt ID"
        onChange={handleChange}
      />
      <input
        type="number"
        name="price1"
        placeholder="Price 1"
        onChange={handleChange}
      />
      <input
        type="number"
        name="price2"
        placeholder="Price 2"
        onChange={handleChange}
      />
      <button onClick={downloadPdf}>Download PDF</button>
    </>
  );
}

export default App;
