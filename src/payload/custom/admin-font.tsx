import "@fontsource-variable/vazirmatn";

const adminFontStyles = `
  @font-face {
    font-family: 'Vazirmatn Variable';
    font-style: normal;
    font-weight: 100 900;
    src: url('/fonts/vazirmatn/vazirmatn-variable.woff2') format('woff2');
    font-display: swap;
  }
  :root {
    --font-body: 'Vazirmatn Variable', 'Vazirmatn', system-ui, sans-serif;
    --font-mono: 'Vazirmatn Variable', ui-monospace, monospace;
  }
  html, body, #app, [data-payload] {
    font-family: 'Vazirmatn Variable', system-ui, sans-serif !important;
  }
  input, textarea, select, button {
    font-family: inherit !important;
  }
`;

export function AdminFont() {
  return <style dangerouslySetInnerHTML={{ __html: adminFontStyles }} />;
}
