import RickAndMorty3 from '@/assets/RickAndMorty3.webp'
import Image from 'next/image'
import Link from 'next/link'

export default function Hero() {
  return (
    <div className="w-full h-screen relative">
      <Image src={RickAndMorty3} alt="Rick and Morty" fill className="object-cover" />

      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                      w-96 h-40 bg-black/30 flex items-center justify-center gap-5 rounded-xl p-6 backdrop-blur-sm">
        <Link 
          href="/episodes" 
          className="border-2 border-white px-6 py-3 rounded-lg text-white 
                     bg-black/50 hover:bg-black/60 transition transform hover:scale-110">
          Episodes
        </Link>
        <Link 
          href="/characters" 
          className="border-2 border-white px-6 py-3 rounded-lg text-white 
                     bg-black/50 hover:bg-black/60 transition transform hover:scale-110">
          Characters
        </Link>
      </div>
    </div>
  )
}
