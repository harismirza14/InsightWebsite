import React from "react";

const reasons = [
  {
    title: "Customer focus",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing.",
  },
  {
    title: "Drive to Aspire",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing.",
  },
  {
    title: "Integrity",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing.",
  },
  {
    title: "Dedicated Team",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing.",
  },
];

export default function WhyUs() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section: Header & Illustration */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="max-w-md">
            <h2 className="text-4xl font-bold text-navy mb-4">
              why choose us?
            </h2>

            <div className="flex flex-col gap-1 mb-8">
              <div className="w-12 h-1 bg-coral rounded-full" />
              <div className="w-8 h-1 bg-coral/60 rounded-full" />
            </div>
            <p className="text-gray-500 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt. Lorem ipsum dolor sit amet, consectetur
              adipiscing elit, sed do eiusmod tempor incididunt. Lorem ipsum
              dolor sit amet, consectetur adipiscing.
            </p>
          </div>

          <div className="relative">
            {/* Pink blob background behind image */}
            <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blush/30 rounded-full -z-10" />
            <img
              src="/WhyChooseUs.png"
              alt="Why choose us illustration"
              className="w-full h-auto relative z-10"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {reasons.map((r, i) => (
            <div
              key={i}
              className={`p-10 text-center flex flex-col items-center border-gray-100
                ${i === 0 ? "md:border-r md:border-b" : ""} 
                ${i === 1 ? "md:border-b" : ""} 
                ${i === 2 ? "md:border-r" : ""} 
                ${i === 3 ? "" : ""}
              `}
            >
              <h3 className="text-xl font-bold text-navy mb-2">{r.title}</h3>

              <div className="flex flex-col items-center gap-1 mb-8">
                <div className="w-9 h-0.5 bg-coral/60 rounded-full" />
                <div className="w-3 h-0.5 bg-coral/60 rounded-full" />
              </div>

              <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
                {r.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
