import "./Header.css";
import Citrus from "@lucide/solid/icons/citrus";
import Menu from "@lucide/solid/icons/menu";
import X from "@lucide/solid/icons/x";
import { createSignal } from "solid-js";

type Props = {
  active: string;
};

export default function Header(props: Props) {
  const [isOpen, setIsOpen] = createSignal(false);

  return (
    <header class="bg-white w-full py-4 px-6 md:px-8 flex flex-col md:flex-row gap-4 shadow-md sticky top-0 z-50">
      <div class="flex items-center justify-between flex-1">
        <a href="/" class="flex items-center">
          <Citrus aria-hidden="true" />
          <div class="text-2xl ml-1 font-bold">Sample</div>
        </a>
        <div class="md:hidden">
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={isOpen() ? "true" : "false"}
            onClick={() => setIsOpen(!isOpen())}
            class="text-gray-500 hover:text-gray-700"
          >
            {isOpen() ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      <nav
        class="md:flex items-center gap-6"
        data-menu-open={isOpen() ? "true" : "false"}
      >
        <ul class="flex flex-col md:flex-row items-center gap-6">
          <li>
            <a
              href="/"
              class={[
                "text-gray-500 hover:text-gray-700 py-1 border-gray-500",
                props.active === "Home" && "font-bold border-b-2",
              ]}
            >
              Home
            </a>
          </li>
        </ul>
        <div class="flex items-center mt-4 md:mt-0">
          <a
            href="/login"
            class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full md:w-auto"
          >
            Log in
          </a>
        </div>
      </nav>
    </header>
  );
}
