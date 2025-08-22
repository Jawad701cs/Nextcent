function Helping() {
  return (
    <div className="flex justify-center   py-15 bg-background-n">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-12">
        <div className="max-w-md text-center md:text-left ml-5 md:mr-30 md:pr-10 mt-5">
          <h1 className="text-3xl md:text-4xl font-bold text-grayHead-n">
            Helping a local <br />
            <span className="text-green-n">business reinvent itself</span>
          </h1>
          <p className="mt-3 text-navColor text-base">
            We reached here with our hard work and dedication
          </p>
        </div>

        <div className="mx-5 grid grid-cols-2 gap-10">
          <div className="space-y-8">
            <div className="flex items-center gap-5">
              <img src="/help.svg" alt="Members" className="w-10 h-10" />
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-navColor">
                  2,245,341
                </h1>
                <span className="text-gray-n text-base">Members</span>
              </div>
            </div>
            <div className="flex items-center gap-5">
              <img src="/help2.svg" alt="Bookings" className="w-10 h-10" />
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-navColor">
                  828,867
                </h1>
                <span className="text-gray-n text-base">Event Bookings</span>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex items-center gap-5">
              <img src="/client2.svg" alt="Clubs" className="w-10 h-10" />
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-navColor">
                  46,328
                </h1>
                <span className="text-gray-n text-base">Clubs</span>
              </div>
            </div>
            <div className="flex items-center gap-5">
              <img src="/help3.svg" alt="Payments" className="w-10 h-10" />
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-navColor">
                  1,926,436
                </h1>
                <span className="text-gray-n text-base">Payments</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Helping;
