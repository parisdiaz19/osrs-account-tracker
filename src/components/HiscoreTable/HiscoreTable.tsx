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
  <div className="stone-frame overflow-x-auto">
    <table className="w-full border-collapse text-sm sm:text-base">
      <caption className="sr-only">
        {caption}
      </caption>
      <thead>
        <tr className="bg-stone text-gold">
          {columns.map((column, index) => (
            <th
              key={column}
              scope="col"
              className={`whitespace-nowrap px-3 py-2 ${index === 0 ? "text-left" : "text-right"}`}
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
