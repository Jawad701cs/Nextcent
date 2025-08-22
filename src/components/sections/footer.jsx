import { Button, Input } from "@ui";
import { footerCompany, footerSupport } from "@constants";

function Footer() {
  const footerCompany1 = footerCompany.map((item, index) => (
    <Button
      key={index}
      value={item}
      style="footer"
      classes="text-sm text-background-n"
    />
  ));
  const footerSupport1 = footerSupport.map((item, index) => (
    <Button key={index} value={item} classes="text-sm text-background-n" />
  ));

  return (
    <footer className="bg-background-n mt-10">
      <div className="relative text-center mb-12 space-y-4 w-[90%] md:w-[650px] mx-auto">
        <h1 className="text-2xl md:text-6xl font-semibold text-black-n">
          Pellentesque suscipit fingilla libero eu.
        </h1>
        <div className="relative flex justify-center items-center mt-2 gap-2">
          <Button
            value="Get a Demo"
            classes={"bg-green-n text-white w-[178px] h-[52px] rounded-sm"}
          />
          <img
            src="/Down.svg"
            alt=""
            className="absolute left-67 md:left-93 "
          />
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between gap-12 p-8 md:p-15 md:pl-30 bg-black-n text-white">
        <div className="space-y-6 max-w-sm mx-auto md:mx-0 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3">
            <img src="/webIcon.svg" alt="logo" className="w-8 h-8" />
            <h1 className="text-2xl font-semibold">Nextcent</h1>
          </div>

          <p className="text-background-n text-sm">
            Copyright © 2020 Nextcent Ltd. <br />
            All rights reserved.
          </p>

          <div className="flex justify-center md:justify-start gap-3">
            <a href="">
              <img src="/Instagram.svg" alt="Instagram Image" />
            </a>
            <a href="">
              {" "}
              <img src="/Ball.svg" alt="Ball Image" />
            </a>

            <a href="">
              <img src="/Twitter.svg" alt="Twitter Image" />
            </a>
            <a href="">
              {" "}
              <img src="/Youtube.svg" alt="Youtube Image" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 w-full md:max-w-3xl mr-10 text-center md:text-left">
          <div className="space-y-2 text-background-n">
            <h2 className="font-semibold text-xl">Company</h2>
            {footerCompany1}
          </div>

          <div className="space-y-2 text-background-n">
            <h2 className="font-semibold text-xl">Support</h2>
            {footerSupport1}
          </div>

          <div className="relative space-y-3 flex flex-col items-center md:items-start gap-3 ">
            <h2 className="font-semibold text-xl">Stay up to date</h2>
            <div className="relative w-full max-w-xs">
              <Input
                type="email"
                placeholder="Enter your email"
                classes={
                  "bg-cardColor placholder-inputColor p-3 rounded-lg w-[255px] focus:outline-0"
                }
              />
              <img
                src="/send.svg"
                className="absolute top-3  right-14 md:right-3 w-5 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
