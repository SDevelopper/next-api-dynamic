import EpisodeCard from "@/features/pages/episodes/components/episode-card";
import { Episode, EpisodeResponse } from "@/features/pages/episodes/types/episode-card";

export default async function Episodes() {
  const response = await fetch(`https://rickandmortyapi.com/api/episode`);
  const data: EpisodeResponse = await response.json();
  console.log(data);

  const episodes: Episode[] = data.results;


  return (
  <div className="flex justify-center py-25 px-4 bg-cyan-400 min-h-screen">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-[1200px] w-full">
      {episodes.map((episode: Episode) => (
        <EpisodeCard key={episode.id} episode={episode} />
      ))}
    </div>
  </div>
);
}
