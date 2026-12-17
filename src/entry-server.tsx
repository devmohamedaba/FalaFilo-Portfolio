import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
export { pages, pathFor, seoFor } from "./data/seo";
export { site } from "./data/site";
export const render = (url: string) => renderToString(<StaticRouter location={url}><App /></StaticRouter>);
