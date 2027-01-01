import { ArrowUpRight } from "./icons";

export function AmazonLink({ href, title }: { href?: string; title: string }) {
  if (!href) return null;
  return (
    <a
      className="amazon-link"
      href={href}
      aria-label={`Amazon affiliate link for ${title}`}
      target="_blank"
      rel="sponsored noopener noreferrer"
    >
      Amazon <ArrowUpRight />
    </a>
  );
}
