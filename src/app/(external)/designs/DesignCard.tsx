import Image from 'next/image';
import Link from 'next/link';
import type { DesignSummary } from './design-data';

const garmentSuffix = / (Hoodie|T-Shirt|Crewneck|Sticker|Longsleeve|Zip-Up)$/;

interface DesignCardProps {
  design: DesignSummary;
  eager?: boolean;
}

export default function DesignCard({ design, eager = false }: DesignCardProps) {
  const title = design.name.replace(garmentSuffix, '');
  const className =
    design.category === 'Stickers'
      ? 'designs-tile designs-tile-sticker'
      : 'designs-tile';

  return (
    <Link
      href={`/designs/${design.id}`}
      className={className}
      data-design={design.id}
    >
      <div className="designs-tile-image-wrap">
        <Image
          src={design.previewImage ?? design.imgs[0]}
          alt={design.name}
          fill
          loading={eager ? 'eager' : 'lazy'}
          className="designs-tile-image"
          sizes="(max-width: 639px) calc((100vw - 48px) / 2), (max-width: 1023px) calc((100vw - 82px) / 2), (max-width: 1384px) calc((100vw - 126px) / 4), 316px"
        />
        <h2 className="designs-tile-title">{title}</h2>
      </div>
    </Link>
  );
}
