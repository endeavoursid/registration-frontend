import { useState, useEffect } from "react";
import { useRef } from "react";
import { IoIosArrowUp } from "react-icons/io";
//import bgOil from "../assets/engine_oil.png";
import water from "../assets/white_water.png";
import image_pc from "../assets/event_desktop.jpg";
import image_tab from "../assets/event_tab.jpg";
import image_mobile from "../assets/event_mobile.jpg";
import FloatingInput from "../components/FloatingInput"
import { FaHeadphones } from "react-icons/fa6";
import { getEventKey } from "../utils/eventKey.js";




export default function ExpoRegistration_1() {
  const [attending, setAttending] = useState(0);
  const [mightAttend, setMightAttend] = useState(0);
  const [cantAttend, setCantAttend] = useState(false);
const [names, setNames] = useState([]);
const [phones, setPhones] = useState([]);
  const [isAtBottom, setIsAtBottom] = useState(false);
  const [attendingNames, setAttendingNames] = useState([]);
const [attendingPhones, setAttendingPhones] = useState([]);
const [mightNames, setMightNames] = useState([]);
const [mightPhones, setMightPhones] = useState([]);
const [cantNames, setCantNames] = useState([]);
const [cantPhones, setCantPhones] = useState([]);
  const [thankYou, setThankYou] = useState(false);
  const [isArabic, setIsArabic] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [isAtForm, setIsAtForm] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const EVENT_ID = 2;
const [eventId] = useState(EVENT_ID);
const heroRef = useRef(null);
const registrationRef = useRef(null);

const translations = {
  en: {
    eventRegistration: "Event Registration",
    attending: "Attending",
    mightAttend: "Might Attend",
    cantAttend: "Can't Attend",
    fullName: "Full Name",
    phoneNumber: "Phone Number",
    thankYou: "Thank you for registering!",
    schedule: "Schedule",
    submit: "SUBMIT",
    registerNow: "REGISTER NOW",
    contactUs: "Contact Us",
    call: "Call",
    whatsapp: "WhatsApp",
    email: "Email",
    capturedSchedule: [
      "Venue Setup & Check-In",
      "Opening Speech",
      "Tyre Innovations Workshop",
      "Q&A Session",
      "Networking & Coffee",
      "Exhibition Opens",
    ],
  },

  ar: {
    eventRegistration: "تسجيل الفعالية",
    attending: "الحضور",
    mightAttend: "قد يحضر",
    cantAttend: "لن يحضر",
    fullName: "الاسم الكامل",
    phoneNumber: "رقم الهاتف",
    thankYou: "شكراً لتسجيلك!",
    schedule: "الجدول",
    submit: "إرسال",
    registerNow: "سجّل الآن",
     contactUs: "تواصل معنا",
    call: "اتصال",
    whatsapp: "واتساب",
    email: "البريد الإلكتروني",
    capturedSchedule: [
      "تجهيز المكان وتسجيل الدخول",
      "الكلمة الافتتاحية",
      "ورشة ابتكارات الإطارات",
      "جلسة الأسئلة والأجوبة",
      "التواصل وتناول القهوة",
      "افتتاح المعرض",
    ],
  },
};
const lang = isArabic ? "ar" : "en";
const t = (key) => translations[lang][key];

  const updateName = (i, val) => {
  const copy = [...names];
  copy[i] = val;
  setNames(copy);
};
const updateAttendingName = (i, val) => {
  const copy = [...attendingNames];
  copy[i] = val;
  setAttendingNames(copy);
};

const updateAttendingPhone = (i, val) => {
  const copy = [...attendingPhones];
  copy[i] = val;
  setAttendingPhones(copy);
};

const updateMightName = (i, val) => {
  const copy = [...mightNames];
  copy[i] = val;
  setMightNames(copy);
};

const updateMightPhone = (i, val) => {
  const copy = [...mightPhones];
  copy[i] = val;
  setMightPhones(copy);
};

const updateCantName = (i, val) => {
  const copy = [...cantNames];
  copy[i] = val;
  setCantNames(copy);
};

const updateCantPhone = (i, val) => {
  const copy = [...cantPhones];
  copy[i] = val;
  setCantPhones(copy);
};
const updatePhone = (i, val) => {
  const copy = [...phones];
  copy[i] = val;
  setPhones(copy);
};


const dotColors = [
  "#16609cff",  // deep blue
  "#d72a2aff",  // vermillion red
  "#11b95dff",  // green
  "#d8a201ff",  // golden
  "#853be7ff",  // purple
  "#f8640eff",  // orange
];

useEffect(() => {
  const handleScroll = () => {
    const form = document.getElementById("registration");
    if (!form) return;

    const rect = form.getBoundingClientRect();
    setIsAtForm(rect.top < window.innerHeight * 0.4);

    const scrollPos = window.scrollY + window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    setIsAtBottom(scrollPos >= docHeight - 100);
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);


  useEffect(() => {
    document.body.dir = isArabic ? "rtl" : "ltr";
  }, [isArabic]);

  const createFields = (count, namesArray, phonesArray, updateName, updatePhone) =>
  Array.from({ length: count }, (_, i) => (
    <div key={i} className="space-y-4">
      <FloatingInput
        label={`${t("fullName")} ${i + 1}`}
        value={namesArray[i] || ""}
        onChange={(e) => updateName(i, e.target.value)}
        rtl={isArabic}
      />

      <FloatingInput
        label={`${t("phoneNumber")} ${i + 1}`}
        value={phonesArray[i] || ""}
        onChange={(e) => updatePhone(i, e.target.value)}
        rtl={isArabic}
      />
    </div>
  ));


  const handleSubmit = async () => {
  try {
   const payload = {
  event_id: eventId,
  attending: attendingNames.map((name, i) => ({
    name: name.trim(),
    phone: (attendingPhones[i] || "").trim(),
  })),
  might: mightNames.map((name, i) => ({
    name: name.trim(),
    phone: (mightPhones[i] || "").trim(),
  })),
  cant: cantAttend && cantNames[0] && cantPhones[0] ? [{
    name: cantNames[0].trim(),
    phone: cantPhones[0].trim(),
  }] : [],
};


    const res = await fetch("/api/registration", {
      method: "POST",
     headers: {
    "Content-Type": "application/json",
    "x-event-key": getEventKey(),
  },
      body: JSON.stringify(payload),
      
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Submission failed");
      return;
    }

    setThankYou(true);
    setTimeout(() => setThankYou(false), 3000);

    // reset form
    setAttending(0);
    setMightAttend(0);
    setCantAttend(false);
    setAttendingNames([]);
    setAttendingPhones([]);
    setMightNames([]);
    setMightPhones([]);
    setCantNames([]);
    setCantPhones([]);

  } catch (err) {
    console.error("Submit error:", err);
    alert("Something went wrong");
  }
};

  const scrollToForm = () => {
  if (!registrationRef.current) return;

  const el = registrationRef.current;
  const styles = window.getComputedStyle(el);
  const marginTop = parseFloat(styles.marginTop) || 0;

  const y =
    el.getBoundingClientRect().top +
    window.scrollY -
    marginTop;

  window.scrollTo({
    top: y,
    behavior: "smooth",
  });
};


  return (
  <div
  className="bg-cover bg-center bg-no-repeat min-h-screen antialiased overflow-x-hidden"
  style={{ backgroundImage: `url(${water})` }}
>
      {/* HEADER */}
      {/* <header
  className="
    fixed top-0 left-0 w-full z-50 
    backdrop-blur-xl bg-black/10 
    flex items-center justify-between 
    px-2 py-
    border-b border-white/20
    shadow-[0_4px_12px_rgba(255,255,255,0.15)]
    !bg-[#ed1c24]
  "
>
 
  <div className="flex items-center gap-4">
 
  <span className="text-white font-poppins font-extrabold text-[5.3em] leading-none -mt-2">
    a
  </span>

 
  <span className="text-white font-poppins text-left font-bold text-[1.7em] tracking-wider drop-shadow-sm bg-[#ed1c24] px-1 py-1 whitespace-nowrap">
  albabtain auto
</span>

</div>
</header> */}
      {/* HERO */}
    <section ref={heroRef} className="relative h-screen w-screen overflow-hidden">

  <div className="relative z-10 w-full">
  <picture>
    {/* ✅ Landscape (width > height) → use PC image */}
    <source
      media="(orientation: landscape)"
      srcSet={image_pc}
    />

    {/* Tablet / medium devices (portrait) */}
    <source
      media="(min-width: 450px)"
      srcSet={image_tab}
    />

    {/* Mobile fallback */}
    <img
      src={image_mobile}
      alt="Event Banner"
      className="
        block
        w-full
        h-auto
        object-contain
        shadow-[0_0_30px_rgba(189,36,36,0.35)]
      "
      loading="eager"
    />
  </picture>
</div>

      </section>
      {/* REGISTRATION */}
      <div className="
  pt-[10vh] pb-[20vh]
  sm:pt-[12vh]
  md:pt-[14vh]
  lg:pt-[20vh]
  px-3
">
      <section
  id="registration"
   ref={registrationRef}
  className="
   w-full
px-4 sm:px-6
md:px-10
lg:px-16
 p-8 
    bg-white/50 bg-opacity-10 
    border border-[#bd2424]/30
    shadow-[0_0_25px_rgba(189,36,36,0.35)] mb-[30em] relative
    text-white
    rounded-xl
    transition-all duration-300
    hover:shadow-[0_0_35px_rgba(189,36,36,0.55)]
  "
>
  <h2 className="text-2xl text-[#bd2424] font-bold font-cinzel text-center mb-6 tracking-wide drop-shadow-sm border-b border-black/20 [text-shadow:_0_0_5px_rgba(227,66,52,0.6)]">
    {t("eventRegistration")}
  </h2>
  {/* Attending */}
  <div className="mb-8">
  {/* Heading + Counter Row */}
  <div className="flex items-center justify-between mb-4 font-cinzel">
    <h3 className="font-semibold text-[#bd2424] tracking-wide [text-shadow:_0_0_5px_rgba(227,66,52,0.6)]">
      {t("attending")}
    </h3>

    {/* Counter */}
    <div className="flex items-center gap-3">
  {/* Minus Button */}
  <button
    onClick={() => setAttending((prev) => Math.max(prev - 1, 0))}
    className="w-10 h-8 flex items-center justify-center rounded-md bg-[#ed1c24]/90 text-white text-lg font-bold hover:bg-[#ed1c24] transition shadow-sm"
  >
    −
  </button>

  {/* Count Box */}
  <span className="text-lg font-semibold text-[#bd2424] min-w-[3ch] text-center px-3 py-1 border border-[#bd2424]/40 rounded-md bg-white/30 backdrop-blur-md shadow-inner">
    {attending}
  </span>

  {/* Plus Button */}
  <button
    onClick={() => setAttending((prev) => Math.min(prev + 1, 10))}
    className="w-10 h-8 flex items-center justify-center rounded-md bg-[#ed1c24]/90 text-white text-lg font-bold hover:bg-[#ed1c24] transition shadow-sm"
  >
    +
  </button>
</div>

  </div>

  {/* Dynamic Fields */}
  <div className="space-y-4">{createFields(
    attending,
    attendingNames,
    attendingPhones,
    updateAttendingName,
    updateAttendingPhone
  )}</div>
</div>


  {/* Might Attend */}
  <div className="mb-8">
  {/* Heading + Counter Row */}
  <div className="flex items-center justify-between mb-4 font-cinzel">
    <h3 className="font-semibold text-[#bd2424] tracking-wide [text-shadow:_0_0_5px_rgba(227,66,52,0.6)]">
  {t("mightAttend")}
</h3>


    {/* Counter */}
    <div className="flex items-center gap-3">
  {/* Minus Button */}
  <button
    onClick={() => setMightAttend((prev) => Math.max(prev - 1, 0))}
    className="w-10 h-8 flex items-center justify-center rounded-md bg-[#ed1c24]/90  text-lg font-bold hover:bg-[#ed1c24] transition shadow-sm"
  >
    −
  </button>

  {/* Count Box */}
  <span className="text-lg font-semibold text-[#bd2424] min-w-[3ch] text-center px-3 py-1 border border-[#bd2424]/40 rounded-md bg-white/30 backdrop-blur-md shadow-inner">
    {mightAttend}
  </span>

  {/* Plus Button */}
  <button
    onClick={() => setMightAttend((prev) => Math.min(prev + 1, 10))}
    className="w-10 h-8 flex items-center justify-center rounded-md bg-[#ed1c24]/90 text-white text-lg font-bold hover:bg-[#ed1c24] transition shadow-sm"
  >
    +
  </button>
</div>

  </div>

  {/* Dynamic Fields */}
  <div className="space-y-4"><div className="space-y-4">
  {createFields(
    mightAttend,
    mightNames,
    mightPhones,
    updateMightName,
    updateMightPhone
  )}
</div>
</div>
</div>


  {/* Can't Attend */}
 <div className="mb-10">
  {/* Heading + Checkbox */}
  <div className="flex items-center justify-between mb-4 font-cinzel">
  <h3 className="font-semibold text-[#bd2424] tracking-wide [text-shadow:_0_0_5px_rgba(227,66,52,0.6)]">
    {t("cantAttend")}
  </h3>

  <input
    type="checkbox"
    id="cantAttend"
    checked={cantAttend}
    onChange={(e) => setCantAttend(e.target.checked)}
    className="
      w-5 h-5 cursor-pointer 
      appearance-none 
      rounded-sm
      border border-[#ed1c24]/70 
      bg-white 
      checked:bg-[#ed1c24]
      checked:border-[#ed1c24]
      checked:before:content-['✓']
      checked:before:text-white 
      checked:before:text-[14px]
      checked:before:flex checked:before:items-center checked:before:justify-center
      transition-all duration-300
      hover:shadow-[0_0_6px_rgba(237,28,36,0.5)]
    "
  />
</div>

  {/* Conditional Fields */}
  {cantAttend && (
  <div className="space-y-4 mt-4 !text-[#bd2424]">
    <FloatingInput
      label={t("fullName")}
      value={cantNames[0] || ""}
      onChange={(e) => updateCantName(0, e.target.value)}
      rtl={isArabic}
    />
    <FloatingInput
      label={t("phoneNumber")}
      value={cantPhones[0] || ""}
      onChange={(e) => updateCantPhone(0, e.target.value)}
      rtl={isArabic}
    />
  </div>
)}
</div>
  {thankYou && (
    <div
  className="
    mt-6 text-center text-[#bd2424] font-cinzel font-semibold
    bg-white/20 backdrop-blur-md border border-[#bd2424]/30 
    inline-block px-6 py-3 rounded-xl shadow-md
    tracking-wide [text-shadow:_0_0_5px_rgba(189,36,36,0.4)]
    animate-fadeIn
  "
>
  ✅ {t("thankYou")}
</div>

  )}
</section>
</div>
{panelOpen && (
  <div
    className="fixed inset-0 bg-black/60 z-30 transition-opacity duration-500"
    style={{
      pointerEvents: "auto",
    }}
    onClick={() => setPanelOpen(false)} // optional: click to close
  ></div>
)}
      {/* SLIDE PANEL */}
     {/* SCHEDULE PANEL (RIGHT SIDE) */}
<div
  className={`
    fixed top-20 right-0 w-80 h-full 
    bg-white/90 border !border-[rgba(189,36,36,0.4)] backdrop-blur-xl 
    text-[#bd2424] p-5 shadow-2xl z-40
    transition-transform duration-300 
    ${panelOpen ? "translate-x-0" : "translate-x-full"}
  `}
>
  <h3 className="text-lg font-bold mb-4 border-b border-white/20 pb-2">
    {t("schedule")}
  </h3>

  <div className="relative mr-2 !mt-10 border-l-2 border-[#bd2424] pl-6 space-y-6">
    {[
      "06:00 AM - Venue Setup & Check-In",
      "06:20 AM - Opening Speech",
      "07:00 AM - Tyre Innovations Workshop",
      "07:30 AM - Q&A Session",
      "08:00 AM - Networking & Coffee",
      "09:00 AM - Exhibition Opens",
    ].map((item, idx) => {
      const [time, title] = item.split(" - ");

      return (
        <div key={idx} className="relative space-y-0.5">
          {/* DOT */}
          <span
            className="absolute left-[-15px] top-[5px] w-3 h-3 rounded-full"
            style={{ backgroundColor: dotColors[idx] }}
          />
          {/* TIME */}
          <p className="text-sm font-semibold tracking-wide text-black">
            {time}
          </p>
          {/* TITLE */}
          <p className="text-base font-medium leading-snug text-[#bd2424]">
            {title}
          </p>
        </div>
      );
    })}
  </div>
</div>

{/* SLIDE BUTTON (ATTACHED TO RIGHT SIDE) */}
{/* SLIDE BUTTON (VISIBLE ON ALL SCREENS, LOWERED POSITION) */}
{/* <button
  onClick={() => setPanelOpen(!panelOpen)}
  className={`
    fixed rotate-90 z-[100]
    flex items-center justify-center
    transition-all duration-300 ease-out

    bg-[#bd2424] text-white
    w-[120px] h-[40px]
    sm:w-[130px] sm:h-[45px]
    lg:w-[130px] lg:h-[50px]

    rounded-t-none rounded-b-xl
    ${panelOpen ? "opacity-100" : "opacity-90"}

   
    right-[-48px]         
    sm:right-[-50px]
    lg:right-[-52px]

    top-[75%]
    sm:top-[78%]
    lg:top-[75%]
  `}
>
  <span className="text-[13px] sm:text-[14px] lg:text-[15px] font-bold tracking-widest flex items-center gap-2">
    <IoIosArrowUp
      className={`
        text-[18px] sm:text-[20px]
        transition-transform duration-500 
        ${panelOpen ? "rotate-0" : "rotate-180"}
      `}
    />
   {t("schedule")}
  </span>
</button> */}

{contactOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={(e) => e.target === e.currentTarget && setContactOpen(false)}
          >
              <div className="bg-white p-6 rounded-xl max-w-xs w-full text-center relative shadow-lg">
                <span
                  className="absolute top-3 right-3 text-gray-700 text-xl cursor-pointer"
                  onClick={() => setContactOpen(false)}
                >
                  &times;
                </span>
    
                <h3 className="text-lg font-semibold mb-4 text-gray-800">{t("contactUs")}</h3>
    
                <a
                  href="tel:+96550000000"
                  className="w-full block contact-call bg-green-500 text-white py-3 rounded-lg font-semibold mb-2 flex items-center justify-center gap-2 hover:scale-105 transition"
                >
                  <i className="fa-solid fa-phone"></i> {t("call")}
                </a>
    
                <a
                  href="https://wa.me/96550000000"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full block contact-whatsapp bg-[#25D366] text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:scale-105 transition mb-2"
                >
                  <i className="fa-brands fa-whatsapp"></i> {t("whatsapp")}
                </a>
                <a
    href="mailto:info@albabtainauto.com"
    className="w-full block bg-blue-500 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:scale-105 transition"
  >
    <i className="fa-solid fa-envelope"></i> {t("email")}
  </a>
              </div>
            </div>
          )}
<footer
  className="
    fixed bottom-0 left-0 w-full 
    bg-gradient-to-r from-[#ed1c24] to-red-700 
    text-white text-center py-3 font-semibold tracking-wide 
    shadow-lg cursor-pointer backdrop-blur-md z-[100] py-6
  "
>
  {/* 🌐 Language Toggle (fixed position inside footer) */}
  <div
    onClick={() => setIsArabic(!isArabic)}
    className={`
      fixed left-4 bottom-4
      flex items-center w-[75px] h-[35px]
      rounded-full cursor-pointer
      backdrop-blur-xl transition
      border border-white/20   px-1
      ${isArabic ? "bg-green-600/70" : "bg-white/20"}
    `}
  >
    <span className="flex-1 text-center text-[13px] font-medium text-white ">
      EN
    </span>
    <span className="flex-1 text-center text-[13px] font-medium text-white ">
      AR
    </span>

    <div
      className={`
        absolute top-[3px] h-[28px] w-[28px] rounded-full 
        transition-all duration-300 shadow-md -ml-2 
        ${isArabic
          ? "left-[49px] bg-green-300 shadow-green-500/40"
          : "left-[10px] bg-yellow-300 shadow-yellow-500/40 rotate-90"}
      `}
    />
  </div>
  {/* 📩 Register / Submit Button */}
  <div
    onClick={() => {
      if (isAtForm) {
        handleSubmit();
      } else {
        scrollToForm();
      }
    }} className="text-lg"
  >
    {isAtForm ? `${t("submit")}` : `${t("registerNow")}`}
  </div>
  <button
    onClick={() => setContactOpen(true)}
    className="
      absolute right-6 bottom-1/2 translate-y-1/2
      text-white text-sm sm:text-base px-4 py-2 
       transition
       active:scale-95
    "
  >
    <FaHeadphones className="text-3xl"/>

  </button>
</footer>
    </div>
  );
}
