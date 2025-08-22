import { Button } from "@ui";

function Design() {
  return (
    <div className="px-6 md:px-30 py-12 bg-white">
      <div className=" grid grid-cols-1  md:grid md:grid-cols-3 gap-10 items-start md:ml-10 ">
        <div className="col-span-1 flex justify-center md:justify-start">
          <img
            src="/design1.svg"
            alt="design illustration"
            className="w-full h-[320px] object-contain"
          />
        </div>

        <div className="col-span-2 md:space-y-6   mx-10  md:mx-13 md:py-8 ">
          <h1 className="text-2xl md:text-4xl font-semibold text-grayHead-n">
            How to design your site footer like we did
          </h1>
          <p className="text-sm mt-5 md:mt-0 text-gray-n leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias hic
            nostrum dignissimos repudiandae inventore ipsa dolorem facere
            corporis sed, consequuntur sit corrupti, nisi aspernatur nobis
            culpa. Ab, animi? A, eligendi. aspernatur nobis culpa. Ab, animi? A,
            eligendi
          </p>
          <Button
            value="Learn More"
            classes="text-white bg-green-n mt-4 md:mt-0 px-6 py-3 rounded-sm w-[151px]"
          />
        </div>
      </div>
    </div>
  );
}

export default Design;
