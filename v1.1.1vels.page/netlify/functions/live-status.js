const { TikTokLiveConnection } = require("tiktok-live-connector");

exports.handler = async () => {
    const connection = new TikTokLiveConnection("soyasvel");

    try {
        await connection.connect();
        connection.disconnect();

        return {
            statusCode: 200,
            headers: { "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify({ live: true }),
        };
    } catch (err) {
        return {
            statusCode: 200,
            headers: { "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify({ live: false }),
        };
    }
};
