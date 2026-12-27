// Schätzt das Bundesland aus dem ungefähren Standort, den Netlify mitliefert.
// Es wird nichts gespeichert und kein weiterer Dienst gefragt.
export default (request, context) => {
  const geo = context.geo || {};
  const code = geo.country?.code === "DE" ? geo.subdivision?.code || "" : "";
  return new Response(JSON.stringify({ land: code.replace(/^DE-/, "") }), {
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
};

export const config = { path: "/api/bundesland" };
