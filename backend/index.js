/**
 * I Marita Aziga, 000368577 certify that this material is my original work.
 * No other person's work has been used without due acknowledgement. I have not
 * made my work available to anyone else.
 */

const express = require('express');
const cors = require('cors');

const sqlite3 = require('sqlite3').verbose();
const sqlite = require('sqlite');

const app = express();
hostName = "127.0.0.1";
port = 3001;

app.use(cors({
    origin: "*",
    methods: ['GET','POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type']
}));
app.use(express.json());

let db;

/**
 * Initializes the database and drops the inventory table if found.
 */
const api = async () => {
    try {
        db = await sqlite.open({
            filename: "database.db",
            driver: sqlite3.Database
        });

        await db.exec("DROP TABLE IF EXISTS Inventory");
        await db.exec("CREATE TABLE Inventory (item_id INT PRIMARY KEY, item_description VARCHAR(25), category CHAR(1) CHECK (category IN ('P','R','T')), quantity INT, price REAL)");
        await db.run("INSERT INTO Inventory VALUES (?,?,?,?,?)", [100,'Compact Disc','R', 200, 15.00]);
        await db.run("INSERT INTO Inventory VALUES (?,?,?,?,?)", [200,'Cassette',	'T', 300, 5.00]);
        await db.run("INSERT INTO Inventory VALUES (?,?,?,?,?)", [300,'Vinyl Records','R', 100, 30.00]);
        await db.run("INSERT INTO Inventory VALUES (?,?,?,?,?)", [400,'Boomboxes','P', 500, 50.00]);
        await db.run("INSERT INTO Inventory VALUES (?,?,?,?,?)", [500,'Turntables','P', 450, 150.00]);
    } catch (error) {
        console.log(`Unable to establish connection with the database. ${error}`);
    }
}

api();

// Collections

/**
 * Displays the inventory in a JSON object. Returns error if the request failed.
 */
app.get('/api', async (req, res) => {
    try {
        const results = await db.all("SELECT rowid as id, * FROM Inventory");
        res.json(results);
    } catch (error) {
        res.json({status: `Unable to get data from the database. ${error}`});
    }
});

/**
 * Drops the table in the database and replaces it with a new one
 */
app.put('/api', async (req, res) => {
    try {
        await db.exec("DROP TABLE Inventory");
        await db.exec("CREATE TABLE Inventory (item_id INT PRIMARY KEY, item_description VARCHAR(25), category CHAR(1) CHECK (category IN ('P','R','T')), quantity INT, price REAL)");

        const { inventory } = req.body;

        db.run("BEGIN TRANSACTION");

        if (!Array.isArray(inventory)) {
            return res.status(400).json({error: "Invalid inventory payload."})
        }

        for (const item of inventory) {
            await db.run("INSERT INTO Inventory (item_id, item_description, category, quantity, price) VALUES (?,?, ?, ?, ?)", [
                item.item_id,
                item.item_description,
                item.category,
                item.quantity,
                item.price,
            ]);
        }
        await db.run("COMMIT");
        res.json({status: "REPLACE COLLECTION SUCCESSFUL"});
    } catch (error) {
        res.json({status: `Unable to save data to the database. ${error}`});
    }
});


/**
 * Adds an item to the database.
 */
app.post('/api', async (req, res) => {
    try {
        const item = req.body;
        await db.run("INSERT INTO Inventory (item_id, item_description, category, quantity, price) VALUES (?,?, ?, ?, ?)", [
            item.item_id,
            item.item_description,
            item.category,
            item.quantity,
            item.price,
        ]);
        res.json({status: "CREATE ENTRY SUCCESSFUL"})
    } catch (error) {
        res.json({status: `Unable to add item ${req.body.item_description} to the database. ${error}`});
    }
});

/**
 * Deletes all inventory from the database. Returns error if the request failed.
 */
app.delete('/api', async (req, res) => {
    try {
        await db.exec("DELETE FROM Inventory");
        res.json("DELETE INVENTORY SUCCESSFUL")
    } catch (error) {
        res.json({status: `Unable to delete data from the database. ${error}`});
    }
})


// Elements

/**
 * Updates item in database.
 */
app.put('/api/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const item = req.body;

        db.run("UPDATE Inventory SET item_id=?,item_description=?, category=?, quantity=?, price=? WHERE rowid=?", [
            item.item_id,
            item.item_description,
            item.category,
            item.quantity,
            item.price,
            id
        ]);

        res.json({status: "UPDATE ITEM SUCCESSFUL"});
    } catch (error) {
        res.json({status: `Unable to update item ${req.params.id}. ${error}`});
    }
});

/**
 * Deletes an item from the database.
 */
app.delete('/api/:id', async (req, res) => {
    try {
        const { id } = req.params.id;

        db.run("DELETE from Inventory WHERE rowid=?",[id]);
        res.json({status: "DELETE ITEM SUCCESSFUL"});
    } catch (error) {
        res.json({status: `Unable to delete item ${req.params.id} from database. ${error}`});        
    }
});

app.listen(port, hostName,() => {
    console.log(`Server started on port ${port}`);
});