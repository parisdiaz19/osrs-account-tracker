import { Mode, MODES } from "@/lib/constants";
import Form from "next/form";

type NameInputProps = {
  defaultValue?: string;
  defaultMode?: Mode;
};

export const NameInput = ({
  defaultValue,
  defaultMode = "regular",
}: NameInputProps) => {
  return (
    <Form
      action="/"
      className="flex justify-center m-auto max-w-sm flex-col gap-3"
    >
      <label htmlFor="player" className="sr-only">
        OSRS username
      </label>
      <input
        id="player"
        name="player"
        type="text"
        defaultValue={defaultValue}
        placeholder="Enter your osrs username"
        required
        className="rounded border border-stone-highlight bg-stone px-3 py-2"
      />
      <fieldset className="flex flex-row gap-5.5">
        <legend className="sr-only">Account type</legend>
        {MODES.map(({ value, label }) => (
          <label key={value} className="flex items-center gap-1.5">
            {value !== "regular" && (
              <img src={`/icons/${value}.png`} width={20} height={20} />
            )}
            <input
              type="radio"
              name="mode"
              value={value}
              defaultChecked={value === defaultMode}
            />
            <span>{label}</span>
          </label>
        ))}
      </fieldset>
      <button
        type="submit"
        className="rounded bg-gold px-4 py-2 font-medium text-black hover:bg-yellow"
      >
        Look up player
      </button>
    </Form>
  );
};
