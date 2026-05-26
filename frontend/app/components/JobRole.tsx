"use client";

import { type ChangeEvent } from "react";

type JobRoleProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function JobRole({
  value,
  onChange,
}: JobRoleProps) {

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className="mt-4">
      <input
        type="text"
        placeholder="Enter target job role (e.g. Frontend Developer)"
        value={value}
        onChange={handleChange}
        className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
      />
    </div>
  );
}