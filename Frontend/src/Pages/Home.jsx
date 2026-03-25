import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../Components/Navbar";

const sections = [
  {
    image: "src/assets/img2.jpg",
    title: "What is Vaccination?",
    text: "Vaccination helps protect individuals by introducing a vaccine that trains the immune system to fight specific pathogens, such as viruses or bacteria. It builds immunity without causing illness and plays a crucial role in preventing the spread of infectious diseases.",
  },
  {
    image: "src/assets/img4.jpg",
    title: "How do Vaccines Function?",
    text: "Vaccines stimulate the immune system to recognize and fight pathogens by introducing a harmless part of the virus or bacteria. This prepares the immune system to respond quickly and effectively if exposed to the real infection in the future.",
  },
  {
    image: "src/assets/img4.avif",
    title: "What is the Indian Scenario in Vaccination?",
    text: "Despite progress in vaccination efforts, around 30% of children in India miss full immunization. This highlights the need for digital solutions like reminders and verified tracking to ensure that children receive all recommended vaccines on time.",
  },
  {
    image: "src/assets/img4.jpg",
    title: "Why Now?",
    text: "With over 800 million mobile phones in India, SMS vaccination reminders are an effective way to boost immunization rates. Real-time digital systems ensure people don't miss doses, improving public health outcomes significantly.",
  },
  {
    image: "src/assets/img5.jpg",
    title: "Why was this Service Created?",
    text: "This service was created to reduce preventable deaths and disabilities by ensuring timely vaccination reminders and doctor-verified tracking. It bridges the gap between users and healthcare systems through digital convenience.",
  },
];

