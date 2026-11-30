type HiscoreTableProps = {
  caption: string;
  columns: string[];
  children: React.ReactNode;
};

export const HiscoreTable = ({
  caption,
  columns,
  children,
}: HiscoreTableProps) => (
  <table className="w-full max-w-3xl m-auto border-collapse">
    <caption className="p-3.5 text-left font-display text-gold">
      {caption}
    </caption>
    <thead>
      <tr className="bg-stone text-gold">
        {columns.map((column, index) => (
          <th
            key={column}
            scope="col"
            className={`p-3.5 ${index === 0 ? "text-left" : "text-right"}`}
          >
            {column}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>{children}</tbody>
  </table>
);
