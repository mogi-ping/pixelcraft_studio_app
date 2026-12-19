declare module 'animejs' {
  export function animate(targets: string | Element | Element[] | NodeListOf<Element>, parameters: Record<string, unknown>): unknown;
  export function stagger(value: number): unknown;
}
