import { useState } from "react";
import type { NewScene } from "../types";

type SceneFormProps = {
  onSceneAdd: (newScene: NewScene) => void;
};

const SceneForm = ({ onSceneAdd }: SceneFormProps) => {
  const [sceneNumber, setSceneNumber] = useState("");
  const [sceneDescription, setSceneDescription] = useState("");
  const [sceneTime, setSceneTime] = useState("");

  const handleAddScene = () => {
    if (!sceneNumber.trim() || !sceneDescription.trim() || !sceneTime) return;

    onSceneAdd({
      number: sceneNumber,
      description: sceneDescription,
      time: sceneTime,
    });

    setSceneNumber("");
    setSceneDescription("");
    setSceneTime("");
  };

  return (
    <section className="card">
      <h2>Add scene</h2>

      <div className="form-grid">
        <label>
          Scene number
          <input
            type="text"
            value={sceneNumber}
            onChange={(event) => setSceneNumber(event.target.value)}
            placeholder="12"
          />
        </label>

        <label>
          Time
          <input
            type="time"
            value={sceneTime}
            onChange={(event) => setSceneTime(event.target.value)}
          />
        </label>

        <label className="full-width">
          Description
          <input
            type="text"
            value={sceneDescription}
            onChange={(event) => setSceneDescription(event.target.value)}
            placeholder="Hero enters the café"
          />
        </label>
      </div>

      <button type="button" className="add-button" onClick={handleAddScene}>
        Add scene
      </button>
    </section>
  );
};

export default SceneForm;