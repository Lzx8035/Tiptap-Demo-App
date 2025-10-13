import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";

export default function Page() {
  return (
    <div style={{ margin: 0, padding: 0, height: "100vh", overflow: "hidden" }}>
      <SimpleEditor showHtmlDisplay={false} fullScreen={true} />
    </div>
  );
}
