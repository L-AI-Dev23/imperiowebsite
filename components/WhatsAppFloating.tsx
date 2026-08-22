"use client";

export default function WhatsAppFloating() {
  const phoneNumber = "51960496726";
  const defaultMessage = encodeURIComponent("hola , quiero reservar una cita");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${defaultMessage}`;

  return (
    <a
      id="whatsapp-floating-button"
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-3 rounded-full bg-[#25D366] px-5 py-3.5 text-white shadow-[0_6px_20px_rgba(0,0,0,0.35)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#20bd5a] hover:shadow-[0_8px_24px_rgba(37,211,102,0.4)] focus:outline-none focus:ring-4 focus:ring-[#25D366]/40 active:scale-95 group"
    >
      {/* Official WhatsApp outline logo */}
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
        aria-hidden="true"
      >
        <path
          d="M16 2.667C8.636 2.667 2.667 8.636 2.667 16c0 2.479.679 4.887 1.969 6.985L2.667 29.333l6.541-1.928A13.275 13.275 0 0 0 16 29.333c7.364 0 13.333-5.969 13.333-13.333C29.333 8.636 23.364 2.667 16 2.667z"
          stroke="white"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.4 10.667c-.295-.66-.606-.673-.889-.685-.23-.01-.492-.01-.755-.01-.262 0-.689.098-1.05.492-.36.393-1.378 1.344-1.378 3.279s1.411 3.803 1.607 4.066c.197.262 2.723 4.364 6.71 5.922 3.313 1.294 3.987 1.036 4.708.97.722-.066 2.329-.951 2.657-1.87.328-.918.328-1.705.23-1.869-.099-.164-.361-.262-.755-.459-.393-.197-2.329-1.148-2.69-1.279-.36-.131-.623-.197-.886.197-.262.393-1.017 1.279-1.246 1.541-.23.262-.459.295-.853.098-.393-.197-1.66-.612-3.162-1.951-1.169-1.042-1.958-2.33-2.188-2.723-.23-.393-.024-.606.173-.802.177-.176.393-.459.59-.689.197-.23.263-.393.394-.656.131-.262.065-.492-.033-.688-.099-.197-.866-2.152-1.226-2.951z"
          fill="white"
        />
      </svg>
      <span className="font-sans text-[15px] font-semibold tracking-normal text-white antialiased">
        Escríbenos
      </span>
    </a>
  );
}
