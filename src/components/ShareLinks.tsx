import {
  BiLogoLinkedinSquare,
  BiLogoTwitter,
  BiLogoWhatsapp,
} from "react-icons/bi";
import type { Dictionary } from "../lib/i18n";

type Props = { title: string; url: string; t: Dictionary };

export function ShareLinks({ title, url, t }: Props) {
  const text = encodeURIComponent(title);
  const link = encodeURIComponent(url);
  const options = [
    {
      name: "X",
      icon: BiLogoTwitter,
      href: `https://x.com/intent/tweet?text=${text}&url=${link}`,
    },
    {
      name: "LinkedIn",
      icon: BiLogoLinkedinSquare,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${link}`,
    },
    {
      name: "WhatsApp",
      icon: BiLogoWhatsapp,
      href: `https://api.whatsapp.com/send?text=${text}%0A${link}`,
    },
  ];

  return (
    <ul className="flex flex-wrap items-center gap-2">
      {options.map(({ name, icon: Icon, href }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.shareOn} ${name}`}
            className="grid h-12 w-12 place-content-center rounded-md border border-zinc-200 bg-zinc-100 text-2xl dark:border-zinc-800 dark:bg-primary-bg"
          >
            <Icon aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
