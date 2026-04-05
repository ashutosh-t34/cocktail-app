import express  from "express";
import axios from "axios";

const app = express();
const port = 3000;

app.use(express.static("public"));

app.get("/", (req,res) =>{
    res.render("index.ejs");
});

app.post("/", async (req, res) =>{
    try{
        const response = await axios.get(
            "https://www.thecocktaildb.com/api/json/v1/1/random.php"
        );
        const drink = response.data.drinks[0];
        res.render("index.ejs", {drink: "drink"});
    } catch (error) {
        res.render("index.ejs",{error: "failed to  fetch data"});
    }

});

app.listen(port, () =>{
    console.log(`server is running on port ${port}`);
});