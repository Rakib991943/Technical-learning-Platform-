import Image from "next/image";
import { FaPlay } from "react-icons/fa";
import author from "../../../src/assets/author.jpg";

export default function Banner() {
  return (
    <div className="hero bg-orange-200 py-10 md:py-16 px-4 w-11/12 mx-auto rounded-3xl">
      <div className="hero-content flex-col lg:flex-row-reverse gap-8 lg:gap-12 max-w-6xl mx-auto">
        
        {/* Image */}
        <div className="flex justify-center w-full">
          <Image
            src={author}
            alt="Author image"
            width={400}
            height={400}
            className="rounded-full w-52 h-52 md:w-72 md:h-72 lg:w-96 lg:h-96 object-cover"
          />
        </div>

        {/* Text */}
        <div className="text-center lg:text-left">
          <p className="text-sm text-orange-500 mb-2">
            eLearning Platform
          </p>

          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold leading-snug">
            Smart Learning <br />
            Deeper & More <br />
            <span className="text-orange-500">-Amazing</span>
          </h1>

          <p className="py-3 md:py-4 text-gray-600 text-sm md:text-base max-w-md mx-auto lg:mx-0">
            High quality learning platform with modern system.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-center lg:justify-start">
            <button className="btn bg-green-500 text-white rounded-full w-full sm:w-auto">
              Start Free Trial
            </button>

            <button className="flex items-center gap-2 text-orange-500">
              <FaPlay /> How it Work
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}