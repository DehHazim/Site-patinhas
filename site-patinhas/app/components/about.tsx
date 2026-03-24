import dogsImg from '../../public/about-1.png'
import catsImg from '../../public/about-2.png'
import Image from 'next/image'

export function About() {

    return(
        <section className="bg-amber-100 py-16">
           
           <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className='relative'>
            <div className='relative w-full h-[500px] rounded-3xl overflow-hidden'>
                <Image 
                    src={dogsImg}
                    alt='foto de um gato e um cachorro'
                    fill
                    quality={100}
                    className='object-cover hover:scale-110 duration-300'
                    priority
                />
            </div>

            <div className='absolute w-40 h-40 right-4 -bottom-8 border-4 rounded-lg overflow-hidden'>
                <Image 
                    src={catsImg}
                    alt='foto de um gato laranja'
                    fill
                    quality={100}
                    priority
                />
            </div>
            </div>

           </div>
        </section>
    )

}