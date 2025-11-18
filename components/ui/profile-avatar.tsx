"use client";

import Image from "next/image";
import { User } from "lucide-react";
import { useState } from "react";

export function ProfileAvatar({
  username,
  size,
  className,
}: {
  username: string;
  size: number;
  className?: string;
}) {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    return (
      <div
        className={`flex items-center justify-center bg-linear-to-br from-gray-700 to-gray-800 ${className}`}
      >
        <User className="w-1/2 h-1/2 text-gray-400" />
      </div>
    );
  }

  return (
    <Image
      src={`https://unavatar.io/x/${username}`}
      alt="profile"
      width={size}
      height={size}
      className={className}
      onError={() => setImageError(true)}
    />
  );
}
