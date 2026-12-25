type Props = { number: string; heading: string; text: string; dark?: boolean };

/** Numbered heading block shared by the five infrastructure sections. */
export function SectionIntro({ number, heading, text, dark = false }: Props) {
  return (
    <>
      <p aria-hidden className={`flex items-center gap-4 font-display text-2xl font-semibold ${dark ? "text-white" : "text-royal"}`}>
        {number}
        <span className={`h-px w-16 ${dark ? "bg-white/50" : "bg-royal/40"}`} />
      </p>
      <h2 className={`heading-2 mt-6 ${dark ? "text-white" : ""}`}>{heading}</h2>
      <p className="lead mt-6">{text}</p>
    </>
  );
}
