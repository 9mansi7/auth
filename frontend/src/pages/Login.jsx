import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:8000/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      credentials: "include",
      body: JSON.stringify(form)
    });

    const data = await res.json();

    if (res.ok) {
      navigate("/info");
    } else {
      alert(data.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <div className="flex justify-between items-center px-10 py-4 bg-blue-600 text-white">
        <h1 className="text-xl font-semibold">BOOK</h1>
        <button className="text-white">Home</button>
      </div>

      {/* Main Container */}
      <div className="flex h-[90vh]">

        {/* Left Section */}
        <div className="w-1/2 bg-blue-500 flex flex-col justify-center items-center text-white rounded-r-[200px]">

          <h2 className="text-3xl font-semibold mb-4">New here ?</h2>

          <p className="mb-6 text-center">
            Then Sign Up and Start Ordering!
          </p>

          <button
            onClick={() => navigate("/signup")}
            className="border border-white px-8 py-2 rounded-full hover:bg-white hover:text-blue-500 transition"
          >
            SIGN UP
          </button>

        </div>

        {/* Right Section */}
        <form onSubmit={handleLogin} className="w-1/2 flex flex-col justify-center items-center">

          <h2 className="text-3xl mb-8 text-gray-700">Sign in</h2>

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-80 mb-4 p-3 rounded-full bg-gray-200 outline-none"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-80 mb-6 p-3 rounded-full bg-gray-200 outline-none"
            onChange={handleChange}
          />

          <button className="bg-blue-500 text-white px-10 py-2 rounded-full hover:bg-blue-600">
            LOGIN
          </button>

          <p className="mt-4 text-blue-500 cursor-pointer">
            Forgot Password?
          </p>

        </form>

      </div>

      </div>
  );
}

export default Login;