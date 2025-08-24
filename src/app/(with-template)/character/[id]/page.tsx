import { Character } from "@/features/pages/characters/types/character-card";
import EpisodeCard from "@/features/pages/episodes/components/episode-card";
import Link from "next/link";
import Image from "next/image";

export default async function CharacterPage({ params }: { params: { id: string } }) {
  try {
    const response = await fetch(
      `https://rickandmortyapi.com/api/character/${params.id}`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch character ${params.id}`);
    }

    const character: Character = await response.json();

    const episodeIds = character.episode.map((url) => url.split("/").pop()).join(",");

    const episodesResponse = await fetch(
      `https://rickandmortyapi.com/api/episode/${episodeIds}`,
      { cache: "no-store" }
    );

    if (!episodesResponse.ok) {
      throw new Error("Failed to fetch episodes");
    }

    const episodesData = await episodesResponse.json();
    const episodesArray = Array.isArray(episodesData) ? episodesData : [episodesData];

    return (
      <div className="container mx-auto p-8 mt-20 ">
        <div className="flex flex-col md:flex-row items-start md:items-center mb-10 gap-8">
          <Image src={character.image} alt={character.name} width={340} height={340}                
          className="object-cover rounded-lg shadow-xl transform transition-transform duration-300 hover:scale-110"/>

          <div className="flex-1 border border-gray-300 p-8 shadow-xl bg-white transform transition-transform duration-300 hover:scale-105">
            <h1 className="text-4xl font-bold mb-6">{character.name}</h1>
            <p className="text-lg mb-2"><span className="font-semibold">Status:</span> {character.status}</p>
            <p className="text-lg mb-2"><span className="font-semibold">Species:</span> {character.species}</p>
            <p className="text-lg mb-2"><span className="font-semibold">Gender:</span> {character.gender}</p>
            <p className="text-lg mb-2"><span className="font-semibold">Origin:</span> {character.origin.name}</p>
            <p className="text-lg mb-2"><span className="font-semibold">Location:</span> {character.location.name}</p>
            <p className="text-lg">
              <span className="font-semibold">URL:</span>{" "}
              <Link href={character.url} className="text-blue-500 hover:underline">{character.url}</Link>
            </p>
          </div>
        </div>

        <div className="py-2 pl-2 shadow">
          <h2 className="text-xl font-semibold mb-4">Episodes</h2>
          <div className="flex flex-wrap gap-4 ">
            {episodesArray.map((episode) => (
              <EpisodeCard key={episode.id} episode={episode} />
            ))}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    return (
      <p className="text-red-500 text-center mt-10 text-lg">
        Error loading character: {error instanceof Error ? error.message : "Error"}
      </p>
    );
  }
}
