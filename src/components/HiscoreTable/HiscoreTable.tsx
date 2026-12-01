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
  <div className="w-full overflow-x-auto rounded-xl">
    <table className="w-full min-w-max border-collapse text-sm sm:text-base">
      <caption className="px-3 py-3 text-left font-display text-gold sm:p-3.5">
        {caption}
      </caption>
      <thead>
        <tr className="bg-stone text-gold">
          {columns.map((column, index) => (
            <th
              key={column}
              scope="col"
              className={`whitespace-nowrap px-3 py-2.5 sm:p-3.5 ${index === 0 ? "text-left" : "text-right"}`}
            >
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  </div>
);
