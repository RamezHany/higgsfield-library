export function CodeBlock({ label, code }: { label: string; code: string }) {
  return (
    <div className="code-block">
      <div className="code-block__label">{label}</div>
      <pre>
        <code>{code.trim()}</code>
      </pre>
    </div>
  );
}
