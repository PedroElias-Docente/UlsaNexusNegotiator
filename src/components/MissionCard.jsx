import { useState } from "react";
import MissionView from "./MissionView";

export default function MissionCard({ mission }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        className={`p-4 rounded-xl cursor-pointer transition ${
          mission.unlocked ? "bg-gray-800" : "bg-gray-700 opacity-50"
        }`}
        onClick={() => mission.unlocked && setOpen(true)}
      >
        <h2 className="text-lg">{mission.title}</h2>
        <p className="text-sm text-gray-300">{mission.theme}</p>
      </div>

      {open && (
        <MissionView mission={mission} close={() => setOpen(false)} />
      )}
    </>
  );
}