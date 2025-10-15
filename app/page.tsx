import { motion } from "framer-motion";
import { Phone, ArrowRight, ChevronRight } from "lucide-react";
const GOLD="#C5B08E",GUNMETAL="#1A1C1D",GUNMETAL_LIGHT="#242628",GUNMETAL_DARK="#101112",OFFWHITE="#F5F3EF";
export default function Page(){
 return(<div style={{background:GUNMETAL,color:OFFWHITE,fontFamily:'Palatino Linotype, Palatino, serif'}}>
 <header style={{backgroundColor:'rgba(36,38,40,0.9)'}} className="p-6 flex justify-between items-center">
 <div className='flex items-center gap-3'><img src='/montrose-logo.png' className='w-12'/><div><div style={{color:OFFWHITE}}>MONTROSE</div><div style={{color:GOLD,fontSize:11}}>DEVELOPMENTS GROUP</div></div></div>
 </header>
 <section className='p-10 text-center'><motion.h1 initial={{opacity:0}} animate={{opacity:1}} className='text-4xl font-semibold'>Design-led residences, crafted with precision and permanence.</motion.h1>
 <p className='mt-6 text-lg opacity-80'>We develop high-end homes that embody architectural excellence, craftsmanship, and enduring value.</p></section>
 </div>)
}