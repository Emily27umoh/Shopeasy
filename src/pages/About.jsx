import { Link } from "react-router-dom";
import customerIcon from "../assets/icons/customer.png";
import qualityIcon from "../assets/icons/quality.png";
import honestyIcon from "../assets/icons/honesty.png";
import reliabilityIcon from "../assets/icons/reliability.png";
import innovationIcon from "../assets/icons/innovation.png";
import communityIcon from "../assets/icons/community.png";
import heroImg from "../assets/about-hero.jpg";
import parallaxImg from "../assets/about-parallax.jpg";
import { useEffect, useRef } from "react";


// ---------- DATA (edit the text here, the page updates by itself) ----------

const coreValues = [
  { icon: customerIcon, title: "Customer First", text: "Every decision we make starts with what is best for our shoppers." },
  { icon: qualityIcon, title: "Quality", text: "We only list products that we would happily buy ourselves." },
  { icon: honestyIcon, title: "Honesty", text: "Clear prices, clear descriptions and no hidden surprises." },
  { icon:  reliabilityIcon, title: "Reliability", text: "We deliver on time and keep our promises, every order." },
  { icon: innovationIcon, title: "Innovation", text: "We keep improving how people shop online, one idea at a time." },
  { icon: communityIcon, title: "Community", text: "We support local sellers and grow together with our customers." },
];

const strategy = [
  { step: "01", title: "Know our customers", text: "We listen to feedback and study what shoppers really need." },
  { step: "02", title: "Curate great products", text: "We work with trusted sellers and check quality before listing." },
  { step: "03", title: "Make shopping easy", text: "Simple browsing, secure checkout and fast delivery." },
  { step: "04", title: "Keep improving", text: "We measure results and upgrade our store every month." },
];

const history = [
  { year: "2022", title: "The idea", text: "ShopEasy started as a small idea: make online shopping simple." },
  { year: "2023", title: "First store launch", text: "We opened our first online store with a handful of products." },
  { year: "2024", title: "Growing fast", text: "More categories, more sellers and thousands of happy customers." },
  { year: "2026", title: "Today", text: "A trusted store with a blog, a wishlist and a smooth checkout." },
];



// ---------- PAGE ----------

function About() {
   const videoRef = useRef(null);

    useEffect(() => {
      const frame = videoRef.current;
      if (!frame) return;

      const sendCommand = (command) => {
        frame.contentWindow?.postMessage(
          JSON.stringify({ event: "command", func: command, args: [] }),
          "*"
        );
      };

      const observer = new IntersectionObserver(
        ([entry]) => {
          sendCommand(entry.isIntersecting ? "playVideo" : "pauseVideo");
        },
        { threshold: 0.5 }
      );

      observer.observe(frame);
      return () => observer.disconnect();
    }, []);
  return (
    <div>
      {/* 1. HERO */}
      <section className="relative bg-cover bg-center px-4 py-24 text-center object-cover text-white"
        style={{ backgroundImage: `url(${heroImg})` }}
        >
        {/* dark overlay so the text is easy to read */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* content must be relative so it sits above the overlay */}
        <div className="relative">
            <h1 className="mb-3 text-4xl font-bold">About ShopEasy</h1>
            <p className="mx-auto max-w-2xl text-lg">
            We make online shopping simple, safe and enjoyable for everyone.
            </p>
        </div>
        </section>

      {/* 2. STATS (extra section) */}
     

      {/* 3. VISION + MISSION */}
      <section className="mx-auto grid max-w-5xl gap-6 px-4 py-16 md:grid-cols-2">
        <div className="rounded-lg border-t-4 border-green-600 bg-white p-8 shadow">
          <h2 className="mb-3 text-2xl font-bold">Our Vision</h2>
          <p className="text-gray-600">
            To become the most trusted online store in Africa, where everyone can
            find what they need at a fair price.
          </p>
        </div>
        <div className="rounded-lg border-t-4 border-green-600 bg-white p-8 shadow">
          <h2 className="mb-3 text-2xl font-bold">Our Mission</h2>
          <p className="text-gray-600">
            To connect shoppers with quality products through a fast, secure and
            friendly shopping experience.
          </p>
        </div>
      </section>

      {/* 4. CORE VALUES (6 cards) */}
      <section className="bg-gray-50 px-4 py-16">
        <h2 className="mb-10 text-center text-3xl font-bold">Our Core Values</h2>
        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coreValues.map((v) => (
            <div key={v.title} className="rounded-lg bg-white p-6 text-center shadow">
              <img src={v.icon} alt={v.title} className="mx-auto mb-3 h-12 w-12 object-contain" />
              <h3 className="mb-2 text-lg font-semibold">{v.title}</h3>
              <p className="text-sm text-gray-600">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. OUR STRATEGY */}
      <section className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="mb-10 text-center text-3xl font-bold">Our Strategy</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {strategy.map((s) => (
            <div key={s.step} className="flex gap-4 rounded-lg bg-white p-6 shadow">
              <span className="text-3xl font-bold text-green-600">{s.step}</span>
              <div>
                <h3 className="mb-1 text-lg font-semibold">{s.title}</h3>
                <p className="text-sm text-gray-600">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* PARALLAX SECTION */}
        <section className="relative bg-cover bg-center py-28 text-center text-white md:bg-fixed"
        style={{ backgroundImage: `url(${parallaxImg})` }} >
            {/* dark overlay for readable text */}
            <div className="absolute inset-0 bg-black/60"></div>

            <div className="relative mx-auto max-w-3xl px-4">
                <h2 className="mb-4 text-3xl font-bold md:text-4xl">
                Shopping made simple, just for you
                </h2>
                <p className="text-lg">
                At ShopEasy, we believe everyone deserves a smooth shopping experience.
                Thank you for being part of our story. We can't wait to grow together.
                </p>
            </div>
        </section>

      {/* 6. OUR HISTORY (timeline + video) */}
      <section className="bg-gray-50 px-4 py-16">
        <h2 className="mb-10 text-center text-3xl font-bold">Our History</h2>

        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          {/* LEFT: timeline */}
          <div className="border-l-4 border-green-600 pl-6">
            {history.map((h) => (
              <div key={h.year} className="mb-8 last:mb-0">
                <span className="rounded bg-green-600 px-3 py-1 text-sm font-semibold text-white">
                  {h.year}
                </span>
                <h3 className="mt-2 text-lg font-semibold">{h.title}</h3>
                <p className="text-sm text-gray-600">{h.text}</p>
              </div>
            ))}
          </div>

          {/* RIGHT: video */}
          <iframe ref={videoRef}
       src="https://assets.pinterest.com/ext/embed.html?id=1138777455817431321" height="500" width="450" frameborder="0" scrolling="no"  title="Our history video"
             allow="autoplay; encrypted-media; picture-in-picture"
             allowFullScreen ></iframe>
          
        </div>
      </section>

     
      

      {/* 7. CALL TO ACTION (extra section) */}
      <section className="px-4 py-16 text-center">
        <h2 className="mb-3 text-3xl font-bold">Ready to start shopping?</h2>
        <p className="mb-6 text-gray-600">Join thousands of happy customers today.</p>
        <Link to="/"
          className="inline-block rounded-lg bg-green-600 px-8 py-3 font-semibold text-white hover:bg-green-700" >
          Shop Now
        </Link>
      </section>

      
    </div>
  );
}

export default About;