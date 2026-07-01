import sunshadeLens from "../assets/images/sunshade-lens.png";
import rbsLens from "../assets/images/rbs-lense.png";
import asahiLens from "../assets/images/ahasifuji-lense.png";
import clexLens from "../assets/images/clex-lense.png";

const brands = [
  {
    name: "SUNSHADE",
    title: "Premium Everyday Vision",
    desc: "Premium ophthalmic lenses engineered for exceptional clarity, comfort and everyday performance.",
    image: sunshadeLens,
    color: "#D4AF37"
  },
  {
    name: "RBS",
    title: "Advanced AR Technology",
    desc: "Premium anti-reflective coatings delivering superior transparency and durability.",
    image: rbsLens,
    color: "#6FA8FF"
  },
  {
    name: "ASAHI FUJI",
    title: "Japanese Precision",
    desc: "Japanese optical engineering with premium materials and precision manufacturing.",
    image: asahiLens,
    color: "#8AE5CF"
  },
  {
    name: "CLEX",
    title: "Modern Optical Solutions",
    desc: "Reliable ophthalmic lenses designed for everyday professional optical dispensing.",
    image: clexLens,
    color: "#E9E9E9"
  }
];

export default function BrandShowcase() {
  return (
    <section className="w-full bg-[#0d0d0e] pt-32 pb-32 text-white">
      <div className="mx-auto w-full max-w-[1500px] px-16">
        
        {/* Header Block */}
        <div className="mx-auto mb-28 flex flex-col items-center text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.6em] text-[#D4AF37]">
            OUR BRANDS
          </span>
          <h2 className="mt-3 mb-2 font-['Space_Grotesk'] text-5xl lg:text-6xl font-bold uppercase leading-[0.95] text-white">
            International Lens Brands
          </h2>
          <p className="mx-auto max-w-[820px] text-[17px] leading-[1.45] text-white/60">
            Discover premium ophthalmic lens manufacturers trusted by optical professionals throughout Sri Lanka.
          </p>
        </div>

        {/* Grid Setup */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 w-full">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="w-full h-[260px] rounded-[34px] bg-[#161618] border border-white/[0.08] px-10 py-8 transition duration-300 hover:border-white/20 hover:bg-[#1c1c1f]"
            >
              {/* Flex Container Split */}
              <div className="flex h-full items-center justify-between gap-10">
                
                {/* LEFT SIDE (55%) */}
                <div className="flex w-[55%] flex-col justify-center">
                  <div className="w-full">
                    <p
                      className="text-[10px] font-bold uppercase tracking-[0.4em]"
                      style={{ color: brand.color }}
                    >
                      {brand.name}
                    </p>
                    <h3 className="mt-2 font-['Space_Grotesk'] text-[32px] leading-tight font-bold uppercase tracking-wide text-white">
                      {brand.title}
                    </h3>
                    <p className="mt-4 text-[15px] leading-6 text-white/50 max-w-[340px]">
                      {brand.desc}
                    </p>
                  </div>
                  
                  <div className="mt-6">
                    <span
                      className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] cursor-pointer transition duration-300 hover:translate-x-1"
                      style={{ color: brand.color }}
                    >
                      Explore &rarr;
                    </span>
                  </div>
                </div>

                {/* RIGHT SIDE (45%) */}
                <div className="flex w-[45%] items-center justify-center">
                  <div className="flex h-[180px] w-[180px] items-center justify-center rounded-[28px] border border-white/10 bg-[#202024]">
                    <img
                      src={brand.image}
                      alt={brand.name}
                      className="h-[135px] max-w-[140px] object-contain"
                    />
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}