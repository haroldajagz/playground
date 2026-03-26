import { Navigation } from "@/components/navigation";
import { InfiniteScrollGrid } from "@/components/infinite-scroll-grid";

export default function Home() {
  return (
    <>
      <Navigation />
      <div className="pt-[140px] pb-(--spacing-section)">
        <InfiniteScrollGrid />
      </div>
    </>
  );
}
