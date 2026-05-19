import { CheckCircle } from "lucide-react";

export default function WhoWeAre() {

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section 1: Who are we? (Text left, image right) */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left side: Text Content */}
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#192a55] mb-4">
                  Who are we?
                </h2>

                {/* Decorative Lines Container */}
                <div className="flex flex-col gap-1.5 mb-6">
                  <div className="w-[60px] h-[4px] bg-[#F04A5A] rounded-full"></div>
                  <div className="w-[30px] h-[4px] bg-[#F04A5A] rounded-full"></div>
                </div>

                <p className="text-gray-600 leading-relaxed text-base mb-4">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt. Lorem ipsum dolor sit amet,
                  consectetur adipiscing elit, sed do eiusmod tempor incididunt.
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt.
                </p>
                <p className="text-gray-600 leading-relaxed text-base">
                  Our diverse team of engineers, designers, and strategists
                  collaborate closely with clients to understand their unique
                  challenges and craft tailored solutions that stand the test of
                  time.
                </p>
              </div>

              {/* Right side: Image */}
              <div>
                <img
                  src="/WhoAreWe.png"
                  alt="Who are we - Insight Technology"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
      {/* Section 2: Insight technology Provides full Range... (Image left, text right) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image Container (Left) */}
            <div>
              <img
                src="/WhoAreWe2.png"
                alt="Software Services Range"
                className="w-full h-auto rounded-2xl shadow-lg object-cover"
              />
            </div>

            {/* Text Container (Right) */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#192a55] mb-6">
                Insight technology Provides full Range of Software Services Your
                Company Needs
              </h2>

              <p className="text-gray-600 leading-relaxed text-base mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt. Lorem ipsum dolor sit am.
              </p>

              <p className="text-gray-600 leading-relaxed text-base mb-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt. Lorem ipsum dolor sit amet,
                consectetur adipiscing elit, sed do eiusmod tempor incididunt.
              </p>

              {/* Optional Button */}
              {/* <button className="bg-[#192a55] hover:bg-[#F04A5A] text-white font-semibold px-8 py-3 rounded-[10px] transition-all">
          Learn more
        </button> 
        */}
            </div>
          </div>
        </div>
      </section>
      {/* Section 3: Health Industry (Image left, text right) */}
      <div className="grid lg:grid-cols-2 gap-12 items-center w-full h-auto rounded-2xl shadow-lg object-cover">
        <div className="order-2 ">
          <img src="/WhoAreWe3.png" alt="Health Industry" />
        </div>
        <div className="order-1 lg:order-2">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Health Industry
          </h2>
          <p className="text-gray-600 leading-relaxed text-base mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt. Lorem ipsum dolor sit amet, consectetur
            adipiscing elit, sed do eiusmod tempor incididunt.
          </p>
          <p className="text-gray-600 leading-relaxed font-bold text-base mb-6">
            learn more...
          </p>
        </div>
      </div>
    </section>
  );
}
