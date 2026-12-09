import { splitRichParagraphs } from "@/utils/format";

export function RichTextBlocks({
  content,
  className = "space-y-4 text-[#33403a] leading-relaxed",
}: {
  content?: string | null;
  className?: string;
}) {
  const paragraphs = splitRichParagraphs(content);
  if (paragraphs.length === 0) return null;

  return (
    <div className={className}>
      {paragraphs.map((block, index) => {
        if (block.startsWith("## ")) {
          return (
            <h3 key={index} className="pt-2 text-xl font-semibold text-[#0f1412]">
              {block.replace(/^##\s+/, "")}
            </h3>
          );
        }
        if (block.startsWith("- ")) {
          const items = block
            .split(/\r?\n/)
            .map((line) => line.replace(/^-\s+/, "").trim())
            .filter(Boolean);
          return (
            <ul key={index} className="list-disc space-y-1.5 pl-5">
              {items.map((item, itemIdx) => (
                <li key={itemIdx}>{item}</li>
              ))}
            </ul>
          );
        }
        return <p key={index}>{block}</p>;
      })}
    </div>
  );
}
