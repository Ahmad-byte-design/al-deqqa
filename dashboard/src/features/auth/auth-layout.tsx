import aldeqqaLogo from '@/assets/logoAldeqqa.svg'

type AuthLayoutProps = {
  children: React.ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className='grid min-h-svh place-items-center bg-muted/50 px-4 py-8 sm:px-6'>
      <div className='flex w-full max-w-md flex-col gap-7'>
        <header className='flex items-center justify-center gap-3'>
          <img
            src={aldeqqaLogo}
            alt=''
            className='size-12 rounded-lg object-cover'
          />
          <div className='text-start'>
            <h1 className='text-2xl leading-tight font-bold'>علدقة</h1>
            <p className='mt-1 text-sm text-muted-foreground'>لوحة التحكم</p>
          </div>
        </header>
        {children}
      </div>
    </main>
  )
}
