export default function Experience() {
  const experiences = [
    {
      role: "Data Analyst | Intern",
      company: "SkillFied Mentor (Remote)",
      date: "May 2025 - Jul 2025",
      points: [
        "Analyzed 40,000+ client banking records to identify term deposit subscription patterns.",
        "Built Python based data pipelines (Pandas, Matplotlib) that reduced manual reporting time by 30%.",
        "Successfully cross-analyzed unrelated domains—healthcare survival data and financial datasets—using unified statistical frameworks.",
      ],
    },
    {
      role: "Data Analyst | Intern",
      company: "BONAF (Congo)",
      date: "May 2025 - Jul 2025",
      points: [
        "Audited complex import datasets for frozen goods to ensure customs compliance in a frontier market.",
        "Designed Excel dashboards that translated raw import figures into actionable summaries for non-technical stakeholders.",
        "Navigated local regulatory requirements in a French-speaking environment with no prior in-market experience.",
      ],
    },
    {
      role: "Intern",
      company: "Basant Nihalani And Co (Vadodara)",
      date: "Dec 2024 - Jan 2025",
      points: [
        "Developed forecasting models using Python (Pandas) to project financial trends, supporting quarterly planning.",
        "Reconciled high-stakes financial datasets across multiple sources to ensure 100% data integrity for legal audit readiness.",
        "Contributed to client-facing strategic planning discussions, bridging the gap between raw data and business strategy.",
      ],
    },
  ];

  return (
    <div className="max-w-2xl">
      <h2 className="text-3xl mb-12">Professional Experience</h2>
      <div className="space-y-12">
        {experiences.map((exp, i) => (
          <div key={i} className="exp-item">
            <h3 className="text-xl font-bold">{exp.role}</h3>
            <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-4">
              {exp.company} | {exp.date}
            </p>
            <ul className="list-disc list-outside ml-4 space-y-2 text-gray-700">
              {exp.points.map((p, idx) => (
                <li key={idx}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
