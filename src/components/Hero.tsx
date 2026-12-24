export default function Hero() {
  return (
    <section className="bg-[linear-gradient(110deg,#0d3524b8_0%,#174c32a8_48%,#174c3270_100%),url('/assets/students-academic.jpg')] bg-cover bg-[center_38%] text-white" id="home">
      <div className="mx-auto w-[92%] max-w-[1160px]"><div className="max-w-[760px] py-16 md:py-[clamp(4rem,9vw,7.5rem)]">
        <div className="hero-enter text-[0.76rem] font-extrabold uppercase tracking-[0.18em] text-[#e8c96a]">Welcome to Enaiposha Girls Senior School</div>
        <h1 className="hero-enter-delay my-[0.8rem] mb-5 text-[clamp(2.5rem,6vw,4.8rem)] leading-[1.04] tracking-[-0.04em]">Empowering Girls.<br />Inspiring Excellence.</h1>
        <p className="hero-enter-delay max-w-[620px] text-[clamp(1rem,2vw,1.2rem)] text-[#eef5ef]">We are committed to moulding Godly, innovative, responsible and self-reliant young women who can contribute positively to national unity and development.</p>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-[0.78rem] font-semibold text-[#dbe8df]">
          <span>Faith • Learning • Responsibility • Excellence</span>
          <span>C2 Public Girls Boarding School • Naivasha</span>
        </div>
        <div className="hero-enter-delay mt-7 flex flex-wrap gap-3">
          <a className="inline-block rounded-lg border-2 border-transparent bg-[#e8c96a] px-5 py-[0.85rem] font-[750] text-[#193d28] no-underline transition-opacity hover:opacity-90" href="#about">Discover Our School</a>
          <a className="inline-block rounded-lg border-2 border-[#ffffffa6] px-5 py-[0.85rem] font-[750] text-white no-underline transition-opacity hover:opacity-90" href="#contact">Get in Touch</a>
        </div>
      </div></div>
    </section>
  )
}
