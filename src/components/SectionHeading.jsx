function SectionHeading({ label, eyebrow }) {
  return (
    <div className="text-center space-y-2">
      {eyebrow && (
        <p className="uppercase tracking-[0.3em] text-accent text-xs">
          {eyebrow}
        </p>
      )}
      <h2 className="text-4xl md:text-5xl font-semibold text-white drop-shadow-md">
        {label}
      </h2>
    </div>
  )
}

export default SectionHeading














