  import {
    UniformPlayground,
  } from "@uniformdev/canvas-next-rsc";
  import { resolveComponent } from "../../components";

  export default function PlaygroundPage(props: {
    searchParams: Record<string, string>;
  }) {
    return <UniformPlayground {...props} resolveComponent={resolveComponent} />;
  }

