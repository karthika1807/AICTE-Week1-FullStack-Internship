
function Button({ text, onClick, type = "submit" }) {
  return (
    <button
      className="custom-btn"
      type={type}
      onClick={onClick}
    >
      {text}
    </button>
  );
}

export default Button;
