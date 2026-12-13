
import Button from "./Button";

function Card({ expense, onDelete }) {
  return (
    <div className="card">
      <h3>{expense.name}</h3>
      <p>Category: {expense.category}</p>
      <h2>₹ {Number(expense.amount).toFixed(2)}</h2>

      <Button
        text="Delete"
        onClick={() => onDelete(expense.id)}
      />
    </div>
  );
}

export default Card;
