export default function Testimonials() {
  const quotes = [
    ['Enaiposha taught me that excellence is a habit - built through discipline, faith and teamwork.', 'Student', 'Form Four, Class of 2025'],
    ["The teachers here truly care about each girl's growth, both in academics and in character.", 'Parent', 'Enaiposha community'],
    ['We work hard to see every girl leave our school confident, capable and ready for the world.', 'Staff Member', 'Enaiposha Girls Senior School'],
  ]

  return (
    <section className="bg-[#f8faf7] py-[clamp(3.2rem,6vw,5.5rem)]">
      <div className="mx-auto w-[92%] max-w-[1160px]">
        <div className="mb-8 max-w-[720px]"><div className="text-[0.76rem] font-extrabold uppercase tracking-[0.18em] text-[#53845f]">Voices from our community</div><h2 className="my-[0.45rem] mb-3 text-[clamp(1.8rem,3.8vw,2.8rem)] leading-[1.15] tracking-[-0.025em] text-[#174c32]">What our community says</h2><p className="m-0 text-[#5f6b62]">Reflections from students, staff and parents who make Enaiposha a special place to learn and grow.</p></div>
        <div className="flex flex-wrap justify-center gap-[1.2rem]">
          {quotes.map(([text, name, detail]) => <blockquote className="relative w-full rounded-[16px] border border-[#e4e9e2] bg-white p-6 shadow-[0_10px_30px_#143e2610] transition-all duration-300 hover:-translate-y-1 hover:border-[#c3d0c4] hover:shadow-[0_16px_38px_#143e2618] md:min-w-[280px] md:max-w-[400px] md:flex-1 md:basis-[calc(33.333%-1.2rem)]" key={name}><p className="mb-4 mt-[0.6rem] text-[0.98rem] italic text-[#2a3b2f]">{text}</p><cite className="block text-[0.88rem] font-bold not-italic text-[#174c32]">{name}<span className="mt-1 block text-[0.8rem] font-medium text-[#5f6b62]">{detail}</span></cite></blockquote>)}
        </div>
      </div>
    </section>
  )
}
