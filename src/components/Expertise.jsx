export default function Expertise() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Half circle decoration – very dim pink on the right side */}
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-pink-200/20 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left side: Image (OurExpertise.png) */}
          <div className="flex justify-center">
            <img
              src="/OurExpertise.png"
              alt="Our Expertise"
              className="w-full max-w-md lg:max-w-full rounded-2xl shadow-lg object-cover"
            />
          </div>

          {/* Right side: Text content, top-aligned */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#192a55] mb-4">
              Our Expertise
            </h2>

            {/* Double Bar Accent */}
            <div className="flex flex-col gap-1 mb-8">
              <div className="w-12 h-1 bg-[#ff5e5e] rounded-full" />
              <div className="w-8 h-1 bg-[#ff5e5e] rounded-full" />
            </div>

            <p className="text-gray-600 leading-relaxed mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt. Lorem ipsum dolor sit amet, consectetur
              adipiscing elit.
            </p>
          </div>
        </div>

        {/* Centered buttons below the grid */}
        <div className="flex flex-wrap justify-center gap-6 mt-16">
          {["Tech Stack", "Healthcare IT"].map((label) => (
            <button
              key={label}
              className="w-[175px] h-[59px] border-[2px] border-[#192a55] bg-white text-[#192a55] font-['Montserrat'] font-semibold text-[15px] rounded-[8px] hover:bg-gray-50 transition-all flex items-center justify-center"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
