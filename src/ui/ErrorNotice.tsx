import type { ErrCode, Locale } from "../domain/types";
import { enIN } from "../i18n/en-IN";
import { hiIN } from "../i18n/hi-IN";
export function ErrorNotice({
  code,
  locale,
}: {
  code: ErrCode | null;
  locale: Locale;
}) {
  if (!code) return null;
  const key = `voice.${code.toLowerCase()}` as keyof typeof enIN;
  return (
    <p role="alert" className="notice">
      {(locale === "hi-IN" ? hiIN : enIN)[key] ?? enIN["voice.unsupported"]}
    </p>
  );
}
