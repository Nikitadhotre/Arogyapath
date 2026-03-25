import { useState } from "react";

const vaccinationData = [
  {
    ageGroup: "Infants",
    age: "At Birth",
    vaccine: "BCG, Hepatitis B",
    purpose: "Tuberculosis, Hepatitis B",
  },
  {
    ageGroup: "Infants",
    age: "6 Weeks",
    vaccine: "DTP, IPV, Hib, Rotavirus",
    purpose: "Diphtheria, Polio, etc.",
  },
  {
    ageGroup: "Infants",
    age: "10 Weeks",
    vaccine: "DTP, IPV, Hib, Rotavirus",
    purpose: "Same as above",
  },
  {
    ageGroup: "Infants",
    age: "14 Weeks",
    vaccine: "DTP, IPV, Hib, Rotavirus",
    purpose: "Same as above",
  },
  {
    ageGroup: "Children",
    age: "6 Months",
    vaccine: "Hepatitis B (Booster)",
    purpose: "Liver Protection",
  },
  {
    ageGroup: "Children",
    age: "9-12 Months",
    vaccine: "Measles, MMR",
    purpose: "Measles, Mumps, Rubella",
  },
  {
    ageGroup: "Children",
    age: "1-2 Years",
    vaccine: "Chickenpox, Hep A",
    purpose: "Varicella, Hepatitis A",
  },
  {
    ageGroup: "Adults",
    age: "18+ Years",
    vaccine: "Tdap Booster",
    purpose: "Tetanus, Diphtheria, Pertussis",
  },
  {
    ageGroup: "Pregnant Women",
    age: "During Pregnancy",
    vaccine: "Tdap, Influenza",
    purpose: "Protect mother and newborn from pertussis and flu",
  },
];

function VaccinationSchedule() {
  const [selectedAgeGroup, setSelectedAgeGroup] = useState("All");

  const filteredData =
    selectedAgeGroup === "All"
      ? vaccinationData
      : vaccinationData.filter((v) => v.ageGroup === selectedAgeGroup);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Section with faint blue background */}
      <div className="bg-blue-100 p-6 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-center mb-2 text-blue-800">
          Vaccination Schedule
        </h1>
        <p className="text-center text-gray-700">
          Stay on track with timely vaccinations — Arogyapath offers a complete
          schedule based on age and health guidelines.
        </p>
      </div>
      <div className="flex justify-center mt-4 mb-6">
        <img
          src="/src/assets/vaccine-week-banner-box.svg"
          alt="Vaccination Week Banner"
          className="w-210 h- object-contain"
        />
      </div>
      <label className="block font-semibold mb-2 text-gray-700 text-lg">
        Filter by Age Group:
      </label>
      <select
        className="border border-gray-300 rounded-md px-4 py-2 mb-6 w-full max-w-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        onChange={(e) => setSelectedAgeGroup(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Infants">Infants</option>
        <option value="Children">Children</option>
        <option value="Adults">Adults</option>
        <option value="Pregnant Women">Pregnant Women</option>
      </select>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg shadow-md">
          <thead>
            <tr className="bg-blue-600 text-white text-left">
              <th className="py-3 px-6 uppercase font-semibold text-sm border-r border-blue-400">Age</th>
              <th className="py-3 px-6 uppercase font-semibold text-sm border-r border-blue-400">Vaccine</th>
              <th className="py-3 px-6 uppercase font-semibold text-sm">Purpose</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((entry, index) => (
              <tr
                key={index}
                className={`border-b border-gray-200 hover:bg-blue-50 ${
                  index % 2 === 0 ? "bg-gray-50" : "bg-white"
                }`}
              >
                <td className="py-3 px-6 border-r border-gray-300">{entry.age}</td>
                <td className="py-3 px-6 border-r border-gray-300">{entry.vaccine}</td>
                <td className="py-3 px-6">{entry.purpose}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default VaccinationSchedule;
