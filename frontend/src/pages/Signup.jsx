import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaFacebookF, FaGooglePlusG, FaLinkedinIn } from "react-icons/fa";

function Signup() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleGoogleLogin = () => {
  window.location.href = "http://localhost:8000/auth/google";
};
  const handleSubmit = async (e) => {
    e.preventDefault();

    

    try {

      const response = await fetch("http://localhost:8000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      if (response.ok) {
        navigate("/");   // go to login page
      }

    } catch (error) {
      console.log("Signup error:", error);
    }

  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-300">

      <div className="flex w-[900px] bg-white rounded-lg shadow-lg overflow-hidden">

        {/* LEFT PANEL */}

        <div className="w-1/2 bg-gradient-to-r from-blue-500 to-blue-700 text-white flex flex-col justify-center items-center p-10 text-center">

          <h2 className="text-3xl font-semibold mb-4">
            Come join us!
          </h2>

          <p className="text-sm mb-8 leading-relaxed">
            Create an account to access exclusive offers,
            rewards and discounts.
          </p>

          <button
            onClick={() => navigate("/")}
            className="bg-blue-600 px-6 py-2 rounded-full hover:bg-blue-700 transition"
          >
            Already have an account? Login
          </button>

        </div>


        {/* RIGHT PANEL */}

        <div className="w-1/2 p-10">

          <h2 className="text-3xl font-bold mb-6 text-center">
            Signup
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              type="text"
              name="name"
              placeholder="Name"
              onChange={handleChange}
              className="w-full p-3 bg-gray-100 rounded-md outline-none"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              className="w-full p-3 bg-gray-100 rounded-md outline-none"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              className="w-full p-3 bg-gray-100 rounded-md outline-none"
            />

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700"
            >
              Signup
            </button>

          </form>


          <p className="text-center mt-6 text-gray-500">
            or signup with
          </p>


          <div className="flex justify-center gap-4 mt-4">

            <div className="bg-blue-600 text-white p-3 rounded-full cursor-pointer">
              <FaFacebookF />
            </div>

            <div onClick = {handleGoogleLogin}
            className="bg-red-500 text-white p-3 rounded-full cursor-pointer">
              <FaGooglePlusG />
            </div>

            <div className="bg-blue-800 text-white p-3 rounded-full cursor-pointer">
              <FaLinkedinIn />
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Signup;