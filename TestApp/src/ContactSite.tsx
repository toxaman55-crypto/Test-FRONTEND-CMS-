export function ContactSite() {
  return (
    <section className="px-6 py-10 lg:px-16 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        <div className="order-2 lg:order-1">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-black">Contact us</h1>
          <p className="text-lg text-gray-400 mt-4">
            Subheading for description or instructions
          </p>

          <form className="mt-10 flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <label className="flex flex-col gap-2 text-sm font-medium text-black">
                First name
                <input
                  type="text"
                  placeholder="Jane"
                  className="border border-gray-300 rounded-md px-4 py-3 text-sm font-normal text-black placeholder-gray-400"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-black">
                Last name
                <input
                  type="text"
                  placeholder="Smitherton"
                  className="border border-gray-300 rounded-md px-4 py-3 text-sm font-normal text-black placeholder-gray-400"
                />
              </label>
            </div>

            <label className="flex flex-col gap-2 text-sm font-medium text-black">
              Email address
              <input
                type="email"
                placeholder="email@janesfakedomain.net"
                className="border border-gray-300 rounded-md px-4 py-3 text-sm font-normal text-black placeholder-gray-400"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm font-medium text-black">
              Number
              <input
                type="tel"
                placeholder="+380-XX-XX-XX-XXX"
                className="border border-gray-300 rounded-md px-4 py-3 text-sm font-normal text-black placeholder-gray-400"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm font-medium text-black">
              Your message
              <textarea
                placeholder="Enter your question or message"
                rows={5}
                className="border border-gray-300 rounded-md px-4 py-3 text-sm font-normal text-black placeholder-gray-400 resize-none"
              />
            </label>

            <button
              type="submit"
              className="bg-black text-white text-sm font-medium px-6 py-3 rounded-md mt-2"
            >
              Submit
            </button>
          </form>
        </div>

        <img
          src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&q=80"
          alt="Contact"
          className="w-full h-[480px] sm:h-[560px] lg:h-[560px] object-cover rounded-md order-1 lg:order-2"
        />
      </div>
    </section>
  );
}