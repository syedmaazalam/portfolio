import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { AppRoutes } from './App';
import {
  SEOCollectorContext,
  renderHeadTagsToHtml,
  type HeadSnapshot,
} from './components/SEOHead';

export function render(url: string): { html: string; headHtml: string } {
  let snapshot: HeadSnapshot | null = null;

  const html = renderToString(
    <SEOCollectorContext.Provider
      value={{
        collect: (s) => {
          snapshot = s;
        },
      }}
    >
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </SEOCollectorContext.Provider>
  );

  const headHtml = snapshot ? renderHeadTagsToHtml(snapshot) : '';
  return { html, headHtml };
}
