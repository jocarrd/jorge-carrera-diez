import Image from "next/image";

export type Plate = {
  key: string;
  name: string;
  text: string;
  alt: string;
  src: string;
  width: number;
  height: number;
};

export function Plates({ columns }: { columns: Plate[][] }) {
  return (
    <div className="plates">
      {columns.map((plates) => (
        <div key={plates[0].key} className="plates-column">
          {plates.map((plate) => (
            <figure key={plate.key}>
              <Image
                src={plate.src}
                alt={plate.alt}
                width={plate.width}
                height={plate.height}
                sizes="(min-width: 1024px) 40rem, 100vw"
                className="plate-img"
              />
              <figcaption>
                <h3 className="plate-name">{plate.name}</h3>
                <p className="plate-text">{plate.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      ))}
    </div>
  );
}
