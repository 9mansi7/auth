import { useState, useEffect } from "react";

function InfoPage() {

  const [form, setForm] = useState({
    name: "",
    age: "",
    phone: "",
    address: ""
  });

  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const fetchData = async () => {
    const res = await fetch("http://localhost:8000/info", {
      credentials: "include"
    });

    const result = await res.json();
    setData(result);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {

      await fetch(`http://localhost:8000/info/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form)
      });

    } else {

      await fetch("http://localhost:8000/info", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form)
      });

    }

    setForm({name:"", age: "", phone: "", address: "" });
    setEditId(null);
    fetchData();
  };

  const handleEdit = (item) => {
    setForm(item);
    setEditId(item._id);
  };

  const handleDelete = async (id) => {

    await fetch(`http://localhost:8000/info/${id}`, {
      method: "DELETE",
      credentials: "include"
    });

    fetchData();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">

        <h2 className="text-3xl font-bold text-center mb-6 text-blue-600">
          User Information
        </h2>

        {/* FORM */}

        <form onSubmit={handleSubmit} className="grid grid-cols-4 gap-4 mb-8">
          <input
            name="name"
            placeholder="NAME"
            value={form.name}
            onChange={handleChange}
            className="p-3 border rounded-md outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="age"
            placeholder="Age"
            value={form.age}
            onChange={handleChange}
            className="p-3 border rounded-md outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
            className="p-3 border rounded-md outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
            className="p-3 border rounded-md outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            type="submit"
            className="col-span-4 bg-blue-500 text-white py-3 rounded-md hover:bg-blue-600 transition"
          >
            {editId ? "Update Information" : "Save Information"}
          </button>

        </form>

        {/* TABLE */}

        <h3 className="text-xl font-semibold mb-4 text-gray-700">
          Your Data
        </h3>

        <div className="overflow-x-auto">

          <table className="w-full border border-gray-200">

            <thead className="bg-blue-500 text-white">

              <tr>
                <th className="p-3">NAME</th>
                <th className="p-3">Age</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Address</th>
                <th className="p-3">Action</th>
              </tr>

            </thead>

            <tbody>

              {data.map((item) => (
                <tr key={item._id} className="text-center border-t">
                  <td className="p-3">{item.name}</td>
                  <td className="p-3">{item.age}</td>
                  <td className="p-3">{item.phone}</td>
                  <td className="p-3">{item.address}</td>

                  <td className="p-3 flex justify-center gap-3">

                    <button
                      onClick={() => handleEdit(item)}
                      className="bg-yellow-400 px-4 py-1 rounded hover:bg-yellow-500"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(item._id)}
                      className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default InfoPage;