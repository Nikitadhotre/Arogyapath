import React from "react";

const schemes = [
  {
    name: "Ayushman Bharat Yojana",
    description:
      "A health insurance scheme providing free treatment up to ₹5 lakh per family per year.",
    eligibility: "Low-income families as per SECC database.",
    benefits:
      "Covers hospitalization costs, pre & post-hospitalization expenses, and more.",
    link: "https://pmjay.gov.in/",
  },
  {
    name: "Pradhan Mantri Matru Vandana Yojana",
    description:
      "A maternity benefit program for pregnant women and lactating mothers.",
    eligibility: "First-time mothers from economically weaker sections.",
    benefits: "₹5000 assistance for mother’s health and nutrition.",
    link: "https://wcd.nic.in/schemes/pradhan-mantri-matru-vandana-yojana",
  },
  {
    name: "Mission Indradhanush",
    description:
      "A vaccination program to immunize children and pregnant women against serious diseases.",
    eligibility: "Children under 2 years & pregnant women.",
    benefits: "Free vaccinations against 12 life-threatening diseases.",
    link: "https://nhm.gov.in/",
  },
    {
      name: "Ayushman Bharat Digital Mission",
      description:
        "An initiative to create a digital health ecosystem by providing digital health IDs to citizens.",
      eligibility: "All citizens of India.",
      benefits:
        "Easy access to health records, seamless sharing of data with healthcare providers.",
      link: "https://abdm.gov.in/",
    },
    {
      name: "Pradhan Mantri Bharatiya Janaushadhi Pariyojana",
      description:
        "A scheme to provide quality medicines at affordable prices through special outlets.",
      eligibility: "Open to all citizens; especially beneficial for low-income groups.",
      benefits:
        "Up to 50-90% savings on branded medicines.",
      link: "https://janaushadhi.gov.in/",
    },
    {
      name: "Central Government Health Scheme (CGHS)",
      description:
        "Comprehensive healthcare for central government employees, pensioners, and their dependents.",
      eligibility: "Central govt. employees, pensioners, and eligible family members.",
      benefits:
        "Outpatient care, specialist consultation, hospitalization, and medicine reimbursement.",
      link: "https://cghs.gov.in/",
    },
    {
      name: "Anemia Mukt Bharat",
      description:
        "A national campaign to reduce anemia prevalence across vulnerable groups.",
      eligibility: "Children, adolescents, pregnant women, and lactating mothers.",
      benefits:
        "Iron supplementation, deworming, and awareness programs.",
      link: "https://anemiamuktbharat.info/",
    },
    {
      name: "Rashtriya Bal Swasthya Karyakram (RBSK)",
      description:
        "A child health screening and early intervention service under NHM.",
      eligibility: "Children aged 0–18 years.",
      benefits:
        "Free screening and treatment for 30 health conditions.",
      link: "https://nhm.gov.in/index1.php?lang=1&level=2&sublinkid=1190&lid=587",
    },
    {
      name: "National Programme for Health Care of the Elderly (NPHCE)",
      description:
        "A scheme focused on providing dedicated healthcare facilities to the elderly.",
      eligibility: "Senior citizens aged 60 years and above.",
      benefits:
        "Dedicated geriatric care, preventive and rehabilitative services.",
      link: "https://main.mohfw.gov.in/major-programmes/other-national-health-programmes/national-programme-health-care-elderly-nphce",
    }
  
  
];

const GovernmentSchemes = () => {
  return (
    <div className="p-6">
      {/* Section with faint blue background */}
      <div className="bg-blue-100 p-6 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-center mb-2 text-blue-800">
          Government Health Schemes
        </h1>
        <p className="text-center text-gray-700">
          Arogyapath provides information about various government
          health-related schemes to help you access the benefits you deserve.
        </p>
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {schemes.map((scheme, index) => (
          <div
            key={index}
            className="p-6 shadow-lg border rounded-2xl bg-white hover:shadow-xl transition-shadow"
          >
            <h2 className="text-xl font-semibold mb-2 text-blue-700">
              {scheme.name}
            </h2>
            <p className="text-gray-700 mb-2">{scheme.description}</p>
            <p className="text-gray-600 text-sm">
              <strong>Eligibility:</strong> {scheme.eligibility}
            </p>
            <p className="text-gray-600 text-sm">
              <strong>Benefits:</strong> {scheme.benefits}
            </p>
            <button
              className="mt-4 w-full bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 transition"
              onClick={() => window.open(scheme.link, "_blank")}
            >
              Know More
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GovernmentSchemes;
