import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SetPassword() {

  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:8000/set-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      credentials: "include",
      body: JSON.stringify({ password })
    });

    if (res.ok) {
      navigate("/info");
    }
  };

  return (
    <div>
      <h2>Set Your Password</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="password"
          placeholder="Enter password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">
          Save Password
        </button>
      </form>
    </div>
  );
}

export default SetPassword;