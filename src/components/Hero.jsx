export default function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: "White",
        minHeight: "500px",
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* Decorative background circles matching your design */}
      <div
        className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full opacity-30"
        style={{ background: "radial-gradient(circle, #ffccd5, transparent)" }}
      />
      <div
        className="absolute top-[20%] right-[15%] w-[200px] h-[200px] rounded-full opacity-40"
        style={{ background: "radial-gradient(circle, #ffeef1, transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 w-full">
        <div className="max-w-2xl">
          {/* Main Headline */}
          <h1 className="font-montserrat font-bold text-[40px] leading-[100%] tracking-[0%] text-[#192a55]">
            Inspiring quality &<br />
            Insightful Innovations
          </h1>

          {/* Subtext */}
          <p className="text-gray-500 text-lg mb-10 max-w-lg leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod
          </p>

          {/* Carousel Indicator */}
          <div className="flex items-center gap-4">
            <span className="text-xl font-bold" style={{ color: "#192a55" }}>
              01 / 04
            </span>
            {/* <div className="flex gap-2">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`h-1.5 transition-all ${i === 0 ? "w-10 bg-[#e8526a]" : "w-6 bg-gray-300"}`}
                />
              ))}
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
