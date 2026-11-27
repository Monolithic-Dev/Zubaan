export type CounterName =
  | "micRequested"
  | "micStarted"
  | "liveFinal"
  | "sampleFinal"
  | "textFinal"
  | "providerError"
  | "timeout"
  | "cancelled"
  | "ttsRequested"
  | "ttsCompleted"
  | "ttsFailed"
  | "staleIgnored";
export function createCounters() {
  const values = {} as Record<CounterName, number>;
  return {
    increment(name: CounterName) {
      values[name] = (values[name] ?? 0) + 1;
    },
    snapshot(): Readonly<Partial<Record<CounterName, number>>> {
      return { ...values };
    },
    reset() {
      for (const name of Object.keys(values) as CounterName[])
        delete values[name];
    },
  };
}
