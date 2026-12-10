import Badge from '../ui/Badge.jsx';

export default function PageHeader({
  eyebrow,
  title,
  description,
  assetSrc,
  assetAlt,
  assetObjectPosition,
  layout = 'split',
  imageSide = 'right',
  children,
  visual,
}) {
  const photo = assetSrc ? (
    <img
      src={assetSrc}
      alt={assetAlt}
      className="absolute inset-0 h-full w-full object-cover"
      style={{ objectPosition: assetObjectPosition }}
      fetchPriority="high"
    />
  ) : null;

  const heading = (
    <div className="w-full min-w-0 max-w-xl">
      {eyebrow ? <Badge className="eyebrow-on-dark mb-5">{eyebrow}</Badge> : null}
      <h1 id="page-title" className="page-title font-bold text-slate-50">{title}</h1>
      <p className="mt-6 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">{description}</p>
      {children ? <div className="mt-8">{children}</div> : null}
    </div>
  );

  if (layout === 'cover') {
    return (
      <section className="relative isolate flex min-h-[calc(100svh-5rem)] items-center overflow-hidden bg-text" aria-labelledby="page-title">
        {photo}
        <div className="contact-hero-scrim absolute inset-0" aria-hidden="true" />
        <div className="section-shell relative z-10 py-16 sm:py-20">{heading}</div>
      </section>
    );
  }

  return (
    <section
      className={imageSide === 'left' ? 'page-hero-split page-hero-split--image-left' : 'page-hero-split'}
      aria-labelledby="page-title"
    >
      <div className="page-hero-copy">{heading}</div>
      <div className="page-hero-media">{visual ?? photo}</div>
    </section>
  );
}
