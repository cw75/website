/** Case-sensitive redirect: /CLI → /cli (Vercel route rules are case-insensitive). */
export default function middleware(request: Request) {
  const url = new URL(request.url);
  if (url.pathname === '/CLI') {
    url.pathname = '/cli';
    return Response.redirect(url, 301);
  }
}

export const config = {
  matcher: '/CLI',
};
