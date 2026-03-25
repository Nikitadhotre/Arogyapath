import React, { useState, useEffect } from "react";
import axios from "axios";

const AdminApproveAuthorities = () => {
  const [authorities, setAuthorities] = useState([]);

  useEffect(() => {
    const fetchAuthorities = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/authorities/pending"
        );
        setAuthorities(response.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchAuthorities();
  }, []);

  const handleApprove = async (id) => {
    try {
      await axios.post(`http://localhost:5000/api/authorities/approve/${id}`);
      alert("Authority approved successfully");
      setAuthorities(authorities.filter((authority) => authority._id !== id));
    } catch (error) {
      console.error(error);
      alert("Error approving authority");
    }
  };

  const handleReject = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/authorities/reject/${id}`);
      alert("Authority rejected");
      setAuthorities(authorities.filter((authority) => authority._id !== id));
    } catch (error) {
      console.error(error);
      alert("Error rejecting authority");
    }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold text-center my-6">
        Pending Authorities
      </h2>
      <table className="table-auto w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border border-gray-300 p-2">Name</th>
            <th className="border border-gray-300 p-2">Type</th>
            <th className="border border-gray-300 p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {authorities.map((authority) => (
            <tr key={authority._id}>
              <td className="border border-gray-300 p-2">{authority.name}</td>
              <td className="border border-gray-300 p-2">{authority.type}</td>
              <td className="border border-gray-300 p-2">
                <button
                  onClick={() => handleApprove(authority._id)}
                  className="px-4 py-2 bg-green-500 text-white rounded-md mr-2"
                >
                  Approve
                </button>
                <button
                  onClick={() => handleReject(authority._id)}
                  className="px-4 py-2 bg-red-500 text-white rounded-md"
                >
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminApproveAuthorities;
