// Shows a dashed "fill me in" hint in development only.
// In production builds it renders nothing, so no broken links ship.
export default function Placeholder({ children, inline = false }) {
  if (!import.meta.env.DEV) return null;
  const Tag = inline ? 'span' : 'div';
  return (
    <Tag className="placeholder" title="Edit src/data/portfolio.js">
      ✎ {children}
    </Tag>
  );
}
