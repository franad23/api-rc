import app from "./app.js";
import { connectDB } from "./config/db.js";
import { PORT } from "./config/envVariables.js";

connectDB();

app.listen(PORT, () => {
    console.log('Servidor arriba')
})