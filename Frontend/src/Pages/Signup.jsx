import { useState } from "react";
import { Mail, Lock, User, Calendar, Phone } from "lucide-react";
import axios from "axios"; 
import {  useNavigate } from "react-router-dom";
function Signup() {
  const [form, setForm] = useState({
    fullname: "",
    email: "",
    password: "",
    phone: "",
    dob: "",
    userType: "",
  });
  const [loading, setLoading] = useState(false); 
  const [error, setError] = useState(""); 
  const [success, setSuccess] = useState(""); 
    const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(""); 
    setSuccess(""); 

    try {

      const response = await axios.post(
        "http://localhost:8000/api/v1/users/signup",
        form
      );

      if (response.data.success) {
        setSuccess("Account created successfully!");
        navigate('/login');
      }
    } catch (error) {
      setError(error.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false); 
    }
  };

  return (
    <div className="w-full flex items-center justify-center px-4">
      <div className="w-full max-w-6xl bg-white-50 shadow-2xl rounded-3xl flex flex-col md:flex-row overflow-hidden">
        {/* Left Side - Branding */}
        <div className="hidden md:flex w-full md:w-1/2 bg-[rgba(5,44,69,1)] text-white flex-col justify-start items-center p-10">
          <h3 className="text-4xl font-bold mb-6">Arogyapath</h3>
          <p className="text-lg max-w-md leading-relaxed">
            Your trusted health companion. Manage vaccinations, get timely
            reminders, and take charge of your well-being.
          </p>
          <img
            src="/src/assets/group.png"
            alt="Group"
            className="mt-6 w-80 h-auto object-contain"
          />
        </div>

        {/* Right Side - Form */}
        <div className="w-full md:w-1/2 flex flex-col justify-center items-center border-2 border-[rgba(5,44,69,1)] rounded-none md:rounded-r-3xl px-6 py-8">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-bold text-blue-700 mb-6 flex justify-center items-center">
              Sign Up
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <User className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  name="fullname"
                  placeholder="Full Name"
                  value={form.fullname}
                  onChange={handleChange}
                  className="pl-10 p-3 w-full border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400"
                  required
                />
              </div>

              <div className="relative">
                <Mail className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={handleChange}
                  className="pl-10 p-3 w-full border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400"
                  required
                />
              </div>

              <div className="relative">
                <Phone className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={handleChange}
                  className="pl-10 p-3 w-full border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400"
                  required
                />
              </div>

              <div className="relative">
                <Calendar className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="date"
                  name="dob"
                  value={form.dob}
                  onChange={handleChange}
                  className="pl-10 p-3 w-full border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400"
                  required
                />
              </div>

              <div>
                <select
                  name="userType"
                  value={form.userType}
                  onChange={handleChange}
                  className="p-3 w-full border border-gray-300 rounded-xl text-gray-600 focus:ring-2 focus:ring-blue-400"
                  required
                >
                  <option value="">Select User Type</option>

                  <option value="pregnant women">Pregnant Woman</option>
                  <option value="children">Children</option>
                </select>
              </div>

              <div className="relative">
                <Lock className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={form.password}
                  onChange={handleChange}
                  className="pl-10 p-3 w-full border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400"
                  required
                />
              </div>

              {error && <p className="text-red-500">{error}</p>}
              {success && <p className="text-green-500">{success}</p>}

              <button
                type="submit"
                disabled={loading} // Disable button while loading
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl text-lg font-medium transition"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
