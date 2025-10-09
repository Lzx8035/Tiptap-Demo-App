"use client";

import { useRouter } from "next/navigation";
import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";

export default function Home() {
  const router = useRouter();
  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="flex justify-center items-center gap-4 mb-8">
        <span className="text-2xl font-bold">Tiptap Editor Demo</span>
        <button
          type="button"
          className="text-blue-500 text-sm underline"
          onClick={() => router.push("/full-screen-sample")}
        >
          Full Screen Sample
        </button>
      </div>
      <div className="max-w-4xl mx-auto">
        <SimpleEditor />
      </div>
    </div>
  );
}
