import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState("");
  const [color, setColor] = useState("");

  const reset = () => {
    setHeight("");
    setWeight("");
    setResult("");
    setColor("");
  };

  const calculateBMI = () => {
    if (!height || !weight) {
      setResult("Please enter both height and weight");
      setColor("red");
      return;
    }

    if (height <= 0 || weight <= 0) {
      setResult("Height and Weight must be greater than 0");
      setColor("red");
      return;
    }

    if (height < 50 || height > 250) {
      setResult("Enter a valid height (50-250 cm)");
      setColor("red");
      return;
    }

    if (weight < 10 || weight > 400) {
      setResult("Enter a valid weight (10-400 kg)");
      setColor("red");
      return;
    }
    const heightInMeters = height / 100;

    const bmi = weight / (heightInMeters * heightInMeters);

    const finalBMI = bmi.toFixed(1);

    const minWeight = (18.5 * heightInMeters * heightInMeters).toFixed(1);

    const maxWeight = (24.9 * heightInMeters * heightInMeters).toFixed(1);

    let category = "";

    if (bmi < 18.5) {
      category = "Underweight";
      setColor("orange");
    } else if (bmi < 25) {
      category = "Normal Weight";
      setColor("limegreen");
    } else if (bmi < 30) {
      category = "Overweight";
      setColor("gold");
    } else {
      category = "Obesity";
      setColor("red");
    }

    setResult(
      `Your BMI is ${finalBMI}.
Category: ${category}.
Healthy Weight Range: ${minWeight} kg - ${maxWeight} kg`,
    );
  };
  return (
    <>
      <div className="container">
        <h1>BMI Calculator</h1>

        <label htmlFor="height">Height (cm) </label>
        <input
          type="number"
          id="height"
          placeholder="Example 170"
          min="50"
          max="250"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />

        <label htmlFor="weight">Weight (kg) </label>
        <input
          type="number"
          id="weight"
          placeholder="Example 70"
          min="10"
          max="400"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />

        <button onClick={calculateBMI}>Calculate</button>
        <button onClick={reset}>Reset</button>
        <div className="result" style={{ color }}>
          {" "}
          {result}
        </div>
      </div>
    </>
  );
}

export default App;
