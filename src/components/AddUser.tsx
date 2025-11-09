import { useState } from "react";

export const AddUser = ({ onAdd }: { onAdd: (name: string) => void }) => {
  const [name, setName] = useState("");

  return (
    <div>
      <input
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button
        onClick={() => {
          onAdd(name);
          setName("");
        }}
      >
        Add
      </button>
    </div>
  );
};
