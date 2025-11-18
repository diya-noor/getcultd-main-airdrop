export interface TableProps {
  title: string;
  type: "gainer" | "loser";
}

export type SortField =
  | "score"
  | "points"
  | "actions"
  | "weeklyDelta"
  | "monthlyDelta"
  | null;
export type SortOrder = "asc" | "desc";

export interface SortIconProps {
  field: SortField;
}
