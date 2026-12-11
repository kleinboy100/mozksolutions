import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

export function Logo() {
  return (
    <Link to="/" className="block shrink-0 transition-smooth hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <img
        src={logo}
        alt="MOZK Solutions (pty) ltd — Convenience"
        className="block h-auto w-44 sm:w-48 md:w-56"
      />
    </Link>
  );
}
