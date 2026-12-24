export default function Gallery() {
  return (
    <section className="bg-[#f8faf7] py-[clamp(3.2rem,6vw,5.5rem)]" id="gallery">
      <div className="mx-auto w-[92%] max-w-[1160px]">
        <div className="mb-8 max-w-[720px]"><div className="text-[0.76rem] font-extrabold uppercase tracking-[0.18em] text-[#53845f]">Learning Beyond the Classroom</div><h2 className="my-[0.45rem] mb-3 text-[clamp(1.8rem,3.8vw,2.8rem)] leading-[1.15] tracking-[-0.025em] text-[#174c32]">Growing together, caring for our environment</h2><p className="m-0 text-[#5f6b62]">Through shared activities and environmental stewardship, learners practise teamwork, responsibility and care for the world around them.</p></div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
          <figure className="group relative aspect-square overflow-hidden rounded-[14px] bg-[#e9efe7] shadow-[0_8px_24px_#143e2612]"><img className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" src="/assets/tree-planting.jpg" alt="Enaiposha Girls students planting trees in Naivasha" loading="lazy" /><figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0e3523cc] to-transparent px-3 py-[0.55rem] text-[0.78rem] text-white">Tree-planting activity</figcaption></figure>
          <figure className="group relative aspect-square overflow-hidden rounded-[14px] bg-[#e9efe7] shadow-[0_8px_24px_#143e2612]"><img className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" src="/assets/students-academic.jpg" alt="Enaiposha Girls students with school staff" loading="lazy" /><figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0e3523cc] to-transparent px-3 py-[0.55rem] text-[0.78rem] text-white">Our school community</figcaption></figure>
          <figure className="group relative aspect-square overflow-hidden rounded-[14px] bg-[#e9efe7] shadow-[0_8px_24px_#143e2612]"><img className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" src="/assets/ENAIPOSHA_GIRLS.webp" alt="Enaiposha Girls Senior School Crest" loading="lazy" /><figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0e3523cc] to-transparent px-3 py-[0.55rem] text-[0.78rem] text-white">Our School Crest</figcaption></figure>
        </div>
      </div>
    </section>
  )
}
