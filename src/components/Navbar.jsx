import logo from "../assets/logo1.png";

export default function Navbar() {
  const nav =
    "text-[14px] font-semibold uppercase tracking-[0.18em] text-white transition duration-300 hover:text-[#D4AF37]";

  return (
    <header className="fixed top-6 left-1/2 z-50 -translate-x-1/2">
      <nav className="relative flex h-[72px] w-[980px] items-center rounded-full border border-[#D4AF37]/20 bg-[#181818]/75 px-12 backdrop-blur-[35px] shadow-[0_20px_60px_rgba(0,0,0,.45)]">

        <div className="flex w-full items-center justify-evenly">

          <a href="/" className={nav}>
            HOME
          </a>

          <a href="/brands" className={nav}>
            BRANDS
          </a>

        <a href="/">
          <img
            src={logo}
            alt="Opto Lanka"
            className="h-[28px] w-auto object-contain"
          />
            </a>

          <a href="/all-lenses" className={nav}>
            ALL LENSES
          </a>

          <a href="/contact" className={nav}>
            CONTACT
          </a>

        </div>

      </nav>
    </header>
  );
}