import type { ComponentPropsWithoutRef } from "react";

type Components = Record<string, React.ComponentType<ComponentPropsWithoutRef<"div">>>;

export function useMDXComponents(components: Components): Components {
  return components;
}
