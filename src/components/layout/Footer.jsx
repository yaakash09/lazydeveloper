const Footer = () => {

  return (

    <footer className="w-full bg-[#020617] text-white">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* TOP */}

        <div
          className="
            py-20

            flex
            flex-col
            lg:flex-row

            justify-between

            gap-20

            border-b
            border-white/10
          "
        >

          {/* LEFT */}

          <div className="max-w-[420px]">

            <h2
              className="
                text-4xl
                md:text-5xl

                font-bold

                tracking-tight
              "
            >
              Lazy Developer
            </h2>

            <p
              className="
                mt-5

                text-gray-400

                leading-8
              "
            >
              Modern software solutions, AI systems,
              cloud infrastructure, and scalable
              digital experiences.
            </p>

            {/* SOCIALS */}

            <div className="flex gap-4 mt-8">

              <div
                className="
                  w-11
                  h-11

                  rounded-full

                  border
                  border-white/10

                  flex
                  items-center
                  justify-center

                  text-white
                  text-sm
                "
              >
                G
              </div>

              <div
                className="
                  w-11
                  h-11

                  rounded-full

                  border
                  border-white/10

                  flex
                  items-center
                  justify-center

                  text-white
                  text-sm
                "
              >
                in
              </div>

              <div
                className="
                  w-11
                  h-11

                  rounded-full

                  border
                  border-white/10

                  flex
                  items-center
                  justify-center

                  text-white
                  text-sm
                "
              >
                X
              </div>

              <div
                className="
                  w-11
                  h-11

                  rounded-full

                  border
                  border-white/10

                  flex
                  items-center
                  justify-center

                  text-white
                  text-sm
                "
              >
                IG
              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div
            className="
              grid
              grid-cols-2
              md:grid-cols-4

              gap-16
            "
          >

            {/* COMPANY */}

            <div>

              <h3
                className="
                  font-semibold
                  text-white
                  text-lg
                "
              >
                Company
              </h3>

              <div
                className="
                  flex
                  flex-col

                  gap-4

                  mt-6

                  text-gray-400
                "
              >

                <a href="#">
                  About
                </a>

                <a href="#">
                  Careers
                </a>

                <a href="#">
                  Contact
                </a>

              </div>

            </div>

            {/* SERVICES */}

            <div>

              <h3
                className="
                  font-semibold
                  text-white
                  text-lg
                "
              >
                Services
              </h3>

              <div
                className="
                  flex
                  flex-col

                  gap-4

                  mt-6

                  text-gray-400
                "
              >

                <a href="#">
                  Web Development
                </a>

                <a href="#">
                  AI Solutions
                </a>

                <a href="#">
                  Cloud Services
                </a>

              </div>

            </div>

            {/* RESOURCES */}

            <div>

              <h3
                className="
                  font-semibold
                  text-white
                  text-lg
                "
              >
                Resources
              </h3>

              <div
                className="
                  flex
                  flex-col

                  gap-4

                  mt-6

                  text-gray-400
                "
              >

                <a href="#">
                  Blog
                </a>

                <a href="#">
                  Tutorials
                </a>

                <a href="#">
                  Documentation
                </a>

              </div>

            </div>

            {/* CONTACT */}

            <div>

              <h3
                className="
                  font-semibold
                  text-white
                  text-lg
                "
              >
                Contact
              </h3>

              <div
                className="
                  flex
                  flex-col

                  gap-4

                  mt-6

                  text-gray-400
                "
              >

                <p>
                  hello@lazydeveloper.com
                </p>

                <p>
                  Mumbai, India
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* BOTTOM */}

        <div
          className="
            py-8

            flex
            flex-col
            md:flex-row

            justify-between
            items-center

            gap-5
          "
        >

          <p
            className="
              text-gray-500
              text-sm
            "
          >
            © 2026 Lazy Developer. All rights reserved.
          </p>

          <div
            className="
              flex
              gap-8

              text-gray-500
              text-sm
            "
          >

            <a href="#">
              Privacy Policy
            </a>

            <a href="#">
              Terms
            </a>

          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer