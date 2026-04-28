"use client";
import { db } from "@/configs/db";
import { Users } from "@/configs/scheme";
import { useUser } from "@clerk/nextjs";
import { eq } from "drizzle-orm";
import React, { useEffect } from "react";

export default function Provider({ children }) {
  const { user } = useUser();
  console.log(user);
  useEffect(() => {
    user && isNewUser();
  }, [user]);
  const isNewUser = async () => {
    const result = await db
      .select()
      .from(Users)
      .where(eq(Users.email, user?.primaryEmailAddress?.emailAddress));
    if (!result[0]) {
      await db.insert(Users).values({
        name: user?.fullName,
        email: user?.primaryEmailAddress?.emailAddress,
        image: user?.imageUrl,
        subscription: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });
    }
  };

  return <div>{children}</div>;
}
