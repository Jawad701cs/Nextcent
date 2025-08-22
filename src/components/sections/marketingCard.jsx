import { marketData } from "@constants";

function MarketingCard() {
  const marketData1 = marketData.map((card, index) => (
    <div key={index} className="relative w-[325px] h-[286px] ">
      <img
        src={card.image}
        alt=""
        className="w-full h-full object-cover rounded-lg"
      />

      <div
        className={`absolute bottom-[-40px] left-1/2 -translate-x-1/2 bg-background-n w-[310px] h-[120px]  rounded-lg shadow-lg    text-center
                         ${index === 1 ? "" : "p-4"}
                        `}
      >
        <p className="font-medium text-gray-n text-center">{card.content}</p>
        <div className="flex justify-center gap-2 my-3">
          <span className="text-green-n font-bold">{card.extra}</span>
          <img src="/Right.svg" alt="" className="mt-1" />
        </div>
      </div>
    </div>
  ));
  return (
    <div className="grid grid-cols-1 gap-20 md:flex  md:gap-8 justify-center md:mx-35">
      {marketData1}
    </div>
  );
}

export default MarketingCard;
