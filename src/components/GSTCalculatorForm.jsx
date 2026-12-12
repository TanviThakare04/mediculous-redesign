
import React, { useState } from "react";

function GSTCalculatorForm() {
  const [amount, setAmount] = useState("");
  const [gstRate, setGstRate] = useState(18);
  const [calculationMode, setCalculationMode] = useState("add");

  const enteredAmount = Math.max(0, Number(amount) || 0);

  let baseAmount;
  let gstAmount;
  let totalAmount;

  if (calculationMode === "add") {
    baseAmount = enteredAmount;
    gstAmount = baseAmount * gstRate / 100;
    totalAmount = baseAmount + gstAmount;
  } else {
    totalAmount = enteredAmount;
    baseAmount = totalAmount / (1 + gstRate / 100);
    gstAmount = totalAmount - baseAmount;
  }

  const cgst = gstAmount / 2;
  const sgst = gstAmount / 2;

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);

  return (
    <section className="calculator-section">
      <div className="calculator-card">

        <div className="calculator-inputs">
          <h2>Calculate your GST</h2>

          <div className="input-group">
            <label htmlFor="amount">Enter service amount</label>
            <div className="amount-input">
              <span>₹</span>
              <input
                type="number"
                id="amount"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="0"
                step="0.01"
              />
            </div>
          </div>

          <div className="input-group">
            <label>Select GST rate</label>
            <div className="gst-rate-options">
              {[0, 5, 12, 18, 28].map((rate) => (
                <button
                  key={rate}
                  type="button"
                  className={gstRate === rate ? "selected" : ""}
                  onClick={() => setGstRate(rate)}
                >
                  {rate}%
                </button>
              ))}
            </div>
          </div>

          <div className="input-group">
            <label>Calculation mode</label>
            <div className="gst-mode-options">
              <button
                type="button"
                className={calculationMode === "add" ? "selected" : ""}
                onClick={() => setCalculationMode("add")}
              >
                Add GST
              </button>

              <button
                type="button"
                className={calculationMode === "extract" ? "selected" : ""}
                onClick={() => setCalculationMode("extract")}
              >
                Extract GST
              </button>
            </div>
          </div>
        </div>

        <div className="calculator-results">
          <h2>Calculation Summary</h2>

          <div className="result-row">
            <span>Base Amount</span>
            <strong>{formatCurrency(baseAmount)}</strong>
          </div>

          <div className="result-row">
            <span>GST Amount</span>
            <strong>{formatCurrency(gstAmount)}</strong>
          </div>

          <div className="result-row">
            <span>CGST</span>
            <strong>{formatCurrency(cgst)}</strong>
          </div>

          <div className="result-row">
            <span>SGST</span>
            <strong>{formatCurrency(sgst)}</strong>
          </div>

          <div className="result-total">
            <span>Total Amount</span>
            <strong>{formatCurrency(totalAmount)}</strong>
          </div>
        </div>

      </div>
    </section>
  );
}

export default GSTCalculatorForm;


