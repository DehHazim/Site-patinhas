import dogsImg from '../../public/about-1.png'
import catsImg from '../../public/about-2.png'
import Image from 'next/image'
import { Check, MapPin } from "lucide-react";
import { WhatsappLogoIcon } from '@phosphor-icons/react/dist/ssr';

export function About() {

    return(
        <section className="bg-amber-100 py-16">
           
           <div className="container px-4 mx-auto">

            <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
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

                 <div className='absolute w-40 h-40 right-4 -bottom-8 border-4 rounded-lg overflow-hidden border-white'>
                <Image 
                    src={catsImg}
                    alt='foto de um gato laranja'
                    fill
                    quality={100}
                    priority
                />

                </div>

            </div>

                <div className='space-y-6 mt-10'>
                <h2 className='text-4xl font-bold'>Sobre</h2>

                <p>"Chegará o dia em que o homem conhecerá o íntimo dos animais, neste dia um crime contra um animal será considerado um crime contra a própria humanidade", Leonardo da Vinci</p>

                <ul className='space-y-4'>
                    <li className='flex items-center gap-2'>
                        <Check className="text-red-500 w-5 h-5" />
                        Aberto desde 2006
                    </li>
                    <li className='flex items-center gap-2'>
                        <Check className="text-red-500 w-5 h-5" />
                        Equipe com mais de 10 veterinários
                    </li>
                    <li className='flex items-center gap-2'>
                        <Check className="text-red-500 w-5 h-5" />
                        Qualidade é nossa prioridade
                    </li>

                </ul>

                <div className='flex gap-2'>
                    <a href="a" className='bg-red-500 text-white flex items-center justify-center w-fit gap-2 px-4 py-2 rounded-md'>
                    <WhatsappLogoIcon className='w-5 h-5 text-white'/>
                    Contato via Whatsapp
                    </a>

                    <a href="a" className='flex items-center justify-center w-fit gap-2 px-4 py-2 rounded-md'>
                    <MapPin className='w-5 h-5 text-black'/>
                    Endereço da Loja
                    </a>
                </div>
                </div>
            </div>
             

            </div>
        </section>
    )

}