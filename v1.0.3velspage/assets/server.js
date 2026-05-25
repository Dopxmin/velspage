const express = require("express");
const cors = require("cors");
const { WebcastPushConnection } = require("tiktok-live-connector");

const app = express();
app.use(cors());

const USERNAME = "soyasvel";
let isLive = false;
let connection = null;

async function checkLive() {
    try {
        if (connection) {
            connection.disconnect();
            connection = null;
        }

        connection = new WebcastPushConnection(USERNAME);
        await connection.connect();

        isLive = true;
        console.log("✅ LIVE ACTIVO");

        // Si se desconecta, actualiza el estado
        connection.on("disconnected", () => {
            isLive = false;
            console.log("❌ LIVE TERMINADO");
        });
    } catch (err) {
        isLive = false;
        console.log("❌ No está en live");
    }
}

// Verifica al arrancar y cada 60 segundos
checkLive();
setInterval(checkLive, 60_000);

// Endpoint que consulta tu página
app.get("/live-status", (req, res) => {
    res.json({ live: isLive });
});

app.listen(3000, () => console.log("Servidor corriendo en :3000"));
