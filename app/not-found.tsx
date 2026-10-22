import { PlainHero } from "@/components/page-hero";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <PlainHero accent="Om Swastiastu" title="This page has moved on" lede="The page you were looking for doesn’t exist — but the energy is still here." />
      <section className="section">
        <div className="shell flex flex-wrap gap-3">
          <Button href="/">Back home</Button>
          <Button href="/the-ashram" variant="ghost">
            The Ashram
          </Button>
          <Button href="/retreats" variant="ghost">
            Retreats
          </Button>
        </div>
      </section>
    </>
  );
}
