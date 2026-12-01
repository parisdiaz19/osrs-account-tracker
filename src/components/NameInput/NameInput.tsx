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
      <button
        type="submit"
        className="rounded bg-gold px-4 py-2 font-medium text-black hover:bg-yellow"
      >
        Look up player
      </button>
    </Form>
  );
};
