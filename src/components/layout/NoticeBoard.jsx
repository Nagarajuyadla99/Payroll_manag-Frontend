import React from "react";

function NoticeBoard({ open }) {
  const notices = [
    { icon: "📅", text: "Company picnic scheduled for next month." },
    { icon: "💼", text: "New health insurance plans available starting next quarter." },
    { icon: "🔒", text: "Office will be closed on national holidays." },
    { icon: "🏆", text: "Employee of the Month program launched - nominate your colleagues!" },
    { icon: "📚", text: "Upcoming training sessions on professional development." },
    { icon: "⏰", text: "Reminder: Submit your timesheets by the end of the week." },
    { icon: "🚗", text: "New parking regulations in effect starting next month." },
    { icon: "📊", text: "Annual performance reviews will begin next month - prepare your self-assessments." },
    { icon: "👥", text: "Company-wide meeting scheduled for next Friday - attendance is mandatory." },
    { icon: "🌱", text: "New wellness program launching next month - stay tuned for details." },
    { icon: "🚨", text: "Reminder: Update your emergency contact information in the HR portal." },
    { icon: "🔧", text: "Office renovation project starting next month - expect some temporary disruptions." },
    { icon: "👋", text: "New employee onboarding sessions scheduled for next month - welcome our new team members!" },
    { icon: "🤝", text: "Company-wide volunteer day scheduled for next month - sign up to participate in community service activities." },
    { icon: "💰", text: "Reminder: Submit your expense reports by the end of the month for reimbursement." },
    { icon: "🎉", text: "New employee recognition program launching next month - stay tuned for details." },
    { icon: "🎄", text: "Office holiday party scheduled for next month - save the date!" },
    { icon: "📞", text: "Reminder: Update your contact information in the HR portal." },
    { icon: "🧘", text: "New employee wellness initiative launching next month - stay tuned for details." },
    { icon: "🎓", text: "Company-wide training on diversity and inclusion scheduled for next month." },
    { icon: "🏖️", text: "Office will be closed for a company retreat next month." },
  ];

  return (
    <div
      className={`transition-all duration-500 ${
        open ? "translate-x-0" : "-translate-x-full"
      } bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg shadow-xl max-w-3xl mx-auto my-8`}
    >
      <div className="flex items-center mb-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="currentColor"
          className="bi bi-megaphone-fill text-indigo-600 mr-3"
          viewBox="0 0 16 16"
        >
          <path d="M13 2.5a1.5 1.5 0 0 1 3 0v11a1.5 1.5 0 0 1-3 0zm-1 .724c-2.067.95-4.539 1.481-7 1.656v6.237a25 25 0 0 1 1.088.085c2.053.204 4.038.668 5.912 1.56zm-8 7.841V4.934c-.68.027-1.399.043-2.008.053A2.02 2.02 0 0 0 0 7v2c0 1.106.896 1.996 1.994 2.009l.496.008a64 64 0 0 1 1.51.048m1.39 1.081q.428.032.85.078l.253 1.69a1 1 0 0 1-.983 1.187h-.548a1 1 0 0 1-.916-.599l-1.314-2.48a66 66 0 0 1 1.692.064q.491.026.966.06" />
        </svg>
        <h2 className="text-2xl font-bold text-gray-800">Notice Board</h2>
      </div>
      <p className="text-gray-600 mb-6">
        Welcome to the Notice Board! Here you can find important announcements and company updates.
      </p>

      <div className="overflow-y-auto max-h-96 space-y-3">
        {notices.map((notice, idx) => (
          <div
            key={idx}
            className="flex items-center p-3 bg-white rounded-lg shadow hover:shadow-lg transition-shadow duration-300"
          >
            <div className="text-2xl mr-4">{notice.icon}</div>
            <p className="text-gray-700">{notice.text}</p>
          </div>
        ))}
      </div>

      <p className="text-gray-500 mt-4 text-sm">
        For any questions or concerns, please contact the HR department.
      </p>
    </div>
  );
}

export default NoticeBoard;
