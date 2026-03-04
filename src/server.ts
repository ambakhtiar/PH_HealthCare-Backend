import app from "./app";
import { envVars } from "./app/config/env";


// Start the server
const bootStrap = () => {
    try {
        app.listen(envVars.PORT, () => {
            console.log(`Server running on http://localhost:${envVars.PORT}`);
        })
    } catch (err) {
        console.log("Failed start server: ", err);
    }
}

bootStrap();