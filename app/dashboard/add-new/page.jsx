"use client";
import React, { useState } from "react";
import SelectTopic from "./_components/SelectTopic";
import SelectStyle from "./_components/SelectStyle";
import SelectDuration from "./_components/SelectDuration";
import { Button } from "@/components/ui/button";

export default function AddNew() {
  const [formData, setFormData] = useState([]);

  const onHandleInputChange = (FieldName, FieldValue) => {
    console.log("fieldName", FieldName);
    console.log("FieldValue", FieldValue);
    setFormData((prev) => ({ ...prev, [FieldName]: FieldValue }));
  };
  return (
    <div>
      <div className="md:px-10">
        <h1 className="font-bold text-4xl text-primary text-center">Add New</h1>
        <div className="mt-10 shadow-md p-10">
          <SelectTopic onUserSelect={onHandleInputChange} />
          {/* select Style */}
          <SelectStyle onUserSelect={onHandleInputChange} />
          {/* {Select Duration} */}
          <SelectDuration onUserSelect={onHandleInputChange} />
          {/* Create Button */}
          <Button className="m-10 w-full">Create Short Video</Button>
        </div>
      </div>
    </div>
  );
}
