import React from "react";

const Button = ({ text, onClick, type = "button" }) => {
  return (
    <button style={styles.btn} onClick={onClick} type={type}>
      {text}
    </button>
  );
};

const styles = {
  btn: {
    padding: "10px 15px",
    backgroundColor: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    margin: "5px",
  },
};

export default Button;