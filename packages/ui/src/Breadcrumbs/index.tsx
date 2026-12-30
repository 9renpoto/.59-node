import { For } from "solid-js";
import { tw } from "@twind/core";

type Breadcrumb = {
  label: string;
  href?: string;
};

type Props = {
  breadcrumbs: Breadcrumb[];
};

export const Breadcrumbs = (props: Props) => {
  return (
    <nav aria-label="breadcrumb">
      <ol class={tw("flex space-x-2")}>
        <For each={props.breadcrumbs}>
          {(breadcrumb, index) => (
            <li class={tw("flex items-center")}>
              {index() > 0 && <span class={tw("mx-2")}>/</span>}
              {breadcrumb.href ? (
                <a
                  href={breadcrumb.href}
                  class={tw("text-blue-600 hover:underline")}
                >
                  {breadcrumb.label}
                </a>
              ) : (
                <span class={tw("text-gray-500")}>{breadcrumb.label}</span>
              )}
            </li>
          )}
        </For>
      </ol>
    </nav>
  );
};
