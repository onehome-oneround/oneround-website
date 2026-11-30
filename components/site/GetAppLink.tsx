"use client";

import type { ReactNode } from "react";
import { GET_APP_PATH } from "./links";
import { track } from "./track";

/* Every "Get the app" button: one device-aware link plus a tracked click. */
export default function GetAppLink({
  children,
  className,
  placement,
}: {
  children: ReactNode;
  className?: string;
  placement: string;
}) {
  return (
    <a
      href={GET_APP_PATH}
      className={className}
      onClick={() => track("get_app_click", { placement })}
    >
      {children}
    </a>
  );
}
