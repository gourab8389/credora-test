import { cn } from '@/lib/utils'
import Image from 'next/image'

interface LogoProps {
  width?: number
  height?: number
  className?: string
}

const Logo = ({ width=40, height=40, className }: LogoProps) => {
  return (
    <div className={cn(className, "flex items-center gap-2")}>
      <Image src="/logo.svg" alt="Logo" width={width} height={height} />
      <h1 className='font-satoshi font-bold text-white text-2xl'>Credora</h1>
    </div>
  )
}

export default Logo
