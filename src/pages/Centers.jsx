const branches = [
  {
    city: 'Mumbai',
    country: 'India',

    type: 'Headquarters',

    address:
      'Bandra Kurla Complex, Mumbai, Maharashtra',

    email:
      'mumbai@lazydeveloper.com',
  },

  {
    city: 'Bengaluru',
    country: 'India',

    type: 'Development Center',

    address:
      'Electronic City, Bengaluru, Karnataka',

    email:
      'bangalore@lazydeveloper.com',
  },

  {
    city: 'Delhi',
    country: 'India',

    type: 'Operations Office',

    address:
      'Connaught Place, New Delhi',

    email:
      'delhi@lazydeveloper.com',
  },

  {
    city: 'Dubai',
    country: 'UAE',

    type: 'Global Office',

    address:
      'Business Bay, Dubai',

    email:
      'dubai@lazydeveloper.com',
  },

  {
    city: 'London',
    country: 'United Kingdom',

    type: 'Research Division',

    address:
      'Canary Wharf, London',

    email:
      'london@lazydeveloper.com',
  },

  {
    city: 'Singapore',
    country: 'Singapore',

    type: 'Cloud Infrastructure Hub',

    address:
      'Marina Bay Financial Centre',

    email:
      'singapore@lazydeveloper.com',
  },
]

const BranchesSection = () => {

  return (

    <section
      className="
        bg-white

        pt-36
        pb-40

        overflow-hidden
      "
    >

      {/* =========================
          PERFECT CENTER WRAPPER
      ========================= */}

      <div
        className="
          w-full

          max-w-[1500px]

          mx-auto

          px-6
          lg:px-10
        "
      >

        {/* =========================
            CENTER HEADING
        ========================= */}

        <div
          className="
            w-full

            flex
            flex-col
            items-center
            justify-center

            text-center

            mb-24
          "
        >

          <p
            className="
              uppercase

              tracking-[0.35em]

              text-[12px]

              font-semibold

              text-gray-400
            "
          >
            Global Presence
          </p>

          <h2
            className="
              mt-6

              max-w-[1100px]

              mx-auto

              text-center

              text-5xl
              md:text-7xl

              font-bold

              tracking-tight

              leading-[0.95]

              text-[#0f172a]
            "
          >
            Our branches around
            the world.
          </h2>

          <p
            className="
              mt-8

              max-w-[850px]

              mx-auto

              text-center

              text-[20px]

              leading-[1.9]

              text-gray-600
            "
          >
            Expanding innovation globally through
            modern development centers, research
            divisions, and enterprise infrastructure hubs.
          </p>

        </div>

        {/* =========================
            BRANCH GRID
        ========================= */}

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-3

            gap-8

            w-full
          "
        >

          {branches.map((branch, index) => (

            <div
              key={index}

              className="
                bg-[#f8fafc]

                border
                border-black/[0.05]

                rounded-[32px]

                p-10

                transition-all
                duration-500

                hover:-translate-y-2
                hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)]
              "
            >

              {/* TOP */}

              <div
                className="
                  flex
                  items-start
                  justify-between
                "
              >

                <div>

                  <h3
                    className="
                      text-[38px]

                      font-bold

                      tracking-tight

                      text-[#0f172a]
                    "
                  >
                    {branch.city}
                  </h3>

                  <p
                    className="
                      mt-2

                      text-gray-500

                      text-[17px]
                    "
                  >
                    {branch.country}
                  </p>

                </div>

                {/* DOT */}

                <div
                  className="
                    w-4
                    h-4

                    rounded-full

                    bg-[#0f172a]
                  "
                />

              </div>

              {/* TYPE */}

              <div
                className="
                  mt-10

                  inline-flex

                  px-5
                  py-2

                  rounded-full

                  bg-white

                  text-[#0f172a]

                  text-[14px]

                  font-medium

                  border
                  border-black/[0.06]
                "
              >
                {branch.type}
              </div>

              {/* ADDRESS */}

              <p
                className="
                  mt-10

                  text-[18px]

                  leading-[1.8]

                  text-gray-600
                "
              >
                {branch.address}
              </p>

              {/* EMAIL */}

              <p
                className="
                  mt-8

                  text-[#0f172a]

                  font-semibold
                "
              >
                {branch.email}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default BranchesSection