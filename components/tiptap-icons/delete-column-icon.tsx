import * as React from "react";
import type { SVGAttributes } from "react";

export function DeleteColumnIcon(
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
      <path d="M6 5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5Z" />
      <path d="M12 3v18" />
      <path d="m14 9-4 4" />
      <path d="m10 9 4 4" />
    </svg>
  );
}
