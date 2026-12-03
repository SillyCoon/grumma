import type { SetStoreFunction } from "solid-js/store";
import type { Text } from "grammar-sdk/exercise";
import { cn } from "ui/utils";
import styles from "./TextPart.module.css";

export type PlaceholderLanguage = "ru" | "en";

const TEXT_PLACEHOLDERS: Record<PlaceholderLanguage, Record<number, string>> = {
  ru: {
    0: "Левая часть предложения ",
    2: " правая часть предложения.",
  },
  en: {
    0: "Left part of the sentence ",
    2: " right part of the sentence.",
  },
} as const;

export const TextPart = (props: {
  text: Text;
  language: PlaceholderLanguage;
  onChange: SetStoreFunction<Text>;
}) => {
  const initialValue = props.text.text;
  const placeholder = () => TEXT_PLACEHOLDERS[props.language][props.text.index];
  return (
    // biome-ignore lint/a11y/useSemanticElements: contentEditable span is required for auto-sizing inline text
    <span
      class={cn(
        "inline-block min-w-5 border-gray-400 border-b outline-none",
        styles.textPart,
      )}
      contentEditable
      role="textbox"
      tabIndex={0}
      aria-label={placeholder()}
      data-placeholder={placeholder()}
      data-empty={props.text.text.trim().length === 0}
      onInput={(e) => {
        props.onChange("text", e.currentTarget.textContent ?? "");
      }}
      onBlur={(event) => {
        if (!(event.currentTarget.textContent ?? "").trim()) {
          event.currentTarget.textContent = "";
        }
      }}
    >
      {initialValue}
    </span>
  );
};
