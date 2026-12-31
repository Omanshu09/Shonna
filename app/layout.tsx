import "@fontsource/bodoni-moda/500.css";import "@fontsource/figtree/400.css";import "@fontsource/caveat/600.css";import "./style.css";
export const metadata={title:"My Loving Shonna",robots:{index:false,follow:false}};
export const viewport={width:"device-width",initialScale:1,viewportFit:"cover" as const};
export default function L({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
