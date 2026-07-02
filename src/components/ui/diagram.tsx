type DiagramProps = {
  children: string;
  label?: string;
};

export function Diagram({ children, label }: DiagramProps) {
  return (
    <figure>
      <pre className="diagram" aria-label={label}>
        {children.trim()}
      </pre>
      {label ? (
        <figcaption className="mt-2 text-sm text-muted">{label}</figcaption>
      ) : null}
    </figure>
  );
}
