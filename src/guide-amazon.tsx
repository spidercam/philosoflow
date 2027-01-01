import { amazonDisclosure, amazonReadingUrl } from "./amazon";
import { AmazonLink } from "./amazon-link";

export function GuideAmazon({ id, title, author, url }: { id: number; title: string; author: string; url: string }) {
  const amazon = amazonReadingUrl(id, title, author, url);
  if (!amazon) return null;
  return (
    <div className="guide-book">
      <AmazonLink href={amazon} title={title} />
      <small>{amazonDisclosure}</small>
    </div>
  );
}
