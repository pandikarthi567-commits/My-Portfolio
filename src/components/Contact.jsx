import {
  Mail,
  Phone,
  MapPin,
  GitBranch,
  BadgeCheck,
} from "lucide-react";

function Contact() {
  return (
    <section
      id="contact"
      className="
        relative
        max-w-7xl
        mx-auto
        px-6
        py-24
        overflow-hidden
      "
    >

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/20 blur-[120px]" />

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/20 blur-[120px]" />

      {/* Heading */}
      <div className="text-center mb-20 relative z-10">

        <p className="text-cyan-400 uppercase tracking-[5px] text-sm mb-4 animate-pulse">
          Contact
        </p>

        <h2 className="text-5xl md:text-6xl font-black text-white">
          Get In Touch
        </h2>

        <div className="w-28 h-0.5 bg-cyan-400 mx-auto mt-5 rounded-full" />

      </div>

      {/* Contact Card */}
      <div
        className="
          relative
          rounded-4xl
          p-px
          bg-linear-to-r
          from-cyan-500/40
          to-purple-500/30
          hover:from-cyan-400
          hover:to-cyan-300
          transition-all
          duration-700
          hover:-translate-y-2
        "
      >

        {/* Inner Card */}
        <div
          className="
            relative
            grid
            lg:grid-cols-2
            gap-10
            bg-[#0b0f19]/95
            backdrop-blur-xl
            rounded-4xl
            overflow-hidden
            p-8
            md:p-12
          "
        >

          {/* Animated Glow */}
          <div
            className="
              absolute
              inset-0
              opacity-0
              hover:opacity-100
              transition
              duration-700
              bg-linear-to-r
              from-cyan-500/5
              to-purple-500/5
            "
          />

          {/* LEFT SIDE */}
          <div className="relative z-10">

            <h3 className="text-4xl font-bold text-white mb-6">
              Let's Work Together
            </h3>

            <p className="text-gray-400 leading-8 mb-10 text-lg">
              I’m interested in full-stack web development,
              machine learning projects, and software engineering
              opportunities. Feel free to connect with me for
              internships, collaborations, or freelance projects.
            </p>

            {/* Contact Info */}
            <div className="space-y-8">

              {/* Email */}
              <div
                className="
                  flex
                  items-center
                  gap-5
                  group
                  hover:translate-x-2
                  transition-all
                  duration-300
                "
              >

                <div
                  className="
                    w-16
                    h-16
                    rounded-full
                    bg-cyan-500/10
                    border
                    border-cyan-400/20
                    flex
                    items-center
                    justify-center
                    group-hover:scale-110
                    group-hover:bg-cyan-500/20
                    transition-all
                    duration-300
                  "
                >

                  <Mail
                    size={28}
                    className="text-cyan-400"
                  />

                </div>

                <div>

                  <p className="text-gray-400 text-sm">
                    Email
                  </p>

                  <p className="text-white text-lg font-semibold">
                    pandikarthi567@gmail.com
                  </p>

                </div>

              </div>

              {/* Phone */}
              <div
                className="
                  flex
                  items-center
                  gap-5
                  group
                  hover:translate-x-2
                  transition-all
                  duration-300
                "
              >

                <div
                  className="
                    w-16
                    h-16
                    rounded-full
                    bg-cyan-500/10
                    border
                    border-cyan-400/20
                    flex
                    items-center
                    justify-center
                    group-hover:scale-110
                    group-hover:bg-cyan-500/20
                    transition-all
                    duration-300
                  "
                >

                  <Phone
                    size={28}
                    className="text-cyan-400"
                  />

                </div>

                <div>

                  <p className="text-gray-400 text-sm">
                    Phone & Whatsapp
                  </p>

                  <p className="text-white text-lg font-semibold">
                    +91 9025555530
                  </p>

                </div>

              </div>

              {/* Location */}
              <div
                className="
                  flex
                  items-center
                  gap-5
                  group
                  hover:translate-x-2
                  transition-all
                  duration-300
                "
              >

                <div
                  className="
                    w-16
                    h-16
                    rounded-full
                    bg-cyan-500/10
                    border
                    border-cyan-400/20
                    flex
                    items-center
                    justify-center
                    group-hover:scale-110
                    group-hover:bg-cyan-500/20
                    transition-all
                    duration-300
                  "
                >

                  <MapPin
                    size={28}
                    className="text-cyan-400"
                  />

                </div>

                <div>

                  <p className="text-gray-400 text-sm">
                    Location
                  </p>

                  <p className="text-white text-lg font-semibold">
                    Virudhunagar, Tamil Nadu, India.
                  </p>

                </div>

              </div>

            </div>

            {/* Social Links */}
            <div className="flex gap-5 mt-12">

              {/* GitHub */}
              <a
                href="https://github.com/pandikarthi567-commits"
                target="_blank"
                rel="noreferrer"
                className="
                  w-16
                  h-16
                  rounded-full
                  border
                  border-white/10
                  flex
                  items-center
                  justify-center
                  text-white
                  bg-white/5
                  hover:bg-cyan-500
                  hover:border-cyan-500
                  hover:scale-110
                  transition-all
                  duration-300
                "
              >

                <GitBranch size={28} />

              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/karthik-p-55986a385/"
                target="_blank"
                rel="noreferrer"
                className="
                  w-16
                  h-16
                  rounded-full
                  border
                  border-white/10
                  flex
                  items-center
                  justify-center
                  text-white
                  bg-white/5
                  hover:bg-cyan-500
                  hover:border-cyan-500
                  hover:scale-110
                  transition-all
                  duration-300
                "
              >

                <BadgeCheck size={28} />

              </a>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div
            className="
              relative
              z-10
              flex
              items-center
              justify-center
            "
          >

            <div
              className="
                w-full
                h-full
                rounded-[30px]
                border
                border-cyan-400/10
                bg-linear-to-br
                from-cyan-500/10
                to-purple-500/10
                flex
                flex-col
                items-center
                justify-center
                text-center
                p-10
                hover:scale-[1.02]
                transition-all
                duration-500
              "
            >

              <div
                className="
                  w-28
                  h-28
                  rounded-full
                  bg-cyan-500/10
                  border
                  border-cyan-400/20
                  flex
                  items-center
                  justify-center
                  mb-8
                  animate-bounce
                "
              >

                <Mail
                  size={50}
                  className="text-cyan-400"
                />

              </div>

              <h3 className="text-3xl font-bold text-white mb-4">
                Ready To Connect
              </h3>

              <p className="text-gray-400 leading-8 text-lg max-w-md">
                Feel free to reach out through email,
                GitHub, or LinkedIn for project discussions,
                internships, collaborations, and opportunities.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;