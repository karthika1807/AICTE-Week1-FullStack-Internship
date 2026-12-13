
import { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Card from "./Card";
import Button from "./Button";
import Form from "./Form";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);

  const addExpense = (expense) => {
    setExpenses([...expenses, { ...expense, id: Date.now() }]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  const total = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  return (
    <div>
      <Header />

      <section className="hero">
        <h1>Personal Expense Tracker</h1>
        <p>Track your spending. Manage your money wisely.</p>
      </section>

      <section className="summary">
        <h2>Total Expenses</h2>
        <h1>₹ {total.toFixed(2)}</h1>
        <p>{expenses.length} expenses recorded</p>
      </section>

      <section className="form-section">
        <h2>Add New Expense</h2>
        <Form onAdd={addExpense} />
      </section>

      <section className="components-section">
        <h2>Expense History</h2>

        <div className="card-container">
          {expenses.length === 0 ? (
            <p>No expenses yet. Add your first expense!</p>
          ) : (
            expenses.map((expense) => (
              <Card
                key={expense.id}
                expense={expense}
                onDelete={deleteExpense}
              />
            ))
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;
