import type { Metadata } from 'next';

import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import doorman from '@/public/illustrations/mascot/juni-doorman.webp';

import { LoginForm } from './_components/LoginForm';

export const metadata: Metadata = {
  title: 'Вход — Juniors Bootcamp',
  robots: { index: false }
};

const LoginPage = async ({ searchParams }: PageProps<'/login'>) => {
  const params = await searchParams;
  const oauth =
    params.oauth === 'success' || params.oauth === 'cancelled' || params.oauth === 'error'
      ? params.oauth
      : null;

  return (
    <main className='relative grid min-h-dvh content-center p-6 pt-20 lg:grid-cols-2 lg:content-stretch lg:gap-6 lg:pt-6'>
      <div className='flex flex-col items-start lg:relative lg:min-h-140 lg:overflow-hidden lg:rounded-44 lg:bg-(--color-neutral-900) lg:p-10 lg:text-white dark:lg:bg-black'>
        <div className='absolute inset-0 hidden bg-[url(/images/textures/js.svg)] bg-cover opacity-30 lg:block' />
        <div className='absolute inset-x-6 top-6 flex items-center justify-between gap-4 lg:relative lg:inset-auto lg:w-full'>
          <span className='hidden font-pixelify-sans text-[30px] font-bold lg:block'>
            juniorsbootcamp
          </span>
          <Button
            asChild
            className='focus-visible:ring-foreground lg:border-white/40 lg:bg-white/10 lg:text-white lg:hover:bg-white/20 lg:focus-visible:ring-white'
            variant='ghost'
          >
            <Link href='/'>
              <ArrowLeft aria-hidden='true' /> На главную
            </Link>
          </Button>
        </div>
        <p className='relative z-10 mt-8 hidden text-[clamp(2.75rem,4.1vw,4.125rem)] leading-none font-black uppercase lg:block'>
          Место для
          <br />
          твоей практики
        </p>
        <Image
          alt='Джуни-швейцар'
          className='mx-auto h-40 w-auto object-contain lg:absolute lg:right-0 lg:bottom-0 lg:mx-0 lg:h-auto lg:w-[69%]'
          fetchPriority='high'
          loading='eager'
          sizes='(min-width: 1024px) 35vw, 180px'
          src={doorman}
        />
      </div>
      <div className='grid items-center justify-items-center gap-6 px-2 pt-6 pb-2 text-center lg:grid-rows-[1fr_auto_1fr] lg:pt-2'>
        <section aria-labelledby='login-title' className='w-full max-w-96 lg:row-start-2'>
          <h1 className='text-[32px]/tight font-extrabold lg:text-[44px]/tight' id='login-title'>
            Привет, легенда!
          </h1>
          <p className='mt-3 mb-7 text-[18px]/7'>Войди, чтобы добавлять свои проекты в профиль.</p>
          <LoginForm
            oauth={oauth}
            returnTo={typeof params.returnTo === 'string' ? params.returnTo : null}
          />
        </section>
        <p className='self-end text-[14px] lg:row-start-3'>
          Впервые здесь? Аккаунт создастся при первом входе.
        </p>
      </div>
    </main>
  );
};

export default LoginPage;
