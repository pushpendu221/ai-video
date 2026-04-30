"use client";
import { Button } from "@/components/ui/button";
import React, { useState } from "react";
import EmptyList from "./_components/EmptyList";
import Link from "next/link";

export default function DashBoard() {
  const [videoList, setVideoList] = useState([]);
  return (
    <div>
      <div className="flex justify-between items-center p-10">
        <div className="font-bold text-2xl text-primary">DashBoard</div>
        <Link href="/dashboard/add-new">
          <Button>+ Add New</Button>
        </Link>
      </div>
      {/* Empty State*/}
      {videoList.length === 0 && <EmptyList />}
    </div>
  );
}
