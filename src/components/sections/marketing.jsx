import MarketingCard from "./marketingCard";

function Marketing() {
  return (
    <div className="relative flex flex-col items-center justify-center gap-5 pt-8 pb-30 mx-3  bg-white">
      <div className="flex flex-col items-center justify-center gap-3 mx:5 md:mx-10">
        <h1 className="text-grayHead-n text-3xl md:text-4xl font-bold">
          Caring is the new marketing
        </h1>
        <p className="text-gray-n px-10 text-left md:text-center text-sm md:text-base">
          The Nextcent blog is the best place to read about the latest
          membership insights, <br /> trends and more. See who's joining the
          community, read about how our community <br /> are increasing their
          membership income and lot's one.
        </p>
      </div>
      <div className="  bg-white">
        <MarketingCard />
      </div>
    </div>
  );
}

export default Marketing;
