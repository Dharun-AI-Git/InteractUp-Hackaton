import { lazy, Suspense, type ComponentType } from "react";

type Loader = () => Promise<{ default: ComponentType<Record<string, unknown>> }>;

/** next/dynamic → React.lazy + Suspense (client-only preview, no SSR). */
export default function dynamic(loader: Loader, options?: { loading?: ComponentType }) {
  const Lazy = lazy(loader);
  const Loading = options?.loading ?? (() => null);

  return function DynamicComponent(props: Record<string, unknown>) {
    return (
      <Suspense fallback={<Loading />}>
        <Lazy {...props} />
      </Suspense>
    );
  };
}
