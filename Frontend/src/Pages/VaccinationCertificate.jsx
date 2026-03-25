import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const VaccinationCertificate = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const certificateRef = useRef();

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const token = localStorage.getItem("token") || localStorage.getItem("userToken");
        if (!token) {
          navigate("/login");
          return;
        }
        const response = await fetch("http://localhost:8000/api/v1/users/profile", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        if (response.ok) {
          const data = await response.json();
          setUser(data);
        } else {
          navigate("/login");
        }
      } catch (error) {
        navigate("/login");
      }
    };

    fetchUserProfile();
  }, [navigate]);

  const calculateAge = (dob) => {
    if (!dob) return "N/A";
    const birthDate = new Date(dob);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    if (years < 0) {
      return "N/A";
    }

    return `${years} years, ${months} months, ${days} days`;
  };

  const handleDownloadPdf = () => {
    const input = certificateRef.current;
    if (!input) {
      console.error("Certificate ref is null");
      return;
    }
    html2canvas(input, { scale: 2 })
      .then((canvas) => {
        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF({
          orientation: "portrait",
          unit: "pt",
          format: [canvas.width, canvas.height],
        });
        pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
        pdf.save("Aarogyapath_Vaccination_Certificate.pdf");
      })
      .catch((error) => {
        console.error("Error generating PDF:", error);
      });
  };

  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <p className="text-gray-600 text-lg font-semibold">Loading certificate...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8 bg-gray-100 flex flex-col items-center">
      <div
        ref={certificateRef}
        className="bg-white border-4 border-blue-700 p-8 max-w-3xl w-full"
        style={{ fontFamily: "Arial, sans-serif" }}
      >
        <div className="text-center mb-6">
          <img
            src="/src/assets/arogyapath-logo.png"
            alt="Aarogyapath Logo"
            className="mx-auto mb-2"
            style={{ maxWidth: "120px" }}
          />
          <h1 className="text-3xl font-bold text-blue-900 mb-1">AAROGYAPATH</h1>
          <h2 className="text-2xl font-semibold text-blue-900 mb-2">VACCINATION CERTIFICATE</h2>
          <p className="text-sm text-gray-700">
            Issued by Aarogyapath – A Trusted National Healthcare Supply Chain Platform
          </p>
        </div>

        <div className="mb-6 text-lg">
          <p>
            <strong>Full Name:</strong> {user.fullname}
          </p>
          <p>
            <strong>Age / Gender:</strong> {calculateAge(user.dob)} / {user.gender || "N/A"}
          </p>
          <p>
            <strong>Aadhaar / User ID:</strong> {user._id}
          </p>
          <p className="flex justify-between">
            <span>
              <strong>Date of Issue:</strong> {new Date().toLocaleDateString()}
            </span>
            <span>
              <strong>Location / Centre:</strong> {user.location || "N/A"}
            </span>
          </p>
        </div>

        <table className="w-full border border-gray-400 text-center mb-6">
          <thead className="bg-blue-200">
            <tr>
              <th className="border border-gray-400 px-2 py-1">Vaccine Name</th>
              <th className="border border-gray-400 px-2 py-1">Dose Number</th>
              <th className="border border-gray-400 px-2 py-1">Date of Administration / Artere Name</th>
              <th className="border border-gray-400 px-2 py-1">Status</th>
            </tr>
          </thead>
          <tbody>
            {user.vaccinations && user.vaccinations.length > 0 ? (
              user.vaccinations.map((vaccine, index) => (
                <tr key={index}>
                  <td className="border border-gray-400 px-2 py-1">{vaccine.vaccine}</td>
                  <td className="border border-gray-400 px-2 py-1">{vaccine.doseNumber || "N/A"}</td>
                  <td className="border border-gray-400 px-2 py-1">{vaccine.dateOfAdministration || "N/A"}</td>
                  <td className="border border-gray-400 px-2 py-1">
                    {vaccine.isCompleted ? "✔️" : "❌"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="border border-gray-400 px-2 py-1">
                  No vaccination records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="flex justify-between items-center">
          <div>
            <img
                        src={user.qrCodeDataUrl}
                        alt="User Profile QR Code"
                        className="w-40 h-40 mx-auto mb-4"
            />
            <p className="text-xs text-gray-600 mt-1">Authorized Signatory (Doctor/Centre)</p>
          </div>
          <div className="border border-gray-400 rounded-full w-24 h-24 flex items-center justify-center">
            <p className="text-sm text-gray-600">Seal / Stamp</p>
          </div>
        </div>

        <p className="text-xs text-center text-gray-600 mt-6">
          This certificate is issued as part of the Aarogyapath initiative under the Ministry of Health & Family Welfare, Government of India. All vaccination details are verified and recorded in the national healthcare database.
        </p>
      </div>

      <button
        onClick={handleDownloadPdf}
        className="mt-6 px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        Download as PDF
      </button>
    </div>
  );
};

export default VaccinationCertificate;
