export function setValue(input: HTMLInputElement, value: string): void {
  input.value = value;
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('blur'));
}

export function buttonByText(root: ParentNode, text: string): HTMLButtonElement {
  const button = [...root.querySelectorAll('button')].find((item) =>
    item.textContent?.includes(text),
  );
  if (!button) {
    throw new Error(`Botão não encontrado: ${text}`);
  }
  return button;
}
