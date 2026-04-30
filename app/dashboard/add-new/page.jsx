import React from "react";
import SelectTopic from "./_components/SelectTopic";

export default function AddNew() {
  return (
    <div>
      <div className="md:px-10">
        <h1 className="font-bold text-4xl text-primary text-center">Add New</h1>
        <div className="mt-10 shadow-md p-10">
          <SelectTopic />
          {/* select Style */}
          {/* {Select Duration} */}
          {/* Create Button */}
        </div>
      </div>
    </div>
  );
}
