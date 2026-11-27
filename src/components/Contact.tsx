import { company } from "@/lib/data";

export function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-cloud">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <p className="text-ocean text-xs tracking-[0.3em] uppercase font-semibold mb-3">
              CONTACT
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-navy">
              Дараагийн дурсамжаа хамт бүтээцгээе.
            </h2>
            <div className="mt-8 space-y-4 text-gray-700">
              <p>
                <strong>Утас:</strong> {company.phone}
              </p>
              <p>
                <strong>И-мэйл:</strong> {company.email}
              </p>
              <p>
                <strong>Хаяг:</strong> {company.address}
              </p>
              <div className="flex gap-4 mt-6">
                <a
                  href={company.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ocean hover:underline"
                >
                  Facebook
                </a>
                <a
                  href={company.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ocean hover:underline"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>
          <form className="bg-white rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-xl font-bold text-navy mb-4">Захиалгын хүсэлт</h3>
            <input
              type="text"
              placeholder="Нэр"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-ocean"
            />
            <input
              type="tel"
              placeholder="Утас"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-ocean"
            />
            <input
              type="email"
              placeholder="И-мэйл"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-ocean"
            />
            <textarea
              placeholder="Нэмэлт хүсэлт"
              rows={4}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-ocean"
            />
            <button
              type="submit"
              className="w-full rounded-lg bg-ocean text-white py-3 font-medium hover:bg-deepocean transition-colors"
            >
              Илгээх
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}