import React from 'react'
import {useState} from 'react'
import './App.css'

function App() {
  // store list of trasactions made
  const [transactions, setTransactions] = useState([]);
  // store the input form data
  const [inputPayer, setInputPayer] = useState("");
  const [inputReceiver, setInputReceiver] = useState("");
  const [inputAmount, setInputAmount] = useState("");
  // store the final simplified debst (which we got from DSA Logic)
  const [simplifiedDebts, setsimplifiedDebts] = useState("");

  // function will go here...
  // DSA LOGIC (GREEDY ALGO) - The Brain
  const simplifyDebts = () => {
    // 1. calc net bal for everyone
    let balanceMap = {};
    transactions.forEach((t) => {
      // payer loses money (-)
      balanceMap[t.payer] = (balanceMap[t.payer] || 0) - parseInt(t.amount);
      // payer gains money (+)
      balanceMap[t.receiver] = (balanceMap[t.receiver] || 0) + parseInt(t.amount);
    });
    // 2. separate into givers and receivers
    let givers = [];
    let receivers = [];

    for (let person in balanceMap) {
      if (balanceMap[person] < 0) {
        givers.push({name : person, amount: -balanceMap[person]});
      }
      else if (balanceMap[person] > 0) {
        receivers.push({name:person, amount: balanceMap[person]});
      }
    }
    // 3. Greedy Matching
    let results = [];

    while (givers.length > 0 && receivers.length > 0) {
      
      givers.sort((a, b) => a.amount - b.amount);
      receivers.sort((a, b) => a.amount - b.amount);

      let giver = givers.pop();
      let receiver = receivers.pop();

      let amountTransferred = Math.min(giver.amount, receiver.amount);

      results.push(`${giver.name} pays ${receiver.name} ₹${amountTransferred}`);

      giver.amount -= amountTransferred;
      receiver.amount -= amountTransferred;

      if (giver.amount > 0) givers.push(giver);
      if (receiver.amount > 0) receivers.push(receiver);
    }
    // update the state to show results on screen
    setsimplifiedDebts(results);
  };

  // Helper function to handle the add transaction button
  const addTransaction = () => {
    if (!inputPayer || !inputReceiver || !inputAmount) {
      alert("Please fill all the fields");
      return;
    }

    const newTransaction = {
      payer: inputPayer,
      receiver: inputReceiver,
      amount: inputAmount
    };

    setTransactions([...transactions, newTransaction]);
    // clear input fields
    setInputPayer("");
    setInputReceiver("");
    setInputAmount("");
  };


  return (
    <div className="container">
      <h1>Smart Debt Simplifier</h1>
      
      {/* SECTION 1: INPUT FORM */}
      <div className="card">
        <h3>Add a Transaction</h3>
        <div className="input-group">
          <input 
            placeholder="Payer (e.g. Maratib)" 
            value={inputPayer}
            onChange={(e) => setInputPayer(e.target.value)}
          />
          <span> pays </span>
          <input 
            placeholder="Receiver (e.g. Muyeed)" 
            value={inputReceiver}
            onChange={(e) => setInputReceiver(e.target.value)}
          />
          <input 
            type="number"
            placeholder="Amount" 
            value={inputAmount}
            onChange={(e) => setInputAmount(e.target.value)}
          />
          <button onClick={addTransaction}>Add</button>
        </div>
      </div>

      {/* SECTION 2: TRANSACTION LIST */}
      <div className="card">
        <h3>All Transactions</h3>
        <ul>
          {transactions.map((t, index) => (
            <li key={index}>
              {t.payer} pays {t.receiver} <strong>₹{t.amount}</strong>
            </li>
          ))}
        </ul>
      </div>

      {/* SECTION 3: THE MAGIC BUTTON */}
      <button className="magic-btn" onClick={simplifyDebts}>
        Simplify Debts (Run Algorithm)
      </button>

      {/* SECTION 4: FINAL RESULTS */}
      <div className="card result-card">
        <h3>Final Settlements</h3>
        {simplifiedDebts.length === 0 ? (
          <p>No settlements yet.</p>
        ) : (
          <ul>
            {simplifiedDebts.map((res, index) => (
              <li key={index} className="result-item">{res}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );

}

export default App;