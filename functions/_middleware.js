// Redirect www.kbeautyaf.com -> https://kbeautyaf.com (301), keeping path and query.
// The canonical site is the apex domain; this avoids duplicate crawling of www copies.
const CANONICAL_HOST = "kbeautyaf.com";

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname.toLowerCase().startsWith("www.") && url.hostname.toLowerCase().endsWith("kbeautyaf.com")) {
    url.protocol = "https:";
    url.hostname = CANONICAL_HOST;
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
