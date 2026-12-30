import Citrus from "@lucide/solid/icons/citrus";
import { For } from "solid-js";

function GitHubIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

type MenuItem = {
  name: string;
  href: string;
};

type Menu = {
  title: string;
  children: MenuItem[];
};

export type FooterProps = {
  menus: Menu[];
};

export default function Footer(props: FooterProps) {
  return (
    <div class="bg-white">
      <div class="max-w-7xl mx-auto flex flex-col md:flex-row w-full gap-8 md:gap-16 px-4 sm:px-6 lg:px-8 py-8 text-sm">
        <div class="flex-1">
          <div class="flex items-center gap-1">
            <Citrus class="inline-block" aria-hidden="true" />
            <div class="font-bold text-2xl">Sample</div>
          </div>
          <div class="text-gray-500">Full Stack Framework</div>
        </div>

        <For each={props.menus}>
          {(item) => (
            <div class="mb-4">
              <div class="font-bold">{item.title}</div>
              <ul class="mt-2">
                <For each={item.children}>
                  {(child) => (
                    <li class="mt-2">
                      <a
                        class="text-gray-500 hover:text-gray-700"
                        href={child.href}
                      >
                        {child.name}
                      </a>
                    </li>
                  )}
                </For>
              </ul>
            </div>
          )}
        </For>

        <div class="text-gray-500 space-y-2">
          <div class="text-xs">
            Copyright © {new Date().getFullYear()} 9renpoto
            <br />
            All right reserved.
          </div>

          <a
            href="https://github.com/9renpoto/.59-node"
            class="inline-block hover:text-black"
            aria-label="GitHub"
          >
            <GitHubIcon />
          </a>
        </div>
      </div>
    </div>
  );
}
