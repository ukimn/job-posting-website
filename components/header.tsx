import React from 'react'
import Image from 'next/image'
import { routes } from '@/lib/data'
import Link from 'next/link'

const Header = () => {
    return (
        <header className='bg-white shadow-sm p-4 justify-between flex items-center'>
            {/* Header */}
            <nav className='flex items-center gap-2'>
                <Image
                    src="/logo.png"
                    alt="Job Board Logo"
                    width={40}
                    height={40}
                />
                <h1 className='text-2xl font-semibold'>Job Board</h1>
            </nav>
            <nav>
                <ul className='flex gap-7'>
                    {routes.map((route) => {
                        return <Link className='hover:text-indigo-600 duration-300 transition-colors' href={route.path} key={route.id}>{route.name}</Link>
                    })}
                </ul>
            </nav>
        </header>
    )
}

export default Header