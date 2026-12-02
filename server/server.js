import config from "../config/config.js";
import app from "./express.js";
import mongoose from "mongoose";

mongoose.Promise = global.Promise;

mongoose.connect(config.mongoUri, {
    useNewUrlParser: true,
    useCreateIndex: true,
    useUnifiedTopology: true,
    useFindAndModify: false
})
.then(() => {
    console.log("MongoDB Atlas Connected Successfully!");

    app.listen(config.port, (err) => {
        if (err) {
            console.log(err);
            return;
        }

        console.log(`Server started on port ${config.port}`);
    });
})
.catch((error) => {
    console.error("MongoDB Connection Failed:", error.message);
    process.exit(1);
});