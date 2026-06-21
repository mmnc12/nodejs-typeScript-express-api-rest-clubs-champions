import express from "express";
import router from "./routes";
import cors from "cors";

function createApp() {
    const app = express();

    app.use(express.json());
    app.use("/api", router);
    app.use(cors());

    // caso a aplicação tenha limitação de acesso
    // const corsOptions = {
    //     origin: ["http://mmnc.sistem.com", "http://exemplo.com.br"],
    //     methods: ["GET", "UPDATE"]
    // }

    // app.use(cors(corsOptions));

    return app;
};

export default createApp;