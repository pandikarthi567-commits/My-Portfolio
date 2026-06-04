import {
  GitBranch,
  BadgeCheck,
  Heart,
  ArrowUp,
  CalendarDays,
} from "lucide-react";

function Footer() {
  // Auto Updating Date
  const currentDate = new Date();

  const formattedDate = currentDate.toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <footer
      className="
        relative
        overflow-hidden
        border-t
        border-cyan-400/10
        mt-20

        /* UPDATED BACKGROUND */
        bg-cyan-900/10 
      "
    >
      {/* ================================= */}
      {/* PREMIUM PURPLE + BLUE GLOW BACKGROUND */}
      {/* ================================= */}

      {/* Glow 1 */}
      <div
        className="
          absolute
          top-0
          left-0
          w-[450px]
          h-[450px]
          rounded-full
          bg-cyan-500/20
          blur-[150px]
        "
      />

      {/* Glow 2 */}
      <div
        className="
          absolute
          bottom-0
          right-0
          w-[500px]
          h-[500px]
          rounded-full
          bg-fuchsia-500/20
          blur-[170px]
        "
      />

      {/* Glow 3 */}
      <div
        className="
          absolute
          top-1/3
          left-1/2
          -translate-x-1/2
          w-[350px]
          h-[350px]
          rounded-full
          bg-blue-500/10
          blur-[140px]
        "
      />

      {/* Grid Overlay */}
      <div
        className="
          absolute
          inset-0
          opacity-[0.04]
          bg-linear-to-r
          from-cyan-500/40
          to-purple-500/30
          bg-size-[60px_60px]
        "
      />

      {/* ================================= */}
      {/* MAIN FOOTER */}
      {/* ================================= */}

      <div
        className="
          relative
          z-10
          max-w-7xl
          mx-auto
          px-6
          py-16
        "
      >
        {/* Top Section */}
        <div
          className="
            flex
            flex-col
            md:flex-row
            items-center
            justify-between
            gap-10
            border-b
            border-white/10
            pb-10
          "
        >
          {/* Logo & Description */}
          <div className="text-center md:text-left">
            <h2
              className="
                text-4xl
                font-black
                text-white
                tracking-wide
                hover:tracking-widest
                transition-all
                duration-500
              "
            >
              Karthik

              <span className="text-cyan-400 animate-pulse">
                .
              </span>
            </h2>

            <p className="text-gray-300 mt-4 leading-7 max-w-md">
              MERN Stack Developer passionate about
              building modern web applications,
              machine learning solutions,
              and scalable software products.
            </p>

            {/* Last Updated */}
            <div
              className="
                flex
                items-center
                justify-center
                md:justify-start
                gap-2
                mt-5
                text-sm
                text-cyan-300
              "
            >
              <CalendarDays size={16} />

              <span>
                Last Updated :
              </span>

              <span className="font-semibold text-white">
                {formattedDate}
              </span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5">
            {/* GitHub */}
            <a
              href="https://github.com/pandikarthi567-commits"
              target="_blank"
              rel="noreferrer"
              className="
                group
                w-14
                h-14
                rounded-full
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
                flex
                items-center
                justify-center
                text-white
                hover:bg-cyan-500
                hover:border-cyan-400
                hover:scale-110
                hover:shadow-[0_0_30px_rgba(34,211,238,0.7)]
                transition-all
                duration-300
              "
            >
              <GitBranch
                size={24}
                className="
                  group-hover:rotate-12
                  transition-all
                  duration-300
                "
              />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/karthik-p-55986a385/"
              target="_blank"
              rel="noreferrer"
              className="
                group
                w-14
                h-14
                rounded-full
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
                flex
                items-center
                justify-center
                text-white
                hover:bg-cyan-500
                hover:border-cyan-400
                hover:scale-110
                hover:shadow-[0_0_30px_rgba(34,211,238,0.7)]
                transition-all
                duration-300
              "
            >
              <BadgeCheck
                size={24}
                className="
                  group-hover:rotate-12
                  transition-all
                  duration-300
                "
              />
            </a>

            {/* Scroll To Top */}
            <a
              href="#home"
              className="
                group
                w-14
                h-14
                rounded-full
                border
                border-cyan-400/20
                bg-cyan-500/10
                backdrop-blur-xl
                flex
                items-center
                justify-center
                text-cyan-300
                hover:bg-cyan-400
                hover:text-black
                hover:scale-110
                hover:shadow-[0_0_30px_rgba(34,211,238,0.8)]
                transition-all
                duration-300
              "
            >
              <ArrowUp
                size={24}
                className="
                  group-hover:-translate-y-1
                  transition-all
                "
              />
            </a>
          </div>
        </div>

        {/* Bottom Section */}
        <div
          className="
            flex
            flex-col
            md:flex-row
            items-center
            justify-between
            gap-5
            pt-8
          "
        >
          {/* Copyright */}
          <p
            className="
              text-gray-400
              text-sm
              text-center
              hover:text-white
              transition
              duration-300
            "
          >
            © {currentDate.getFullYear()}{" "}

            <span className="text-white font-semibold">
              Karthik P
            </span>

            {" "} | All Rights Reserved.
          </p>

          {/* Made With */}
          <div
            className="
              flex
              items-center
              gap-2
              text-gray-400
              text-sm
              hover:text-white
              transition-all
              duration-300
            "
          >
            Made with

            <Heart
              size={16}
              className="
                text-red-500
                animate-pulse
              "
            />

            using React & Tailwind CSS
          </div>
        </div>

        {/* Bottom Glow Line */}
        <div
          className="
            mt-10
            h-[1px]
            w-full
            bg-gradient-to-r
            from-transparent
            via-cyan-400/50
            to-transparent
          "
        />
      </div>
    </footer>
  );
}

export default Footer;