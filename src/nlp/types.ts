export type ParseValue<T> =
  | {
      status: "MATCH";
      value: T;
      span: { value: T; start: number; end: number };
    }
  | { status: "AMBIGUOUS" | "UNSUPPORTED" | "MISSING"; reason: string };
