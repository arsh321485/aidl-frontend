/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent
  export default component
}

// Pages of the website design (src/site/<page>/logic.js)
declare module '*/logic.js' {
  const Page: new () => any
  export default Page
}
