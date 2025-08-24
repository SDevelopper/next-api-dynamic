import { Episode } from "@/features/pages/episodes/types/episode-card";
import CharacterCard from "@/features/pages/characters/components/character-card";

export default async function EpisodePage({ params }: { params: { id: string } }) {
  try {
    const response = await fetch(
      `https://rickandmortyapi.com/api/episode/${params.id}`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch episode ${params.id}`);
    }

    const episode: Episode = await response.json();

    const characterIds = episode.characters.map((url) => url.split("/").pop()).join(",");

    const charactersResponse = await fetch(
      `https://rickandmortyapi.com/api/character/${characterIds}`,
      { cache: "no-store" }
    );

    if (!charactersResponse.ok) {
      throw new Error("Failed to fetch characters");
    }

    const characters = await charactersResponse.json();
    const charactersArray = Array.isArray(characters) ? characters : [characters];

    return (
      <div className="container mx-auto p-6 mt-20 ">
  <h1 className="text-3xl font-bold mb-4">{episode.name}</h1>

  <div className="grid grid-cols-1 gap-4 mb-6">

    <div className="p-4 border border-gray-300 rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-2">Episode Info</h2>
      <p><span className="font-semibold">Code:</span> {episode.episode}</p>
      <p><span className="font-semibold">Air Date:</span> {episode.air_date}</p>
      <p><span className="font-semibold">Created At:</span> {new Date(episode.created).toLocaleString()}</p>
      <p><span className="font-semibold">URL:</span> <a href={episode.url} className="text-blue-500 hover:underline">{episode.url}</a></p>
    </div>

    <div className="p-4 shadow">
      <h2 className="text-xl font-semibold mb-4">Characters</h2>
      <div className="flex flex-wrap gap-4">
        {charactersArray.map((char) => (
          <CharacterCard key={char.id} character={char} />
        ))}
      </div>
    </div>
    </div>
    </div>
    );
  } catch (error) {
    return (
      <p className="text-red-500 text-center mt-10">
        Error loading episode: {error instanceof Error ? error.message : "Error"}
      </p>
    );
  }
}
