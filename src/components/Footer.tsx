import { company } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-navy text-white py-12 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-3">{company.name}</h3>
            <p className="text-white/70 text-sm">{company.tagline}</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Холбоо барих</h4>
            <p className="text-white/70 text-sm">{company.phone}</p>
            <p className="text-white/70 text-sm">{company.email}</p>
            <p className="text-white/70 text-sm">{company.address}</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Social</h4>
            <div className="flex gap-4">
              <a href={company.facebook} className="text-white/70 hover:text-white text-sm">
                Facebook
              </a>
              <a href={company.instagram} className="text-white/70 hover:text-white text-sm">
                Instagram
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-white/10 text-center text-white/50 text-sm">
          © 2026 {company.name}. Бүх эрх хуулиар хамгаалагдсан.
        </div>
      </div>
    </footer>
  );
}