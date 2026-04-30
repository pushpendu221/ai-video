import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";

export default function EmptyList() {
  return (
    <div>
      <div className="flex flex-col items-center p-5 py-24 mt-10 border-2 border-dotted">
        <h1>Opps! You didn't add any video.Lets Create One</h1>
        <Link href="/dashboard/add-new">
          <Button className={"cursor-pointer"}>Create New Video</Button>
        </Link>
      </div>
    </div>
  );
}
