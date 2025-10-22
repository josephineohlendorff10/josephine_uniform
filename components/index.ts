 import {
   type ResolveComponentFunction,
   type ComponentProps,
   DefaultNotImplementedComponent,
 } from "@uniformdev/canvas-next-rsc/component";
 // add two component imports
 import { Container } from "../components/container";
 import { Hero } from "../components/hero";

 export const resolveComponent: ResolveComponentFunction = ({ component }) => {
   let componentType: React.ComponentType<ComponentProps<any>> | null =
     DefaultNotImplementedComponent;

   // add page component resolution
   if (component.type === "page") {
     componentType = Container;
   }
   // add hero component resolution
   if (component.type === "hero") {
     componentType = Hero;
   }

   return {
     component: componentType,
   };
 };

