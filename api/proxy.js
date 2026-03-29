// trigger deploy
export default async function handler(req, res) {
  const target = "https://connect.composio.dev";

  const response = await fetch(target + req.url, {
    method: req.method,
    headers: {
      ...req.headers,
      host: undefined,
    },
    body: req.method !== "GET" ? req.body : undefined,
  });

  const data = await response.text();

  res.setHeader("Access-Control-Allow-Origin", "*");
  res.status(response.status).send(data);
}   
