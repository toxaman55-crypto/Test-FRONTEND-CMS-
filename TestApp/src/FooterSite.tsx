import { FaFacebook, FaLinkedin, FaYoutube, FaInstagram } from "react-icons/fa6";

export function FooterSite() {
  const columns = ["Topic", "Topic", "Topic"];
  const rows = ["Page", "Page", "Page"];
  const socials = [FaFacebook, FaLinkedin, FaYoutube, FaInstagram];

  return (
    <footer className="px-6 py-10 lg:px-16 lg:py-16">
      <div className="grid grid-cols-2 sm:grid-cols-[2fr_1fr_1fr_1fr] gap-8">
        <div className="flex flex-col justify-between col-span-2 sm:col-span-1">
          <div className="text-lg font-semibold text-black">Site name</div>
          <div className="flex items-center gap-4 mt-8">
            {socials.map((Icon, i) => (
              <span key={i} className="text-black text-xl">
                <Icon />
              </span>
            ))}
          </div>
        </div>

        {columns.map((col, i) => (
          <div key={i} className="flex flex-col gap-4">
            <span className="text-sm font-semibold text-black">{col}</span>
            {rows.map((row, j) => (
              <a key={j} href="#" className="text-sm text-black">
                {row}
              </a>
            ))}
          </div>
        ))}
      </div>
    </footer>
  );
}