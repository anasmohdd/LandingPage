export default function StatsSection() {
  return (
    <section id="insights" className="text-white py-12 mt-20">
      {/* Headings */}
      <div className="max-w-7xl mx-auto mb-12 px-4 sm:px-6 lg:px-8 text-left">
  <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold mb-4 text-gray-500">
    The reason why Blackcoffer stands out
  </h2>
  <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-semibold leading-tight sm:leading-snug md:leading-normal">
    Blackcoffer Unfolds Solutions To Everything
  </p>
</div>


      <div
        className="max-w-7xl mx-auto flex flex-col md:flex-row shadow-lg overflow-hidden
                   rounded-tl-[80px] rounded-bl-[80px] rounded-br-[80px]
                   border border-gray-800 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/bckg.jpeg')" }}
      >
        {/* Stats Flex Container */}
        <div className="w-full md:w-2/3 flex flex-wrap">
          {/* Row 1 */}
          <div className="flex flex-col justify-center p-6 sm:p-8 basis-1/2 sm:basis-1/4 border border-gray-800">
            <div className="text-3xl sm:text-4xl font-bold">12+</div>
            <div className="text-base sm:text-lg mt-3 leading-snug">
              Years of <br /> Experience
            </div>
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-8 basis-1/2 sm:basis-1/4 border border-gray-800">
            <div className="text-3xl sm:text-4xl font-bold">100+</div>
            <div className="text-base sm:text-lg mt-3 leading-snug">Clients</div>
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-8 basis-full sm:basis-1/2 border border-gray-800">
            <div className="text-3xl sm:text-4xl font-bold">97%</div>
            <div className="text-base sm:text-lg mt-3 leading-snug">
              Client Retention <br /> Rate
            </div>
          </div>

          {/* Row 2 */}
          <div
            className="flex flex-col justify-center p-6 sm:p-8 basis-[100%] sm:basis-[40%] border border-gray-800 bg-cover bg-center"
            style={{ backgroundImage: "url('/images/imgx.jpg')" }}
          >
            <div className="text-3xl sm:text-4xl font-bold">40+</div>
            <div className="text-base sm:text-lg mt-3 leading-snug">AI Solutions</div>
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-8 basis-1/2 sm:basis-[30%] border border-gray-800">
            <div className="text-3xl sm:text-4xl font-bold">350+</div>
            <div className="text-base sm:text-lg mt-3 leading-snug">Employees</div>
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-8 basis-1/2 sm:basis-[30%] border border-gray-800">
            <div className="text-3xl sm:text-4xl font-bold">2+</div>
            <div className="text-base sm:text-lg mt-3 leading-snug">Countries</div>
          </div>

          {/* Row 3 */}
          <div className="flex flex-col justify-center p-6 sm:p-8 basis-full sm:basis-[45%] border border-gray-800">
            <div className="text-3xl sm:text-4xl font-bold">80+</div>
            <div className="text-base sm:text-lg mt-3 leading-snug">Big Data Solutions</div>
          </div>

          <div className="flex flex-col justify-end items-start p-6 sm:p-8 basis-full sm:basis-[55%] border border-gray-800">
            <div className="text-sm text-gray-200 mb-2">Dedicated to</div>
            <div className="text-base sm:text-lg font-semibold leading-snug">
              Providing Top-Notch Big Data <br /> Analytics &amp; BI Services
            </div>
          </div>
        </div>

        {/* Side image */}
        <div className="hidden md:block w-full md:w-1/3">
          <img
            src="/images/img4.jpg"
            alt="Team Meeting"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
