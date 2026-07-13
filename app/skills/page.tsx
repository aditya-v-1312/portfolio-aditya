export default function Skills() {
  const skillGroups = [
    {
      title: "Data & Analysis",
      items: [
        "Python (Pandas, Matplotlib)",
        "SQL",
        "Excel",
        "Statistical Analysis",
        "Data Modeling",
      ],
    },
    {
      title: "Technical & Dev",
      items: [
        "AWS Cloud Security",
        "Object-Oriented Programming (C++, Java)",
        "Website Building",
        "Software Design",
      ],
    },
    {
      title: "Operations & Logistics",
      items: [
        "International Logistics",
        "ERP Software",
        "Supply Chain Compliance",
        "Account Management",
      ],
    },
  ];

  return (
    <div className="max-w-3xl">
      <h2 className="text-3xl mb-12">Core Toolkit</h2>
      <div className="grid md:grid-cols-2 gap-12">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h4 className="font-bold uppercase tracking-wider text-sm text-slate-400 mb-4">
              {group.title}
            </h4>
            <ul className="space-y-2">
              {group.items.map((s) => (
                <li key={s} className="border-b border-slate-100 pb-2">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
