import React from "react";
import { Film } from "lucide-react";

export default function Header() {
  return (
    <header className="text-center mt-10">
      <div className="flex justify-center items-center text-4xl font-bold text-white">
        <div className="text-red-600">
        <h1> iFlix Movie </h1>
        </div>
      </div>
    </header>
  );
}
