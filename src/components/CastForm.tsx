import { useState } from "react";
import type { NewCastMember } from "../types";

type CastFormProps = {
  onCastMemberAdd: (newCastMember: NewCastMember) => void;
};

const CastForm = ({ onCastMemberAdd }: CastFormProps) => {
  const [name, setName] = useState("");
  const [character, setCharacter] = useState("");
  const [time, setTime] = useState("");

  const handleAddCastMember = () => {
    if (!name.trim() || !character.trim() || !time) return;

    onCastMemberAdd({
      name: name.trim(),
      character: character.trim(),
      time,
    });

    setName("");
    setCharacter("");
    setTime("");
  };

  return (
    <section className="card">
      <h2>Add cast member</h2>

      <div className="form-grid">
        <label>
          Actor name
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Meera Nair"
          />
        </label>

        <label>
          Call time
          <input
            type="time"
            value={time}
            onChange={(event) => setTime(event.target.value)}
          />
        </label>

        <label className="full-width">
          Character
          <input
            type="text"
            value={character}
            onChange={(event) => setCharacter(event.target.value)}
            placeholder="Anu"
          />
        </label>
      </div>

      <button
        type="button"
        className="add-button"
        onClick={handleAddCastMember}
      >
        Add cast member
      </button>
    </section>
  );
};

export default CastForm;