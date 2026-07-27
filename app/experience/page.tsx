export default function Experience() {
  const experiences = [
    {
      role: "Business & Logistics Intern",
      company: "Ste Topchine SARLU (Congo)",
      date: "Dec 2023 - Jan 2024",
      points: [
        "Managed client accounts and maintained Excel dashboards for sales and inventory.",
        "Handled bilingual business documentation across logistics and import/export operations.",
        "Collaborated with French-speaking teams in a multinational business environment.",
      ],
    },
    {
      role: "Logistics Intern",
      company: "SOCOTRANS (Congo)",
      date: "Jul 2024 - Aug 2024",
      points: [
        "Supported logistics operations and compliance documentation.",
        "Participated in government vessel inspections and customs processes.",
        "Worked entirely in French while coordinating international logistics activities.",
      ],
    },
    {
      role: "Supply Chain Intern",
      company: "Basant Nihalani And Co. (Vadodara)",
      date: "Dec 2024 - Jan 2025",
      points: [
        "Developed forecasting models using Python for operational planning.",
        "Maintained accurate business documentation and logistics workflows.",
        "Contributed to supply chain optimization and strategic planning.",
      ],
    },
    {
      role: "Data Analyst Intern",
      company: "BONAF (Remote)",
      date: "May 2025 - Jul 2025",
      points: [
        "Analyzed business datasets and identified operational insights.",
        "Created dashboards and reports using Excel and Power BI.",
        "Translated raw data into actionable business recommendations.",
      ],
    },
    {
      role: "Data Analyst Intern",
      company: "SkillFied Mentor (Remote)",
      date: "May 2025 - Jul 2025",
      points: [
        "Built analytical dashboards and automated reporting workflows.",
        "Performed exploratory data analysis using Python.",
        "Delivered insights that supported data-driven decision making.",
      ],
    },
    {
      role: "Founder",
      company: "BIZENIX",
      date: "Oct 2025 - Present",
      points: [
        "Building AI-powered business solutions and modern web applications.",
        "Leading product strategy, design, and development.",
        "Helping businesses improve operations through automation and technology.",
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Professional Experience
        </h1>
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-lg p-6 border border-gray-200"
            >
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">
                    {exp.role}
                  </h2>
                  <p className="text-md font-medium text-gray-600">
                    {exp.company}
                  </p>
                </div>
                <span className="text-sm font-semibold text-gray-500 mt-2 sm:mt-0 bg-gray-100 px-3 py-1 rounded-full w-fit">
                  {exp.date}
                </span>
              </div>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {exp.points.map((point, idx) => (
                  <li key={idx} className="text-sm leading-relaxed">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
