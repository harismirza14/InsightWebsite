import React from "react";

const clients = [
  {
    image: "/ClientImage1.png",
    name: "Full name",
    company: "Company",
    text: "“Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmodconsectetur adipiscing elit.”",
  },
  {
    image: "/ClientImage2.png",
    name: "Full name",
    company: "Company",
    text: "Lorem ipsum dolor sit amet, Insight corps consectetur adipiscing elit, sed do eiusmod tempor incididunt. Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    image: "/ClientImage3.png",
    name: "Full name",
    company: "Company",
    text: "Lorem ipsum dolor sit amet, Insight corps dolor sit amet, consectetur adipiscing elit",
  },
];

export default function Clients() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* SECTION 1: OUR CLIENTS LOGOS */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-[#1a2b4b] mb-3">
            Our Clients
          </h2>

          {/* Refined Double Bar Accent */}
          <div className="flex flex-col items-center gap-1 mb-6">
            <div className="w-10 h-0.5 bg-[#ff5e5e] rounded-full" />
            <div className="w-5 h-0.5 bg-[#ff5e5e]/50 rounded-full" />
          </div>

          <p className="text-gray-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt. Lorem ipsum dolor sit amet, consectetur
            adipiscing elit.
          </p>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-10 mb-20 px-4">
          <div className="flex items-center">
            <img
              src="/Ayra.png"
              alt="Ayra"
              className="h-20 object-contain opacity-80"
            />
            <span className="text-3xl text-[#1a2b4b] -ml 0 font-medium">
              AYRA
            </span>
          </div>

          <div className="flex items-center">
            <img
              src="/Invitae.png"
              alt="Invitae"
              className="h-20 object-contain opacity-80"
            />
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center mb-10">
          <div className="relative flex justify-center">
            <img
              src="/ClientSay.png"
              alt="Client review illustration"
              className="w-full max-w-md h-auto relative z-10"
            />
          </div>

          <div className="relative">
            <h2 className="text-3xl font-bold text-[#1a2b4b] mb-3 leading-tight lowercase">
              what our clients has to say about us
            </h2>
            {/* Double Bar Accent */}
            <div className="flex flex-col gap-1 mb-8">
              <div className="w-12 h-1 bg-[#ff5e5e] rounded-full" />
              <div className="w-8 h-1 bg-[#ff5e5e]/60 rounded-full" />
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-8 relative z-10">
          {clients.map((t, i) => (
            <div
              key={i}
              className={`bg-white rounded-[2.5rem] p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.15)] 
        border-2 border-gray-200 hover:border-blue-300 transition-colors duration-300 
        text-center flex flex-col items-center w-full max-w-[360] mx-auto
        ${i === 1 ? "md:-mt-12" : "mt-0"} 
      `}
            >
              <div className="w-30 h-30 rounded-full overflow-hidden mb-6 border-[4px] border-white shadow-[0_0_0_1px_rgba(0,0,0,0.05)] bg-white">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-full h-full object-cover scale-[1.15]"
                />
              </div>

              {/* Card Content */}
              <div className="text-gray-500 text-[13px] leading-relaxed mb-8 px-2">
                {t.text.split("Insight corps").map((part, index, array) => (
                  <React.Fragment key={index}>
                    {part}
                    {index < array.length - 1 && (
                      <span className="text-[#ff5e5e] font-bold">
                        Insight corps
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Footer */}
              <div className="mt-auto">
                <p className="text-gray-800 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">
                  {t.name}
                </p>
                <p className="text-gray-400 text-[10px] uppercase tracking-widest">
                  {t.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
