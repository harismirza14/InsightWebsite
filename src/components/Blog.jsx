import React from "react";

const posts = [
  {
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    date: "15 / 02 / 22",
    image: "/Blog.png",
  },
  {
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    date: "15 / 02 / 22",
    image: "/Blog2.png",
  },
];

export default function Blog() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-[#1a2b4b] uppercase tracking-wider">
            BLOGS
          </h2>

          <div className="flex flex-col items-center gap-1 mt-4 mb-8">
            <div className="w-10 h-1 bg-[#ff5e5e] rounded-full" />
            <div className="w-6 h-1 bg-[#ff5e5e]/60 rounded-full" />
          </div>
          <p className="text-gray-500 text-sm leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt. Lorem ipsum dolor sit amet, consectetur
            adipiscing elit.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 gap-10">
          {posts.map((p, i) => (
            <article key={i} className="group cursor-pointer">
              <div className="relative aspect-[8/6] rounded-[2.5rem] overflow-hidden shadow-lg">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-10">
                  <h3 className="text-white font-bold text-lg md:text-xl leading-snug">
                    {p.title}
                  </h3>
                </div>
              </div>

              <div className="mt-4 ml-6">
                <span className="text-gray-300 text-sm font-medium">
                  {p.date}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
