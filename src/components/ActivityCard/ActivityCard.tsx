import { ActivityCardProps } from "./ActivityCard.types";

export const ActivityCard = ({ id, name, rank, score }: ActivityCardProps) => {
  return (
    <tr className="border-b border-stone-highlight bg-panel">
      <td className="p-3.5">{name}</td>
      <td className="p-3.5 text-right tabular-nums">{rank.toLocaleString()}</td>
      <td className="p-3.5 text-right tabular-nums">
        {score.toLocaleString()}
      </td>
    </tr>
  );
};
