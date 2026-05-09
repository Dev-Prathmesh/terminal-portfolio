import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function CommandPromptPortfolio() {
  const commands = [
    "whoami",
    "cat about.txt",
    "ls projects/",
    "skills --list",
    "cat experience.txt",
    "contact --info",
  ];

  const [history, setHistory] = useState([]);
  const [currentCommand, setCurrentCommand] = useState("");
  const [cmdIndex, setCmdIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const terminalEndRef = useRef(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [history, currentCommand]);
  const content = {
    "whoami": (
      <div>
        <div className="text-3xl font-bold">Prathmesh Naik</div>
        <div className="text-green-300">Full Stack Developer</div>
      </div>
    ),
    "cat about.txt": (
      <p className="text-green-300 leading-7">
        Dedicated Software Developer with experience in software engineering and cloud engineering. Passionate about leveraging technology to create innovative solutions. Strong background in various programming languages, cloud services, and software development methodologies.
      </p>
    ),
    "ls projects/": (
      <div className="space-y-3">
        <div>api-gateway/</div>
        <div>resume-parser-ai/</div>
        <div>ops-dashboard/</div>
      </div>
    ),
    "skills --list": (
      <p className="text-green-300">
        JavaScript, React, Node.js, PostgreSQL, Docker, AWS, Python
      </p>
    ),
    "cat experience.txt": (
      <div className="space-y-4 text-green-300">
        <div>
          <div className="text-white font-semibold">Globalminds</div>
          <div>Senior Software Engineer| 2024 - Present</div>
          <div>
            <ul>
              <li> (*)Improved system performance by 30%, enhancing overall efficiency by 15%.</li>
              <li> (*)Reduced server costs by 20% through cloud resource optimization.</li>
              <li> (*)worked with ADiA Abu Dhabi investment authority</li>
              <li> (*)Got Certified From Oracle as Cloud Associate Architect</li>
            </ul>
          </div>
        </div>
        <div>
          <div className="text-white font-semibold">Tract Cybernetics Pvt. Ltd.</div>
          <div>Cloud Developer | 2022 - 2024</div>
          <div>
            <ul>
              <li> (*)software solutions using Node.js, React, Django, and MongoDB.</li>
              <li> (*)Contributed to a codebase exceeding 50,000 lines with a team of 5 developers.</li>
              <li> (*)Scraped web data using Python (Beautiful Soup, Scrapy).</li>
              <li> (*)Worked with REST APIs using Postman.</li>
              <li> (*)Streamlined CI/CD pipelines, achieving 30% faster deployment times.</li>
            </ul>



          </div>
        </div>
        <div>
          <div className="text-white font-semibold">Remote Software Solutions</div>
          <div>Junior Developer intern | 2021 - 2022</div>
          <div>
            <ul>
              <li> (*)Introduced to Php, WordPress, Laravel etc.</li>
              <li> (*)Worked on Client side project with Git</li>
              <li> (*)Written SQL Queries to Increase Application Performance.</li>
              <li> (*)Deployed Code on AWS EC2 Servers. Fetched data Form RDMS.</li>
            </ul>


          </div>
        </div>
      </div>
    ),
    "contact --info": (
      <div className="text-green-300 space-y-1">
        <div>prathmeshnaik96@gmail.com</div>
        <div>github.com/Dev-Prathmesh</div>
      </div>
    ),
  };

  useEffect(() => {
    if (cmdIndex >= commands.length) return;

    const active = commands[cmdIndex];

    if (charIndex < active.length) {
      const timer = setTimeout(() => {
        setCurrentCommand(active.slice(0, charIndex + 1));
        setCharIndex((v) => v + 1);
      }, 70);

      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setHistory((prev) => [
        ...prev,
        { command: active, output: content[active] },
      ]);
      setCurrentCommand("");
      setCharIndex(0);
      setCmdIndex((v) => v + 1);
    }, 450);

    return () => clearTimeout(timer);
  }, [charIndex, cmdIndex]);

  return (
    <div className="min-h-screen bg-neutral-950 p-6 text-green-400 font-mono">
      <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-green-700 bg-black">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-green-800 bg-neutral-900">
          <div className="w-3 h-3 rounded-full bg-neutral-500" />
          <div className="w-3 h-3 rounded-full bg-neutral-500" />
          <div className="w-3 h-3 rounded-full bg-neutral-500" />
          <div className="ml-4 text-sm text-green-500">Prathmesh@portfolio: ~</div>
        </div>

        <div className="p-6 min-h-[600px] max-h-[80vh] overflow-y-auto">
          {history.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
              <div>
                <span className="text-blue-500">Prathmesh@portfolio</span>
                <span className="text-white">:</span>
                <span className="text-blue-400">~</span>
                <span className="text-white">$ </span>
                {item.command}
              </div>
              <div className="mt-2 pl-2">{item.output}</div>
            </motion.div>
          ))}

          {cmdIndex < commands.length && (
            <div>
              <span className="text-blue-500">Prathmesh@portfolio</span>
              <span className="text-white">:</span>
              <span className="text-blue-400">~</span>
              <span className="text-white">$ </span>
              {currentCommand}
              <span className="animate-pulse">█</span>
            </div>
          )}

          {cmdIndex >= commands.length && (
            <div className="mt-2">
              <span className="text-blue-500">Prathmesh@portfolio</span>
              <span className="text-white">:</span>
              <span className="text-blue-400">~</span>
              <span className="text-white">$ </span>
              <span className="animate-pulse">█</span>
            </div>
          )}
          <div ref={terminalEndRef} />
        </div>
      </div>
    </div>
  );
}
