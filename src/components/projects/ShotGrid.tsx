import Image from "next/image";
import { BrowserFrame } from "@/components/ui";

type Shot = {
  key: string;
  name: string;
  text: string;
  alt: string;
  src: string;
  width: number;
  height: number;
};

export function ShotGrid({ shots, label }: { shots: Shot[]; label: string }) {
  return (
    <ul className={shots.length === 3 ? "shot-grid shot-grid--3" : "shot-grid"}>
      {shots.map((shot) => (
        <li key={shot.key} className="shot">
          <BrowserFrame label={label}>
            <Image
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              sizes="(min-width: 1024px) 38rem, (min-width: 768px) 50vw, 100vw"
              className="shot-img"
            />
          </BrowserFrame>
          <h3 className="shot-name">{shot.name}</h3>
          <p className="shot-text">{shot.text}</p>
        </li>
      ))}
    </ul>
  );
}
