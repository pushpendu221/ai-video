"use Client";
import React, { useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function SelectDuration({ onUserSelect }) {
  const [selectedValue, setSelectedValue] = useState("");
  return (
    <div className="mt-7">
      <h2 className="font-bold text-xl text-primary">Duration</h2>
      <p className="text-gray-600"> Select Duration</p>
      <Select
        onValueChange={(value) => {
          setSelectedValue(value);
          onUserSelect("duration", value);
        }}
      >
        <SelectTrigger className="w-full p-6 mt-2 text-lg">
          <SelectValue placeholder="Select Duration" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="30 seconds">30 Seconds</SelectItem>
            <SelectItem value="60 seconds">60 Seconds</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
