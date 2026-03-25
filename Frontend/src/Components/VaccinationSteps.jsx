import React, { useState } from "react";

// Fix the SVG imports based on your setup:
import scheduleAppointmentIcon from "../assets/schedule-appoinment.png";
import getVaccinationIcon from "../assets/get-vaccination.png";
import childrenVaccinationIcon from "../assets/children-vaccination.svg?url";
import childrenDetailsIcon from "../assets/children-details.svg?url";

const stepsData = {
  "Pregnant Women": [
    {
      icon: scheduleAppointmentIcon,
      title: "Register",
      desc: "Register & Get Reminders",
      desc2:
        "Sign up on Arogyapath and receive reminders based on your age or pregnancy stage.",
    },
    {
      icon: getVaccinationIcon,
      title: "Vaccination",
      desc: "Get Vaccinated",
      desc2:
        "Visit your nearest vaccination center and get the scheduled vaccine dose.",
    },
    {
      icon: childrenVaccinationIcon,
      title: "Verified Certificate",
      desc: "Verify & Download Certificate",
      desc2:
        "Doctor verifies your vaccination. View and download your verified certificate anytime.",
    },
  ],
  Children: [
    {
      icon: childrenDetailsIcon,
      title: "Register",
      desc: "Register Your Child",
      desc2: "Add your child's profile to receive vaccine reminders.",
    },
    {
      icon: getVaccinationIcon,
      title: "Vaccination",
      desc: "Get Child Vaccinated",
      desc2: "Take your child to the nearest center on the due date.",
    },
    {
      icon: childrenDetailsIcon,
      title: "Verified Certificate",
      desc: "Verified by Pediatrician",
      desc2:
        "Doctor verifies doses taken and updates record. Certificate available.",
    },
  ],
};

const VaccinationSteps = () => {
  const [open, setOpen] = useState(null);

  const toggle = (category) => {
    setOpen(open === category ? null : category);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {Object.entries(stepsData).map(([category, steps]) => (
        <div key={category} className="mb-6 border rounded-lg shadow">
          <button
            onClick={() => toggle(category)}
            className="w-full text-left px-6 py-4 text-xl font-bold bg-blue-100 hover:bg-blue-200 transition rounded-t-lg"
          >
            {category}
          </button>

          {open === category && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6 bg-white rounded-b-lg">
              {steps.map(({ icon, title, desc, desc2 }, idx) => (
                <div
                  key={idx}
                  className="bg-gray-50 rounded-lg shadow p-4 flex flex-col items-center text-center hover:shadow-md"
                >
                  <img
                    src={icon}
                    alt={title}
                    className="w-16 h-16 mb-3 object-contain"
                  />
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="text-gray-700 font-medium">{desc}</p>
                  <p className="text-gray-500 text-sm">{desc2}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default VaccinationSteps;
