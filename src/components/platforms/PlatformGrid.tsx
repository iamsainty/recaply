import { platforms } from "@/data/platforms";
import PlatformCard from "./PlatformCard";

export default function PlatformGrid() {
  return (
    <section className="platform-list" aria-label="Create your yearly recap">
      <div className="platform-list-cards">
        {platforms.map((platform) => (
          <PlatformCard key={platform.id} platform={platform} />
        ))}
      </div>
    </section>
  );
}
