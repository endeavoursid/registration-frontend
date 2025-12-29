import { useState } from "react";

function FloatingInput({ label, value, onChange, rtl = false }) {
  const [isFocused, setIsFocused] = useState(false);

  const hasValue = value && value.trim() !== "";

  return (
    <div className="relative">
      <input
        type="text"
        value={value}
        onChange={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        dir={rtl ? "rtl" : "ltr"}
        className={`
          w-full px-3 py-3 rounded-lg bg-white/90 border border-gray-300 
          text-gray-700
          focus:text-[#e34234]
          focus:border-[#e34234] focus:ring-1 focus:ring-[#e34234]/60
          outline-none transition-all duration-300 peer
          shadow-[0_0_0px_0_rgba(227,66,52,0)] 
          focus:shadow-[0_0_5px_1px_rgba(227,66,52,0.6)]
          ${rtl ? "text-right" : "text-left"}
        `}
        placeholder=" "
      />

      {/* Floating Label */}
      <label
        className={`
          absolute transition-all duration-300 pointer-events-none
          text-gray-500
          ${rtl ? "right-3 text-right" : "left-3 text-left"}
          ${
            isFocused || hasValue
              ? "-top-4 text-xs text-[#e34234] drop-shadow-[0_0_5px_rgba(227,66,52,0.8)]"
              : "top-1/2 -translate-y-1/2 text-sm text-gray-500"
          }
        `}
      >
        {label}
      </label>
    </div>
  );
}

export default FloatingInput;
