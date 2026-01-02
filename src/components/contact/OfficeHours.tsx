
const OfficeHours = () => {
  const officeSchedule = [
    { day: "Monday - Friday", hours: "9:00 AM - 5:00 PM" },
    { day: "Saturday", hours: "By Appointment" },
    { day: "Sunday", hours: "Closed" }
  ];

  return (
    <div className="w-full mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Office Hours Card */}
        <div className="bg-blue-600 rounded-2xl p-8 text-white">
          <h3 className="text-lg font-bold mb-6">Office Hours</h3>
          
          <div className="space-y-3">
            {officeSchedule.map((schedule, index) => (
              <div 
                key={index}
                className="flex justify-between items-center"
              >
                <span className="text-white font-medium">
                  {schedule.day}
                </span>
                <span className="text-white font-medium">
                  {schedule.hours}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-blue-500">
            <p className="text-sm text-blue-100">
              Central Time (CT)
            </p>
          </div>
        </div>

        {/* Consultation CTA Card */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 flex flex-col justify-center">
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            Need a Consultation?
          </h3>
          
          <p className="text-sm text-gray-600 mb-6">
            Skip the form and book a consultation directly
          </p>

          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default OfficeHours;