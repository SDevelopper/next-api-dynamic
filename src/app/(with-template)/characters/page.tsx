import CharacterCard from "@/features/pages/characters/components/character-card";
import { Character, CharacterResponse } from "@/features/pages/characters/types/character-card";

export default async function CharactersPage() {
  const response = await fetch(`https://rickandmortyapi.com/api/character`);
  const data: CharacterResponse = await response.json();
  console.log(data);

  const characters: Character[] = data.results;
  
  return (
    <div className="flex justify-center py-25 px-4 bg-orange-400 min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-[1200px] w-full">
        {characters.map((character: Character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>
    </div>
  );
}
