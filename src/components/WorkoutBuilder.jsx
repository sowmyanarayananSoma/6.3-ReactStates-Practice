// 💪 Practice 2 — Workout Builder
// Concepts: controlled input, updating arrays, updating objects — combined
// ⚠️ This component will crash until you complete the steps below.
// That's intentional — follow the steps to fix it!

import { useState } from "react";

// This time you're building the whole workout from scratch.
// You can add exercises, mark them done, and remove them.

export default function WorkoutBuilder() {

  // Step 1: Set up state for the exercises list, starting as an empty array


  // Step 2: Set up state for the input field, starting as an empty string


  // Step 3: Write addExercise
  // - Only add if input is not empty
  // - Each exercise needs: id, name, done
  // - Use Date.now() for a unique id
  // - Clear the input after adding
  // Hint: [...exercises, { id: Date.now(), name: input, done: false }]
  function addExercise() {

  }

  // Step 4: Write removeExercise — remove by id using filter()
  function removeExercise(id) {

  }

  // Step 5: Write toggleDone — flip the done property on one exercise using map()
  function toggleDone(id) {

  }

  return (
    <div style={{ maxWidth: "480px", margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>💪 Workout Builder</h1>

      {/* Step 6: Wire up the input — value and onChange */}
      {/* Step 7: Disable the Add button when input is empty */}
      {/* Step 8: Wire the Add button to addExercise */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "24px" }}>
        <input
          value={null}
          onChange={null}
          placeholder="e.g. Push Ups"
          style={inputStyle}
        />
        <button
          onClick={null}
          disabled={null}
          style={{
            ...btnStyle,
            backgroundColor: input === "" ? "#ccc" : "#4a90d9",
            cursor: input === "" ? "not-allowed" : "pointer",
          }}
        >
          Add +
        </button>
      </div>

      {/* Step 9: Show "No exercises yet!" when the list is empty */}


      {/* Step 10: Map over exercises — show name, a Done/Undo button, and a Remove button */}
      {/* Wire Done/Undo to toggleDone and Remove to removeExercise */}


    </div>
  );
}

const inputStyle = {
  flex: 1,
  padding: "10px",
  fontSize: "14px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  outline: "none",
};

const rowStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "12px 16px",
  marginBottom: "10px",
  borderRadius: "10px",
  border: "1px solid #ddd",
};

const btnStyle = {
  padding: "8px 16px",
  fontSize: "14px",
  borderRadius: "8px",
  border: "none",
  color: "white",
  cursor: "pointer",
};
