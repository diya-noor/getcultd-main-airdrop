export const generateAvatar = (userId: string) => {
  const hash = userId
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const colors = [
    "bg-blue-500",
    "bg-purple-500",
    "bg-green-500",
    "bg-red-500",
    "bg-orange-500",
    "bg-yellow-500",
    "bg-indigo-500",
    "bg-pink-500",
  ];
  const color = colors[hash % colors.length];

  const patterns = ["●", "▲", "■", "♦", "★", "●", "▼", "♠"];
  const pattern = patterns[hash % patterns.length];

  return { color, pattern };
};

export const getBadgeForRank = (rank: number) => {
  if (rank === 1)
    return { emoji: "🥇", color: "text-yellow-400", bg: "bg-yellow-400/20" };
  if (rank === 2)
    return { emoji: "🥈", color: "text-gray-300", bg: "bg-gray-300/20" };
  if (rank === 3)
    return { emoji: "🥉", color: "text-orange-400", bg: "bg-orange-400/20" };
  return null;
};
