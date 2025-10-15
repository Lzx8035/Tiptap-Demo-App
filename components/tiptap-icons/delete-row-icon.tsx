import * as React from "react";
import type { SVGAttributes } from "react";

export function DeleteRowIcon(
  props: SVGAttributes<SVGElement>
): React.ReactElement {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M5 6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6Z" />
      <path d="M3 12h18" />
      <path d="m9 10 4 4" />
      <path d="m13 10-4 4" />
    </svg>
  );
}
