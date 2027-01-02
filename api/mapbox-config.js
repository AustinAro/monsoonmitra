module.exports = function handler(_request, response) {
    const token = process.env.MAPBOX_ACCESS_TOKEN;
    response.setHeader('Content-Type', 'application/javascript; charset=utf-8');
    response.setHeader('Cache-Control', 'no-store');

    if (!token) {
        response.status(500).send("console.error('MAPBOX_ACCESS_TOKEN is not configured in Vercel.');");
        return;
    }

    response.status(200).send(`window.MAPBOX_ACCESS_TOKEN = ${JSON.stringify(token)};`);
};