function HomePage() {
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll(".section");
      const triggerBottom = window.innerHeight * 0.75;

      sections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < triggerBottom) {
          section.classList.add("animate-visible");
        } else {
          section.classList.remove("animate-visible");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="font-sans w-full overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <main className="h-[570px] flex flex-col items-center justify-center text-white bg-[rgba(5,44,69,1)] rounded-xl px-4 sm:px-8 md:px-12 lg:px-20">
        <div className="container mx-auto flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl font-semibold leading-tight">
              Timely vaccine alerts with Arogyapath
            </h1>
            <p className="mt-4 text-base sm:text-lg text-gray-300">
              Arogyapath provides timely vaccination reminders, a healthcare
              chatbot, and access to government health schemes for comprehensive
              health management.
            </p>
            <Link to="/signup">
              <button className="mt-6 px-4 sm:px-6 py-2 sm:py-3 bg-blue-500 text-white text-base sm:text-lg rounded-lg hover:bg-blue-600 transition duration-300">
                Create Free Account
              </button>
            </Link>
          </div>
          <div className="lg:w-1/2 mt-6 lg:mt-0">
            <img
              src="src/assets/HPimg.jpeg"
              alt="Vaccine"
              className="w-full max-w-xs sm:max-w-md md:max-w-lg lg:max-w-full rounded-lg"
            />
          </div>
        </div>
      </main>

      {/* Informational Sections */}
      {sections.map((section, index) => (
        <section
          key={index}
          className={`section flex flex-col lg:flex-row ${
            index % 2 !== 0 ? "lg:flex-row-reverse" : ""
          } items-center justify-between gap-10 px-2 sm:px-4 md:px-8 lg:px-16 py-6 sm:py-10 lg:py-12 max-w-6xl mx-auto transition-opacity duration-700`}
        >
          <div className="lg:w-1/2 mb-6 lg:mb-0 px-2 sm:px-4">
            <img
              src={section.image}
              alt={section.title}
              className="w-full rounded-xl shadow-lg"
            />
          </div>
          <div className="lg:w-1/2 px-2 sm:px-4 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">
              {section.title}
            </h2>
            <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
              {section.text}
            </p>
          </div>
        </section>
      ))}

      {/* About Section */}
      <section
        id="about-section"
        className="h-auto bg-blue-50 flex flex-col items-center pt-0 pb-8 px-4 rounded-xl sm:px-8 md:px-12 lg:px-20"
      >
        <div className="w-full bg-blue-50 py-6 px-6 rounded-lg shadow-md text-center">
          <h1 className="text-4xl font-semibold text-gray-900">
            About Arogyapath
          </h1>
          <p className="mt-4 text-lg text-gray-700 max-w-6xl mx-auto">
            At Arogyapath, we aim to bridge the gap between healthcare services
            and individuals by offering a digital platform that simplifies
            medical record management, promotes timely vaccinations, and
            delivers crucial health information. Our mission is to ensure that
            everyone, regardless of location, has access to essential healthcare
            services, enabling individuals to take control of their health and
            well-being.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center lg:items-start w-full mt-10">
          <div className="lg:w-1/1 text-left space-y-6">
            <h2 className="text-3xl font-semibold text-gray-900">
              What We Provide & Why Choose Arogyapath?
            </h2>

            <ul className="mt-4 space-y-4 text-lg text-gray-700">
              {[
                "Arogyapath provides a digital solution for easy medical record management and healthcare access.",
                "It ensures timely vaccinations by offering automated reminders, manual scheduling options, and doctor-verified vaccination records.",
                "Users can access verified details about various government healthcare initiatives, including benefits and eligibility criteria.",
                "An AI-powered healthcare chatbot provides instant responses to health-related queries, vaccination schedules, and government schemes.",
                "The platform includes a secure verification system that allows schools, airlines, and hospitals to verify vaccination records, ensuring compliance with health regulations.",
              ].map((text, index) => (
                <li key={index} className="flex items-center">
                  <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                    <img
                      src="/src/assets/check_white.svg"
                      alt="Check"
                      className="w-3 h-3"
                    />
                  </div>
                  <span className="ml-2">{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:w-1/2 flex justify-center lg:justify-end mt-10 lg:mt-0">
            <img
              src="/src/assets/vaccination.png"
              alt="About Arogyapath"
              className="w-full max-w-md rounded-lg"
            />
          </div>
        </div>
      </section>

      <div className="text-center py-10">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Get Vaccinated in 3 Easy Steps
        </h2>

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <button className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-l-lg shadow">
            Pregnant Women
          </button>
          <button className="px-6 py-2 bg-blue-100 text-black font-semibold rounded-r-lg border border-blue-300 hover:bg-blue-200 transition">
            Children
          </button>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-4 md:px-20">
          {/* Step 1 */}
          <div className="text-center">
            <img
              src="src/assets/schedule-appoinment.png"
              alt="Register"
              className="mx-auto w-16 h-16 mb-4"
            />
            <h3 className="font-bold text-xl mb-2">Register & Get Reminders</h3>
            <p className="text-gray-600">
              Sign up on Arogyapath and receive reminders based on your age or
              pregnancy stage.
            </p>
          </div>

          {/* Step 2 */}
          <div className="text-center">
            <img
              src="src/assets/get-vaccination.png"
              alt="Vaccination"
              className="mx-auto w-16 h-16 mb-4"
            />
            <img
              src="src/assets/children-vaccination.svg"
              alt="Vaccination"
              className="mx-auto w-16 h-16 mb-4"
            />
            <h3 className="font-bold text-xl mb-2">Get Vaccinated</h3>
            <p className="text-gray-600">
              Visit your nearest vaccination center and get the scheduled
              vaccine dose.
            </p>
          </div>

          {/* Step 3 */}
          <div className="text-center">
            <img
              src="src/assets/children-details.svg"
              alt="Verified Certificate"
              className="mx-auto w-16 h-16 mb-4"
            />
            <h3 className="font-bold text-xl mb-2">
              Verify & Download Certificate
            </h3>
            <p className="text-gray-600">
              Doctor verifies your vaccination. View and download your verified
              certificate anytime.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-10 px-6 mt-14">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h2 className="text-xl font-semibold text-white">
              About Arogyapath
            </h2>
            <p className="mt-2 text-sm">
              Arogyapath is a comprehensive health management system ensuring
              timely vaccinations, healthcare assistance, and access to
              government health schemes.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white">Quick Links</h2>
            <ul className="mt-2 space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-blue-400">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blue-400">
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-blue-400">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-400">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white">Contact Us</h2>
            <p className="mt-2 text-sm">Email: support@arogyapath.com</p>
            <p className="text-sm">Phone: +91 98765 43210</p>
            <p className="text-sm">Location: Pune, India</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white">Follow Us</h2>
            <div className="flex space-x-4 mt-2">
              <a href="#" className="text-gray-400 hover:text-blue-400 text-xl">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 text-xl">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 text-xl">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 text-xl">
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm">
          <p>
            &copy; {new Date().getFullYear()} Arogyapath. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;
