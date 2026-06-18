/** Legacy route redirects after /product ↔ /platform reorganization. */
export default function middleware(request: Request) {
  const url = new URL(request.url);
  const normalizedPath = url.pathname.replace(/\/$/, '').toLowerCase();

  if (normalizedPath === '/cli') {
    url.pathname = '/product';
    return Response.redirect(url, 301);
  }
}

export const config = {
  matcher: ['/CLI', '/CLI/', '/cli', '/cli/'],
};
