// 💪 Practice 1 — Workout Tracker
// Concepts: useState + events, updating objects in state

import { useState } from "react";

const initialExercises = [
  { id: 1, name: "Push Ups", sets: 3, done: false },
  { id: 2, name: "Squats", sets: 4, done: false },
  { id: 3, name: "Plank", sets: 3, done: false },
  { id: 4, name: "Lunges", sets: 3, done: false },
];

export default function WorkoutTracker() {

  // Step 1: Set up state with the initialExercises array


  // Step 2: Write a toggleDone function that takes an id
  // - Use map() to loop through exercises
  // - If the exercise id matches, return a new object with done flipped
  // - Otherwise return the exercise unchanged
  // Hint: { ...exercise, done: !exercise.done }


  // Step 3: Derive the count of completed exercises from state
  // Hint: exercises.filter(...)
  const completedCount = // your code here

  return (
    <div style={{ maxWidth: "480px", margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>💪 Today's Workout</h1>

      {/* Step 4: Display completedCount out of total exercises */}
      <p style={{ color: "#666" }}>Completed:  / </p>

      {/* Step 5: Show "🎉 Workout complete!" when all exercises are done */}


      {/* Step 6: Map over exercises and render each one */}
      {/* Each row should show: name, sets, and a Done/Undo button */}
      {/* Wire the button to toggleDone */}
      {/* Style the row differently when done — e.g. grey out the text */}


    </div>
  );
}

const btnStyle = {
  padding: "8px 16px",
  fontSize: "14px",
  borderRadius: "8px",
  border: "none",
  color: "white",
  cursor: "pointer",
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