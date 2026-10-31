import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

export function Signup({ dark = true }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="relative flex items-center border-b border-[#3a3a3a] pb-2 transition-colors focus-within:border-white">
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          placeholder="Your email address"
          className="w-full bg-transparent text-[0.8rem] text-white outline-none placeholder:text-[#666]"
        />
        <button
          type="submit"
          className="ml-2 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#444] text-white transition-all hover:bg-white hover:text-black"
          aria-label="Subscribe to newsletter"
        >
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
      {status === "success" && (
        <p className="mt-2 text-[0.7rem] text-white/80">
          Thank you. You are on the private list.
        </p>
      )}
      {status === "error" && (
        <p className="mt-2 text-[0.7rem] text-red-400">
          Please enter a valid email.
        </p>
      )}
    </form>
  );
}

