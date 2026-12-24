export default function Community() {
  return (
    <section className="py-[clamp(3.2rem,6vw,5.5rem)]">
      <div className="mx-auto grid w-[92%] max-w-[1160px] grid-cols-1 items-center gap-8 md:grid-cols-2">
        <img className="h-full max-h-[320px] min-h-[280px] w-full rounded-[18px] object-cover md:min-h-[360px] md:max-h-[460px]" src="/assets/students-academic.jpg" alt="Enaiposha Girls Senior School students gathered" loading="lazy" />
        <div><div className="text-[0.76rem] font-extrabold uppercase tracking-[0.18em] text-[#53845f]">Our School Community</div><h2 className="my-[0.4rem] mb-4 text-[clamp(1.8rem,3.5vw,2.8rem)] leading-[1.15] text-[#174c32]">A place to learn, grow and belong</h2><p className="text-[#5f6b62]">We believe every girl deserves the opportunity to build knowledge, confidence and a strong sense of responsibility in a supportive school community.</p></div>
      </div>
    </section>
  )
}
