
import {
    Linkedin,
    Github,
    ArrowUpRight,
    TerminalSquare,
    MapPin,
  } from "lucide-react";
  
  const contacts = [
    {
      name: "LinkedIn",
      description: "Connect with me professionally",
      value: "LinkedIn Profile",
      href: "https://www.linkedin.com/in/satwiknethi/",
      icon: Linkedin,
    },
    {
      name: "GitHub",
      description: "Explore my repositories and contributions",
      value: "github.com/Satwik934",
      href: "https://github.com/Satwik934",
      icon: Github,
    },
  ];
  
  export default function Contact() {
    return (
      <section id="contact" className="section-wrap py-20 scroll-mt-20">
  
        {/* SECTION HEADER */}
        <div className="section-kicker">
          <TerminalSquare size={15} />
          05 / ESTABLISH CONNECTION
        </div>
  
        <h2 className="section-heading">
          Let's <span>connect.</span>
        </h2>
  
        <p className="muted mb-8 max-w-2xl">
          Interested in collaborating, discussing technology,
          or connecting about future opportunities?
          Feel free to reach out.
        </p>
  
        {/* CONTACT CARDS */}
        <div className="grid gap-4 sm:grid-cols-2">
          {contacts.map((contact) => {
            const Icon = contact.icon;
  
            return (
              <a
                key={contact.name}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card group block transition-all
                           duration-300 hover:border-green-400
                           hover:bg-green-950/20"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="rounded-lg border border-green-900
                                  bg-green-950/30 p-3">
                    <Icon size={23} className="text-acid" />
                  </div>
  
                  <ArrowUpRight
                    size={19}
                    className="text-white/40 transition
                               group-hover:text-acid"
                  />
                </div>
  
                <h3 className="mt-5 text-xl font-bold">
                  {contact.name}
                </h3>
  
                <p className="mt-2 text-sm text-white/50">
                  {contact.description}
                </p>
  
                <p className="mt-4 break-all text-xs text-acid">
                  {contact.value}
                </p>
              </a>
            );
          })}
        </div>
  
        {/* CONNECTION STATUS */}
        <div className="mt-6 rounded-lg border border-green-900/60
                        bg-black/40 p-5 font-mono">
  
          <div className="flex flex-wrap items-center
                          justify-between gap-4">
  
            <div className="flex items-center gap-2 text-xs text-acid">
              <span className="animate-pulse">●</span>
              CONNECTION_READY
            </div>
  
            <div className="flex items-center gap-2 text-xs text-white/50">
              <MapPin size={14} />
              Toronto, Ontario, Canada
            </div>
          </div>
  
          <div className="mt-4 border-t border-green-900/50 pt-4">
            <p className="text-xs text-green-600">
              satwik@os:~$ echo "Thanks for visiting my universe."
              <span className="cursor-blink">_</span>
            </p>
          </div>
        </div>
      </section>
    );
  }
  