export default function Values() {
  const values = ['Integrity', 'Hard Work', 'Teamwork & Team Spirit', 'Accountability', 'Quality Services']
  return (
    <section className="py-[clamp(3.2rem,6vw,5.5rem)]" id="values">
      <div className="mx-auto w-[92%] max-w-[1160px]">
        <div className="mb-8 max-w-[720px]"><div className="text-[0.76rem] font-extrabold uppercase tracking-[0.18em] text-[#53845f]">What We Stand For</div><h2 className="my-[0.45rem] mb-3 text-[clamp(1.8rem,3.8vw,2.8rem)] leading-[1.15] tracking-[-0.025em] text-[#174c32]">Our Core Values</h2><p className="m-0 text-[#5f6b62]">These values shape our learning community and guide how we work together.</p></div>
        <div className="flex flex-wrap justify-center gap-3">{values.map((value) => <div className="min-w-[140px] max-w-[220px] flex-[1_1_calc(50%-0.8rem)] rounded-[12px] bg-[#edf2e9] px-3 py-[1.2rem] text-center font-[750] text-[#174c32] md:flex-[1_1_calc(20%-0.8rem)]" key={value}>{value}</div>)}</div>
      </div>
    </section>
  )
}
