import Image from "next/image";
import React, { useState } from "react";

export default function SelectStyle({ onUserSelect }) {
  const [selectedValue, setSelectedValue] = useState("");
  const defaultStyles = [
    {
      name: "Realistic",
      image: "/real.jpg",
    },
    {
      name: "Cartoon",
      image: "/cartoon.jpeg",
    },
    {
      name: "Comic",
      image: "/comic.jpg",
    },
    {
      name: "Historic",
      image: "/historic.webp",
    },
    {
      name: "Watercolor",
      image: "/watercolor.webp",
    },
  ];

  const [selectedItem, setSelectedItem] = useState();

  return (
    <div className="mt-7">
      <h2 className="font-bold text-xl text-primary">Style</h2>
      <p className="text-gray-600"> Select your Style</p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 mt-3">
        {defaultStyles.map((item, index) => (
          <div
            key={index}
            className={`relative hover:scale-105 transition-all cursor-pointer rounded-xl ${
              selectedItem == item.name && `border-2 border-primary`
            }`}
          >
            <Image
              src={item.image}
              width={100}
              height={100}
              alt={item.name}
              className="h-60 object-cover rounded-lg w-full"
              onClick={() => {
                setSelectedItem(item.name);
                onUserSelect("selectedStyle", item.name);
              }}
            />
            <h2 className="absolute p-1 bg-black bottom-0 w-full text-white text-center rounded-b-lg">
              {item.name}
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
}
