'use client';

import Layout from "@/app/layout";
import React from "react";

export default function Home() {

  React.useEffect(() => {
    fetch("/api/getUser").then((res) => res.json()).then((data) => {
      console.log(data);
    });
  }, []);

  return (
    <div>
      <h1>Home</h1>
      Welcome!
    </div>
  );
}