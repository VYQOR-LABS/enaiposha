import { useState } from 'react'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-[#eef2ec] bg-white/95 backdrop-blur-md shadow-[0_3px_18px_#102c1b12]">
        <div className="mx-auto flex w-[92%] max-w-[1160px] items-center justify-between gap-4 py-1.5">
          <a className="flex shrink-0 items-center gap-[0.8rem] no-underline" href="#home" aria-label="Enaiposha Girls Senior School home">
            <img className="h-[48px] w-[48px] rounded-full bg-white object-contain transition-transform duration-300 hover:rotate-3 md:h-[58px] md:w-[58px]" src="/assets/logo.webp" alt="Enaiposha Girls Senior School logo" />
            <span className="whitespace-nowrap"><strong className="block text-[0.87rem] leading-[1.2] tracking-[0.02em] text-[#174c32] md:text-[0.95rem]">ENAIPOSHA GIRLS</strong><small className="mt-0.5 block text-[0.67rem] tracking-[0.12em] text-[#5f6b62]">SENIOR SCHOOL</small></span>
          </a>
          <button className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border-0 bg-[#174c32] px-3 py-2 text-xl text-white lg:hidden" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>☰</button>
          <nav className={`${menuOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col items-stretch gap-0 bg-white px-[4%] py-3 shadow-[0_10px_18px_#102c1b12] lg:static lg:flex lg:flex-row lg:items-center lg:gap-2 lg:bg-transparent lg:p-0 lg:shadow-none lg:ml-auto`}>
            {[['home', 'Home'], ['about', 'About Us'], ['academics', 'Our Approach'], ['values', 'Core Values'], ['gallery', 'Gallery']].map(([href, label]) => (
              <a key={href} className="w-full border-b border-[#eef2ec] py-3 text-[0.95rem] font-[650] whitespace-nowrap text-[#243a2c] no-underline transition-colors hover:text-[#2f7049] lg:w-auto lg:border-0 lg:rounded-md lg:px-3 lg:py-2 lg:text-[0.88rem] lg:relative lg:after:absolute lg:after:bottom-0 lg:after:left-3 lg:after:h-px lg:after:w-0 lg:after:bg-[#174c32] lg:after:transition-all lg:hover:bg-[#edf2e9] lg:hover:after:w-[calc(100%-1.5rem)]" href={`#${href}`} onClick={closeMenu}>{label}</a>
            ))}
            <a className="mt-2 w-full rounded-lg bg-[#174c32] px-4 py-3 text-center text-[0.9rem] font-[750] text-white no-underline lg:ml-1 lg:mt-0 lg:w-auto lg:whitespace-nowrap lg:px-4 lg:py-2" href="#contact" onClick={closeMenu}>Contact Us</a>
          </nav>
        </div>
      </header>
    </>
  )
}
