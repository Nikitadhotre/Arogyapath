import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const DoctorProfileEdit = () => {
  const [doctor, setDoctor] = useState({
    name: "",
    phone: "",
    certificate: null,
    profilePhoto: null,
    education: "",
    highestQualification: "",
    yearsOfExperience: "",
    specialization: "",
    medicalLicenseNumber: "",
    gender: "",
    dateOfBirth: "",
  });
  const [previewUrl, setPreviewUrl] = useState(null);
  const [profilePhotoPreviewUrl, setProfilePhotoPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDoctorProfile = async () => {
      const token = localStorage.getItem("doctorToken");
      if (!token) {
        navigate("/doctor/login");
        return;
      }
      try {
        const response = await fetch(
          "http://localhost:8000/api/v1/doctors/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const data = await response.json();
        if (response.ok) {
          setDoctor({
            name: data.name || "",
            phone: data.phone || "",
            type: data.type || "",
            certificate: null,
            certificateUrl: data.certificate || null,
            education: data.education || "",
            highestQualification: data.highestQualification || "",
            yearsOfExperience: data.yearsOfExperience || "",
            specialization: data.specialization || "",
            medicalLicenseNumber: data.medicalLicenseNumber || "",
            gender: data.gender || "",
            dateOfBirth: data.dateOfBirth || "",
            profilePhoto: null,
            profilePhotoUrl: data.profilePhoto || null,
          });
          setPreviewUrl(data.certificate || null);
          setProfilePhotoPreviewUrl(data.profilePhoto || null);
        } else {
          alert("Failed to load profile");
        }
      } catch (error) {
        alert("Error loading profile");
      } finally {
        setLoading(false);
      }
    };
    fetchDoctorProfile();
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDoctor((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setDoctor((prev) => ({ ...prev, certificate: file }));
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      setPreviewUrl(null);
    }
  };

  const handleProfilePhotoChange = (e) => {
    const file = e.target.files[0];
    setDoctor((prev) => ({ ...prev, profilePhoto: file }));
    if (file) {
      setProfilePhotoPreviewUrl(URL.createObjectURL(file));
    } else {
      setProfilePhotoPreviewUrl(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("doctorToken");
    if (!token) {
      navigate("/doctor/login");
      return;
    }
    const formData = new FormData();
    formData.append("name", doctor.name);
    formData.append("phone", doctor.phone);
    formData.append("type", doctor.type);
    formData.append("education", doctor.education);
    formData.append("highestQualification", doctor.highestQualification);
    formData.append("yearsOfExperience", doctor.yearsOfExperience);
    formData.append("specialization", doctor.specialization);
    formData.append("medicalLicenseNumber", doctor.medicalLicenseNumber);
    formData.append("gender", doctor.gender);
    formData.append("dateOfBirth", doctor.dateOfBirth);
    if (doctor.certificate) {
      formData.append("certificate", doctor.certificate);
    }
    if (doctor.profilePhoto) {
      formData.append("profilePhoto", doctor.profilePhoto);
    }

    try {
      const response = await fetch(
        "http://localhost:8000/api/v1/doctors/profile",
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );
      const data = await response.json();
      if (response.ok) {
        alert("Profile updated successfully");
        navigate("/doctor/profile");
      } else {
        alert(data.message || "Failed to update profile");
      }
    } catch (error) {
      alert("Error updating profile");
    }
  };

  if (loading) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-8 bg-white rounded shadow mt-8">
      <h2 className="text-2xl font-bold mb-6">Edit Doctor Profile</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div>
          <h3 className="text-xl font-semibold mb-4 bg-gray-200 p-2 rounded">
            Basic Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col">
              <label className="block mb-1 font-semibold">Profile Photo</label>
              <div className="flex items-center space-x-4">
                <label
                  htmlFor="profilePhotoInput"
                  className="inline-block bg-blue-600 text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-700 transition"
                >
                  Choose File
                </label>
                <input
                  id="profilePhotoInput"
                  type="file"
                  accept=".jpg,.jpeg,.png"
                  onChange={handleProfilePhotoChange}
                  className="hidden"
                />
                <span className="ml-2 text-gray-700">
                  {doctor.profilePhoto
                    ? doctor.profilePhoto.name
                    : "No file chosen"}
                </span>
                {profilePhotoPreviewUrl && (
                  <img
                    src={profilePhotoPreviewUrl}
                    alt="Profile Preview"
                    className="mt-2 max-w-xs border rounded"
                  />
                )}
              </div>
              <p className="text-sm text-gray-500 mt-1">
                Update or change your profile photo
              </p>
            </div>
            <div></div>
            <div className="flex flex-col">
              <label className="block mb-1 font-semibold">Name</label>
              <input
                type="text"
                name="name"
                value={doctor.name}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>
            <div className="flex flex-col">
              <label className="block mb-1 font-semibold">Phone</label>
              <input
                type="text"
                name="phone"
                value={doctor.phone}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>
            <div className="flex flex-col">
              <label className="block mb-1 font-semibold">Gender</label>
              <select
                name="gender"
                value={doctor.gender}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-2"
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>
            <div className="flex flex-col">
              <label className="block mb-1 font-semibold">Date of Birth</label>
              <input
                type="date"
                name="dateOfBirth"
                value={doctor.dateOfBirth}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>
          </div>
        </div>

        {/* Professional Details */}
        <div>
          <h3 className="text-xl font-semibold mb-4 bg-gray-200 p-2 rounded">
            Professional Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-1 font-semibold">Type of Doctor</label>
              <select
                name="type"
                value={doctor.type}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-2"
              >
                <option value="">Select doctor type</option>
                <option value="Vaccination Specialist">
                  Vaccination Specialist
                </option>
                <option value="General Practitioner">
                  General Practitioner
                </option>
                <option value="Dermatologist">Dermatologist</option>
                <option value="Pediatrician">Pediatrician</option>
                <option value="Cardiologist">Cardiologist</option>
              </select>
            </div>
            <div>
              <label className="block mb-1 font-semibold">Specialization</label>
              <input
                type="text"
                name="specialization"
                value={doctor.specialization}
                onChange={handleChange}
                placeholder="e.g. Pediatrics, Cardiology"
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block mb-1 font-semibold">Years of Experience</label>
              <input
                type="number"
                name="yearsOfExperience"
                value={doctor.yearsOfExperience}
                onChange={handleChange}
                min="0"
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block mb-1 font-semibold">Medical License Number</label>
              <input
                type="text"
                name="medicalLicenseNumber"
                value={doctor.medicalLicenseNumber}
                onChange={handleChange}
                placeholder="Medical License Number"
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>
          </div>
        </div>

        {/* Education & Certification */}
        <div>
          <h3 className="text-xl font-semibold mb-4 bg-gray-200 p-2 rounded">
            Education & Certification
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-1 font-semibold">
                Highest Qualification
              </label>
              <select
                name="highestQualification"
                value={doctor.highestQualification}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-2"
              >
                <option value="">Select highest qualification</option>
                <option value="MBBS">MBBS</option>
                <option value="MD">MD</option>
                <option value="MS">MS</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
        </div>

        {/* Certificate */}
        <div>
          <h3 className="text-xl font-semibold mb-4 bg-gray-200 p-2 rounded">
          Certificate
          </h3>
          <div>
            <label
              htmlFor="certificateInput"
              className="inline-block bg-blue-600 text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-700 transition"
            >
              Choose File
            </label>
            <input
              id="certificateInput"
              type="file"
              accept=".jpg,.jpeg,.png,.pdf"
              onChange={handleFileChange}
              className="hidden"
            />
            {previewUrl && (
              <div className="mt-2">
                <img
                  src={previewUrl}
                  alt="Certificate Preview"
                  className="max-w-xs border rounded"
                />
              </div>
            )}
          </div>
        </div>
        <div className="flex justify-center mt-6">
          <button
            type="submit"
            className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition shadow-lg text-lg font-semibold"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default DoctorProfileEdit;
