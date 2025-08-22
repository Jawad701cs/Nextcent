import { meetImages } from "@constants";

function Meet() {
  const meetImages1 = meetImages.map((item, index) => (
    <img key={index} src={item} alt="" className="h-8 w-auto" />
  ));
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 items-center justify-center mx-10 md:mx-22 gap-10 bg-background-n p-6 md:px-12 md:py-5 rounded-lg">
      <div className="flex justify-center md:justify-start">
        <img
          src="/meet.svg"
          alt="meet"
          className="w-64 h-64 ml-5 md:ml-1 md:w-[325px] md:h-[325px] md:mt-2 object-contain rounded-lg"
        />
      </div>

      <div className="col-span-2 max-w-2xl space-y-4  flex flex-col text-center md:text-left">
        <p className="text-gray-n text-sm md:text-base leading-relaxed text-justify">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Necessitatibus nesciunt nemo recusandae, laudantium iusto laboriosam
          ipsam labore aut, doloremque magnam culpa sed corporis quam rerum
          accusantium unde hic quia dicta. Lorem ipsum dolor sit amet
          consectetur adipisicing elit. Necessitatibus nesciunt nemo recusandae,
          laudantium iusto laboriosam ipsam labore aut, doloremque magnam culpa
          sed corporis quam rerum accusantium unde hic quia dicta.
        </p>

        <h2 className="text-base md:text-lg font-semibold text-green-n">
          Tim Smith
        </h2>
        <span className="text-sm text-gray-500">
          British Dragon Boat Racing Association
        </span>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mt-4">
          <div className="flex flex-wrap justify-center md:justify-start gap-12 items-center">
            {meetImages1}
          </div>

          <div className="flex items-center justify-center md:justify-end gap-2 text-green-600 cursor-pointer">
            <h1 className="font-medium">Meet all customers</h1>
            <img src="/Right.svg" alt="" className="mt-1" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Meet;
