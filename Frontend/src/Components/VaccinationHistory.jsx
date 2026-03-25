import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const VaccinationHistory = ({ records }) => {
  return (
    <div className="space-y-4">
      {records.map((record, index) => {
        const isCompleted = record.status.toLowerCase() === "completed";
        return (
          <div
            key={index}
            className={`p-4 rounded-lg shadow-md ${
              isCompleted ? "bg-green-50" : "bg-yellow-50"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-gray-900">
                {record.vaccineName}
              </h3>
              {isCompleted ? (
                <div className="flex items-center text-green-600 font-semibold">
                  <FaCheckCircle className="mr-1" />
                  Completed
                </div>
              ) : (
                <span className="inline-block px-2 py-1 text-xs font-semibold text-yellow-800 bg-yellow-200 rounded-full">
                  Pending
                </span>
              )}
            </div>
            <p className="text-gray-700 mb-1">
              <span role="img" aria-label="doctor">
                👨‍⚕️
              </span>{" "}
              Verified by: {record.verifiedBy.name} ({record.verifiedBy.specialization})
            </p>
            <p className="text-gray-700 mb-1">
              <span role="img" aria-label="calendar">
                📅
              </span>{" "}
              Date Given: {new Date(record.dateGiven).toLocaleDateString()}
            </p>
            {record.notes && (
              <p className="text-gray-600 italic">
                <span role="img" aria-label="notes">
                  📝
                </span>{" "}
                Notes: {record.notes}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default VaccinationHistory;
