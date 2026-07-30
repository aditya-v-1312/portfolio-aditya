import React from "react";

export default function Home() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-5xl font-extrabold tracking-tighter uppercase mb-6">
        Aditya Chandiramani
      </h1>

      <p className="text-xl font-bold mb-8 text-gray-600 border-l-2 border-black pl-4">
        | Data Science | AI | Full-Stack Development |
      </p>
      <img
        src="/random.jpg"
        alt="Portfolio"
        width={400}
        height={300}
        className="w-12 h-12 object-cover rounded-full"
      />

      <div className="space-y-6 text-lg leading-relaxed">
        <p>
          I translate messy real-world data into actionable decisions. With
          experience spanning India, the Republic of the Congo, and remote
          fintech environments, I enjoy solving business problems through data,
          automation, and software development.
        </p>

        <p>
          I'm currently pursuing a BS in Data Science at IIT Madras alongside a
          Bachelor of Computer Applications at Navrachana University, combining
          analytical thinking with modern software engineering.
        </p>

        <p>
          Beyond academics, I build full-stack web applications, develop
          AI-powered business solutions through BIZENIX, and continuously
          explore technologies that create meaningful business impact.
        </p>
      </div>

      <div className="mt-12 flex gap-4">
        <a
          href="/about"
          className="px-6 py-2 border border-black hover:bg-black hover:text-white transition-colors"
        >
          LEARN MORE
        </a>

        <a
          href="/contact"
          className="px-6 py-2 border border-black hover:bg-black hover:text-white transition-colors"
        >
          CONTACT ME
        </a>
      </div>
    </div>
  );
}
