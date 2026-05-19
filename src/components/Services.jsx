import React from "react";
import {
  SoftwareIcon,
  QualityIcon,
  ProductIcon,
  UIIcon,
  BlueLine,
} from "./Icons";

const services = [
  {
    icon: <QualityIcon />,
    title: "Quality Assurance",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    icon: <SoftwareIcon />,
    title: "Software Development",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    icon: <ProductIcon />,
    title: "Product Management",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    icon: <UIIcon />,
    title: "UI/UX Design",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];

export default function Services() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="relative mb-12 text-center">
          <div className="absolute inset-0 flex items-center justify-center -z-10">
            <BlueLine className="w-full h-auto" />
          </div>
        </div>

        {/* Services Grid */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
  {services.map((s, i) => (
    <div
      key={i}
      className="bg-white rounded-[20px] p-8 shadow-sm hover:shadow-md transition-all 
                 flex flex-col min-h-[350px] w-full max-w-[280px] mx-auto border border-gray-100"
    >
      <div className="flex-grow">
        <div className="w-[50px] h-[50px] rounded-[10px] flex items-center justify-center mb-5 bg-[#fce8eb] text-[#f04a5a]">
          {React.cloneElement(s.icon, { className: "w-7 h-7" })}
        </div>

        <h3 className="font-['Poppins'] font-semibold text-[16px] leading-[20px] mb-3 text-[#192a55]">
          {s.title}
        </h3>

        <p className="font-['Montserrat'] font-normal text-[15px] leading-[100%] text-gray-500 mb-4 tracking-[0%]">
          {s.desc}
        </p>
      </div>

      {/* This link will now stay at the bottom of the card */}
      <a href="#" className="text-[#192a55] font-semibold text-sm mt-auto">
        Read more ›
      </a>
    </div>
  ))}
</div>
      </div>
    </section>
  );
}
