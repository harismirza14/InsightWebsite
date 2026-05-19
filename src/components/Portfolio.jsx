export default function Portfolio() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#192a55] mb-4">
            A glimpse of our work
          </h2>
          <div className="flex flex-col gap-1 mb-8">
            <div className="w-12 h-1 bg-coral rounded-full" />
            <div className="w-6 h-0.5 bg-coral rounded-full" />
          </div>
          <p className="text-gray-600 mt-6 max-w-md leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt.
          </p>
        </div>

        {/* Portfolio Container */}
        <div className="relative w-full h-[500px]">
          <div className="absolute left-0 bottom-0 w-[60%] h-[350px] bg-[#17264C] rounded-r-[20px] rounded-bl-[20px] p-8 flex items-end">
            <div className="absolute bottom-8 right-8 flex gap-4">
              <button className="w-12 h-12  flex items-center justify-center text-white hover:bg-white/10 transition">
                ←
              </button>
              <button className="w-12 h-12 flex items-center justify-center text-white hover:bg-white/10 transition">
                →
              </button>
            </div>
          </div>
          <div className="absolute top-0  left-[350px] w-[40%] h-[300px] bg-gray-300 rounded-[20px] shadow-2xl overflow-hidden"></div>
        </div>
      </div>
    </section>
  );
}
