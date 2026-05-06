"use client";
import React, { useState } from "react";
import SelectTopic from "./_components/SelectTopic";
import SelectStyle from "./_components/SelectStyle";
import SelectDuration from "./_components/SelectDuration";
import { Button } from "@/components/ui/button";
import axios from "axios";

export default function AddNew() {
  const [formData, setFormData] = useState([]);
  const [loading, setLoading] = useState(false);
  const onCreateNewVideoHandler = () => {
    getVideoScript();
  };
  const onHandleInputChange = (FieldName, FieldValue) => {
    // console.log("fieldName", FieldName);
    // console.log("FieldValue", FieldValue);
    setFormData((prev) => ({ ...prev, [FieldName]: FieldValue }));
  };

  //get Video Script
  const getVideoScript = async () => {
    if (loading) return; // prevent duplicate calls
    try {
      setLoading(true);

      const prompt =
        "Write a script to generate a " +
        formData.duration +
        " video on topic: " +
        formData.topic +
        " along with AI image prompt in " +
        formData.selectedStyle +
        " format for each scene and give me result in JSON format with imagePrompt and ContextText as field. No plain Text.Return ONLY valid JSON.Do NOT wrap in markdown.Do NOT use ```json.";

      console.log("prompt", prompt);

      const res = await axios.post("/api/get-video-script", {
        prompt,
        provider: "openrouter",
      });

      console.log(res.data);
    } catch (err) {
      console.error("Frontend error:", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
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
          <Button
            className="m-10 w-full"
            onClick={onCreateNewVideoHandler}
            disabled={loading}
          >
            {loading ? "Generating..." : "Create Short Video"}
          </Button>
        </div>
      </div>
    </div>
  );
}
