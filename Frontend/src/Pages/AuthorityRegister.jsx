import React, { useState } from "react";
import axios from "axios";

const AuthorityRegister = () => {
  const [authorityData, setAuthorityData] = useState({
    name: "",
    email: "",
    type: "",
    address: "",
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAuthorityData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/authorities/register",
        authorityData
      );
      alert("Authority registered successfully. Awaiting admin approval.");
    } catch (err) {
      console.error(err);
      alert("Error in registration");
    }
  };

  return (
    <div className="flex justify-center items-center bg-gray-100 py-6">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Register Authority
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700"
            >
              Authority Name
            </label>
            <input
              type="text"
              name="name"
              value={authorityData.name}
              onChange={handleChange}
              placeholder="Authority Name"
              className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-md"
              required
            />
          </div>

          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <input
              type="email"
              name="email"
              value={authorityData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-md"
              required
            />
          </div>

          <div className="mb-4">
            <label
              htmlFor="type"
              className="block text-sm font-medium text-gray-700"
            >
              Authority Type (Hospital, School, etc.)
            </label>
            <input
              type="text"
              name="type"
              value={authorityData.type}
              onChange={handleChange}
              placeholder="Authority Type"
              className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-md"
              required
            />
          </div>

          <div className="mb-4">
            <label
              htmlFor="address"
              className="block text-sm font-medium text-gray-700"
            >
              Address
            </label>
            <input
              type="text"
              name="address"
              value={authorityData.address}
              onChange={handleChange}
              placeholder="Address"
              className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-md"
              required
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-gray-700"
            >
              Phone Number
            </label>
            <input
              type="text"
              name="phone"
              value={authorityData.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-md"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthorityRegister;
