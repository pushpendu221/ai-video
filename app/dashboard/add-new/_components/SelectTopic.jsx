"use client";
import React, { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function SelectTopic({ onUserSelect }) {
  const [selectedValue, setSelectedValue] = useState("");

  const options = [
    "Custom Prompt",
    "Random AI Story",
    "Scary Story",
    "Fun Facts",
    "Motivational",
    "Historical Facts",
    "Bed Time Story",
  ];
  return (
    <div>
      <h2 className="font-bold text-xl text-primary">Content</h2>
      <p className="text-gray-600"> What is the topic of the video?</p>
      <Select
        onValueChange={(value) => {
          setSelectedValue(value);
          value !== "Custom Prompt" && onUserSelect("topic", value);
        }}
      >
        <SelectTrigger className="w-full p-6 mt-2 text-lg">
          <SelectValue placeholder="Content Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {options.map((option, index) => (
              <SelectItem key={index} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
        {selectedValue === "Custom Prompt" && (
          <Textarea
            onChange={(e) => {
              onUserSelect("topic", e.target.value);
            }}
            placeholder="Enter your custom prompt based the topic you want to generate video"
            className="mt-2"
          />
        )}
      </Select>
    </div>
  );
}
