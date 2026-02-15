// Generic placeholder for sections
export default function SectionPlaceholder({ title }: { title: string }) {
  return (
    <section className="min-h-[60vh] flex items-center justify-center border-b border-neutral-800">
      <h2 className="text-4xl font-bold text-neutral-300">{title}</h2>
    </section>
  );
}
