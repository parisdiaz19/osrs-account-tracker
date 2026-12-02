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
      className="mx-auto flex w-full max-w-xl flex-col gap-2 sm:flex-row"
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
        className="stone-frame min-w-0 flex-1 bg-stone px-3 py-2 placeholder:text-chat-stone focus-visible:outline-2 focus-visible:outline-yellow max-sm:flex-none"
      />
      <button
        type="submit"
        className="stone-frame cursor-pointer whitespace-nowrap bg-gold px-5 py-2 font-medium text-black hover:bg-yellow focus-visible:outline-2 focus-visible:outline-yellow"
      >
        Look up player
      </button>
    </Form>
  );
};
