import { useState } from "react";

export default function App() {
  const [selected, setSelected] = useState(null);
  const [savedMessage, setSavedMessage] = useState("");

  const question = "Should i be ";
  const options = ["Selfish", "Selfless"];

  const saveAnswer = async (option) => {
    setSelected(option);

    try {
      const res = await fetch("http://localhost:3001/api/answer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: question,
          selectedOption: option,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setSavedMessage("Done ✔️ ");
      } else {
        setSavedMessage("Something is wrong, so relax a bit, someone will look into it ❌");
      }
    } catch (err) {
      console.error(err);
      setSavedMessage("Error saving ❌");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>{question}</h2>

      {options.map((option) => (
        <button
          key={option}
          onClick={() => saveAnswer(option)}
          style={{
            marginRight: "10px",
            padding: "10px 20px",
            cursor: "pointer",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#f9f9f9",
          }}
        >
          {option}
        </button>
      ))}

      {selected && (
        <p style={{ marginTop: "20px" }}>
          You selected: <b>{selected}</b>
        </p>
      )}

      {savedMessage && (
        <p style={{ marginTop: "10px", color: "green" }}>{savedMessage}</p>
      )}
    </div>
  );
}
