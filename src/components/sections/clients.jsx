import { Button } from "@ui";
import { clientImages, clientImages2 } from "@constants";

function Clients() {

  const clientLogos = clientImages.map((image,index) => (
              <img src={image} alt="images" key={index}/>
            ));

  const clientCards = clientImages2.map((card, index) => (
            <div
              key={index}
              className="shadow-lg p-6 rounded-2xl bg-white hover:shadow-2xl transition duration-300 flex flex-col items-center"
            >
              <img
                src={card.image}
                alt={card.heading}
                className="w-16 h-16 object-contain mb-5"
              />

              <h1 className="text-grayHead-n text-3xl font-bold mb-3 w-[150px]">
                {card.heading}
              </h1>

              <p className="text-grayHead-n w-[240px] text-sm leading-relaxed">
                {card.detail}
              </p>
            </div>
          ));

  return (
    <div className="bg-white pt-8 font-inter">
      <div>
        <div className="flex flex-col text-center gap-3">
          <h1 className="text-grayHead-n text-4xl font-bold">Our Clients</h1>
          <p className="text-gray-n text-base">
            We have been working with some Fortune 500+ clients
          </p>
          <div className="flex justify-between mx-5 md:mx-38 mt-5">
            {clientLogos}
          </div>
        </div>
        <div></div>
      </div>
      <div className="mt-15">
        <div className="flex flex-col gap-5 text-center">
          <h1 className="text-grayHead-n text-3xl md:text-4xl font-bold md:mx-100">
            Manage your entire community in a single system
          </h1>

          <p className="text-gray-n text-md">Who is Nextcent suitable for?</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-center mt-10 px-15 md:px-40">
          {clientCards}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 items-start gap-1 md:gap-5 py-5 md:py-0 md:ml-30 mx-10">
        <div className="flex justify-center md:justify-start col-span-1 md:ml-20">
          <img
            src="/Frame35.svg"
            alt="Pixelgrade"
            className="w-[350px] md:w-[470px] h-[450px] object-contain md:mb-5"
          />
        </div>

        <div className="col-span-2 mx-6  md:pr-20 flex flex-col gap-5 md:mx-15 md:mt-20">
          <h1 className="text-2xl md:text-4xl font-semibold text-grayHead-n">
            The unseen of spending three years at Pixelgrade
          </h1>
          <p className="text-gray-n text-sm   leading-relaxed">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quae
            fugiat ipsam nam quo illo vitae rerum doloremque fuga perspiciatis
            quaerat? Cumque esse voluptas cum nesciunt iure ex mollitia expedita
            magni.
          </p>
          <Button
            value="Learn More"
            classes="text-white bg-green-n px-6 py-3 rounded-sm w-[151px]"
          />
        </div>
      </div>
    </div>
  );
}

export default Clients;
