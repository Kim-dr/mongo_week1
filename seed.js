const { connectDB, mongoose } = require('./db');
const { User } = require('./Models/user');   // changed ../ to ./
const { Task } = require('./Models/task');   // same fix

async function main() {
    await connectDB();

    await User.deleteMany({});
    await Task.deleteMany({});

    await User.insertMany([
        { name: "Alice Wambui", email: "alice@example.com", role: "admin" },
        { name: "Dedan Okware", email: "dedan@plp.com" },
    ]);

    await Task.insertMany([
        { title: "Write Proposal", status: "todo", owner: "Alice Wambui" },
        { title: "Design Schema", status: "in_progress", owner: "Dedan Okware" }
    ]);

    console.log("Data populated");
    await mongoose.disconnect();
}

main();
