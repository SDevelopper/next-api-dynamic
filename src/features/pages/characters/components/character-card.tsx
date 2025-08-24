import Link from "next/link";
import { Character } from '@/features/pages/characters/types/character-card';

interface CharacterCardProps {
  character: Character;
}

const titleColors = [
  { text: "text-red-500", bg: "hover:bg-red-100" },
  { text: "text-blue-500", bg: "hover:bg-blue-100" },
  { text: "text-green-500", bg: "hover:bg-green-100" },
  { text: "text-purple-500", bg: "hover:bg-purple-100" },
  { text: "text-pink-500", bg: "hover:bg-pink-100" },
];

export default function CharacterCard({ character }: CharacterCardProps) {

  const randomColor = titleColors[Math.floor(Math.random() * titleColors.length)];

  return (
    <Link href={`/character/${character.id}`}>
      <div
        className={`border-2 border-gray-300 rounded-2xl p-6 w-72 h-80 flex flex-col justify-between mx-auto
                    ${randomColor.bg} hover:shadow-lg hover:scale-105 transition-transform transition-shadow duration-300 bg-white`}
      >
        <h2 className={`text-xl font-bold ${randomColor.text}`}>{character.name}</h2>
        <img
          src={character.image}
          alt={character.name}
          className="w-full h-40 object-cover rounded-md my-2"
        />
        <div>
          <p className="text-gray-700 mb-1">
            <span className="font-semibold">Status: </span>{character.status}
          </p>
          <p className="text-gray-500">
            <span className="font-semibold">Species: </span>{character.species}
          </p>
        </div>
      </div>
    </Link>
  );
}
