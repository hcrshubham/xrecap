"use client"
import React, { useEffect,useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from './ui/button'
import Image from 'next/image'
function HeroSection() {
   
    

  return (
    <section className='w-full pb-16 pt-36 md:pb-24 md:pt-48'>
        <div className='space-y-6 text-center'>
            <div className='space-y-6 mx-auto'>
                <div className="mx-auto mb-5 flex w-fit items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">
                  <Sparkles className="h-4 w-4" /> Modern AI workspace
                </div>
                <h1 className='text-5xl font-bold leading-[0.95] tracking-tight text-white md:text-6xl lg:text-7xl xl:text-8xl'>
                      One Platform Endless 
                    <br/>
                    <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">AI Possibilities</span>
                </h1>
                <p className='mx-auto max-w-[600px] text-muted-foreground md:text-xl'>
                No more searching everywhere get instant access to the most powerful AI tools
                </p>
            </div>

            <div className='flex justify-center space-x-4'> 
                <Link href='/onboarding'>
                  <Button size="lg" className="px-8"> Get Started <ArrowRight className="h-4 w-4" /></Button>
                </Link>
                
            </div>
            
        </div>
    </section>
  )
}

export default HeroSection