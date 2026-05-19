import React from "react";

const models = [
  {
    title: "Team Augmentation",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt. Lorem ipsum dolor sit amet, consectetur adipiscing.",
  },
  {
    title: "Fixed Price",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt. Lorem ipsum dolor sit amet, consectetur adipiscing.",
  },
  {
    title: "Rescue Work",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt. Lorem ipsum dolor sit amet, consectetur adipiscing.",
  },
];

export default function EngagementModels() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl font-bold text-[#1a2b4b]">
            Engagement Models
          </h2>
          <div className="w-12 h-1 bg-[#ff5e5e] mx-auto mt-4 mb-8 rounded-full" />
          <p className="text-gray-500 text-sm leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt. Lorem ipsum dolor sit amet, consectetur
            adipiscing elit, sed do eiusmod tempor incididunt.
          </p>
        </div>

        {/* Models Grid */}
        <div className="flex flex-col items-center gap-8">
          <div className="grid md:grid-cols-2 gap-8 w-full max-w-5xl">
            {models.slice(0, 2).map((m, i) => (
              <div
                key={i}
                className="border border-gray-200 shadow-xl rounded-xl overflow-hidden"
              >
                <ModelCard model={m} />
              </div>
            ))}
          </div>

          <div className="w-full max-w-md border border-gray-200 shadow-xl rounded-xl overflow-hidden">
            <ModelCard model={models[2]} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ModelCard({ model }) {
  return (
    <div className="bg-white rounded-[2rem] p-10 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] border border-gray-50 text-center flex flex-col items-center">
      <h3 className="text-xl font-bold text-[#1a2b4b] mb-6">{model.title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed mb-8">{model.desc}</p>
      <a
        href="#"
        className="text-[#1a2b4b] font-bold text-sm hover:opacity-70 transition-opacity"
      >
        learn more ..
      </a>
    </div>
  );
}
