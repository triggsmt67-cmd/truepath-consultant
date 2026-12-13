import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Button from "@/components/Button";
import { MountainHeading, Road, Ridgeline } from "@/components/Landscape";

export default function NotFound() {
  return (
    <>
      <Header overHero />
      <main className="montana">
        <MountainHeading label="404 · Page not found" title={<>This road <em>ends here.</em></>}>
          <p>The page you’re looking for may have moved or the link may be out of date.</p>
          <div className="mt-8 flex flex-wrap gap-4 text-base">
            <Button href="/">Back to the homepage</Button>
            <Button variant="secondary" href="/insights">Browse articles</Button>
          </div>
        </MountainHeading>
        <div className="stretch paper mist pt-0">
          <Road bend="end" />
          <Ridgeline horizon="pine" />
        </div>
      </main>
      <Footer compact />
    </>
  );
}
