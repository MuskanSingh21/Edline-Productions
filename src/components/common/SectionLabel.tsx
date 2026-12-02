interface SectionLabelProps {
  children: string;
}

const SectionLabel = ({ children }: SectionLabelProps) => {
  return (
    <div className="section-label">
      <span>{children}</span>
      <span className="section-label__line" />
    </div>
  );
};

export default SectionLabel;