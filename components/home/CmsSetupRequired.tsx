type CmsSetupRequiredProps = {
  title: string;
  description: string;
  items: string[];
};

export function CmsSetupRequired({ title, description, items }: CmsSetupRequiredProps) {
  return (
    <main className="grid min-h-screen place-items-center bg-shell px-4 text-ink">
      <section className="w-full max-w-2xl rounded-lg border border-line bg-white p-6 shadow-soft">
        <h1 className="text-3xl font-black">{title}</h1>
        <p className="mt-3 text-sm leading-6 text-stone-600">{description}</p>
        <ul className="mt-6 space-y-3">
          {items.map((item) => (
            <li className="rounded-md border border-line bg-shell px-4 py-3 text-sm font-semibold" key={item}>
              {item}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
