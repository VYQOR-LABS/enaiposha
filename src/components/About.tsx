export default function About() {
  const cards = [
    { title: 'Quality Education', text: 'Supporting learners to pursue knowledge, develop skills and work towards their full potential in the CBC pathways: STEM, Social Sciences, and Arts & Sports.', icon: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></> },
    { title: 'Responsibility', text: 'Encouraging care for the environment, service to others and responsible citizenship.', icon: <><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6"/></> },
    { title: 'Character & Leadership', text: 'Nurturing integrity, accountability, teamwork and self-reliance in every learner.', icon: <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"/> },
  ]

  return (
    <section className="py-[clamp(3.2rem,6vw,5.5rem)]" id="about">
      <div className="mx-auto w-[92%] max-w-[1160px]">
        <div className="mb-8 max-w-[720px]"><div className="text-[0.76rem] font-extrabold uppercase tracking-[0.18em] text-[#53845f]">Who We Are</div><h2 className="my-[0.45rem] mb-3 text-[clamp(1.8rem,3.8vw,2.8rem)] leading-[1.15] tracking-[-0.025em] text-[#174c32]">Growing confident, capable young women</h2><p className="m-0 text-[#5f6b62]">Enaiposha Girls Senior School is committed to quality education that nurtures character, encourages innovation and prepares learners to contribute meaningfully to society.</p></div>
        <div className="flex flex-wrap justify-center gap-[1.2rem]">
          {cards.map((card) => <article className="w-full max-w-none rounded-[16px] border border-[#e4e9e2] bg-white p-6 text-left shadow-[0_10px_30px_#143e2610] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#bfcfc2] hover:shadow-[0_16px_38px_#143e2620] md:min-w-[280px] md:max-w-[400px] md:flex-1 md:basis-[calc(33.333%-1.2rem)]" key={card.title}><div className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#edf2e9] text-[#174c32]" aria-hidden="true"><svg className="h-6 w-6 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">{card.icon}</svg></div><h3 className="mb-2 mt-[0.65rem] text-[#174c32]">{card.title}</h3><p className="m-0 text-[#5f6b62]">{card.text}</p></article>)}
        </div>
      </div>
    </section>
  )
}
