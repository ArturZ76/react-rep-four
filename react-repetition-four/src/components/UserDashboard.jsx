import { useState } from "react";

export const UserDashboard = ({ isPremium }) => {
  const [credits, setCredits] = useState(100);
  if (!isPremium) {
    return (
      <div>
        <h3>Dashboard</h3>
        <div>Upgrade to premium to see credits</div>
      </div>
    );
  }

  return (
    <div>
      <h3>Dashboard</h3>
      <div>Credits {credits}</div>
      <button onClick={()=>setCredits(0)}>Spend all credits</button>
    </div>
  );
};
