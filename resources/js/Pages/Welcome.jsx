import { Link } from '@inertiajs/react'
import React from 'react'

export default function Welcome() {
  return (
    <div className='flex items-center justify-center h-screen'>
      <Link href={route("gold")} className="p-4 text-white bg-black rounded-full">Gold Calulator</Link>
    </div>
  )
}
