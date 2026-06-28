import ButtonLink from '@/components/ButtonLink';

export default function NotFound() {
  return (
    <section className="container-frame flex min-h-screen flex-col items-center justify-center text-center">
      <p className="eyebrow mb-6">Error 404</p>
      <h1 className="font-display text-7xl font-light text-white sm:text-8xl">
        Out of frame
      </h1>
      <p className="mt-6 max-w-md text-mist">
        The page you&rsquo;re looking for has wandered off set. Let&rsquo;s get
        you back to the gallery.
      </p>
      <div className="mt-10">
        <ButtonLink href="/" variant="solid">
          Return Home
        </ButtonLink>
      </div>
    </section>
  );
}
