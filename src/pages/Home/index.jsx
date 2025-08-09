import ImageOne from "@assets/IT-Support.png";

export default function Home() {
  return (
    <>
      <div className="flex flex-col items-center justify-center w-full h-full">
        {/* Page First Block Container */}
        <div className="flex lg:flex-row md:flex-row flex-col items-center w-full p-2 ">
          {/* Image Container */}
          <div className="lg:w-1/2 md:w-1/2 w-full h-full">
            <img
              src={ImageOne}
              alt="IT Support"
              className="w-full h-[26rem] object-contain"
            />
          </div>
          {/* Info Container */}
          <div className="lg:w-1/2 md:w-1/2 w-full h-full p-2">
            <h3 className="lg:text-4xl md:text-lg text-base font-medium lg:mb-2">
              Submit a Ticket
            </h3>
            <p className="font-normal lg:text-base md:text-sm text-sm mb-4">
              Having an issue or need assistance? Submit a support ticket and
              our team will get back to you as soon as possible. We're here to
              help with any questions or problems you may encounter.
            </p>
            <p className="font-normal lg:text-base md:text-sm text-sm mb-4">
              Whether you're experiencing technical difficulties, have
              account-related concerns, or just need some guidance, our
              dedicated support team is ready to assist you. We’re committed to
              providing timely, reliable help to ensure your experience runs
              smoothly.
            </p>
            <p className="font-normal lg:text-base md:text-sm text-sm mb-4">
              Click the button below to submit your ticket and let us take care
              of the rest. Your satisfaction is our priority!
            </p>
            <div className="flex items-center justify-center mt-6">
              <button className="bg-blue-500 lg:text-lg md:text-base cursor-pointer text-sm text-white px-4 py-2 rounded-full hover:bg-blue-600 transition duration-300">
                Submit a Ticket
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
