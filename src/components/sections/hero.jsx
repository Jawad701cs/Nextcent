import { Button } from "@ui";

function Hero() {
  return (
    <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-10 md:gap-20 mt-20 md:mt-30 pb-10 md:pb-20 relative">
      <div className="flex flex-col gap-7 mt-5 md:mt-10 text-center md:text-left">
        <div>
          <p className="text-4xl md:text-6xl font-bold font-inter text-grayHead-n leading-tight">
            Lessons and insights
          </p>
          <span className="text-4xl md:text-6xl font-bold text-green-n block">
            from 8 years
          </span>
        </div>
        <p className="text-gray-n  text-base ">
          Where to grow your business as a photographer: site or social media?
        </p>
        <div className="flex justify-center md:justify-start">
          <Button
            value="Register"
            classes={"bg-green-n text-white p-3 w-[150px] rounded-sm"}
          />
        </div>
      </div>

      <div className="flex justify-center md:justify-end w-full md:w-auto mt-6">
        <img
          src="/Illustration.svg"
          alt="Hero Illustration"
          className="w-64 md:w-auto"
        />
      </div>

      <div className="absolute bottom-0 top-121 right-165 ">
        <img src="/Dot.svg" alt="Decoration" className=" " />
      </div>
    </div>
  );
}

export default Hero;
